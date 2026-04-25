// Đăng ký quy tắc phản ứng khai báo.
// Quy tắc được đánh giá theo thứ tự — trận đấu đầu tiên thắng.
// Để thêm phản ứng: thêm một mục vào mảng này. Không chạm vào reactions.js.
//
// Schema quy tắc:
//   id           string   — nhãn duy nhất, được sử dụng để gỡ lỗi
//   requires     string[] — khớp AND: tất cả ID hóa chất phải có mặt (đường dẫn đơn giản)
//   matches      fn       — (chemicals, vessel, action) => bool
//                           ghi đè requires khi có mặt; sử dụng cho logic OR
//   actionFilter string   — tùy chọn: quy tắc chỉ kích hoạt trên loại hành động này
//   produce      fn       — (vessel, action, params) => partial ReactionResult

// ─── Trợ giúp điểm cuối chuẩn độ ────────────────────────────────────────────────
// Tính toán đương lượng axit và base (tính bằng mmol) có mặt trong bình chứa để
// quy tắc chỉ thị có thể xác định màu tại mỗi bước thêm 1 cm³.
// Lưu ý: mmol = C(mol/dm³) × V(cm³)  vì 1 dm³ = 1000 cm³.
const _ACID_CONC  = { HCl: 2.00, H2SO4: 1.00, oxalic_acid: 0.05 };
const _BASE_CONC  = { NaOH: 1.00, Na2CO3: 1.00, NH3_aq: 1.00, NaHCO3: 0.20, NaHCO3_aq: 0.20 };
const _ACID_EQUIV = { H2SO4: 2 };   // diprotic: 2 H⁺ per molecule
const _BASE_EQUIV = { Na2CO3: 2 };  // dibasic:  2 OH⁻ equivalents per molecule

function _titrationBalance(vessel) {
    let acidMmol = 0, baseMmol = 0;
    for (const c of vessel.contents || []) {
        const vol = c.volume || 0;
        if (_ACID_CONC[c.chemical] !== undefined)
            acidMmol += vol * _ACID_CONC[c.chemical] * (_ACID_EQUIV[c.chemical] || 1);
        if (_BASE_CONC[c.chemical] !== undefined)
            baseMmol += vol * _BASE_CONC[c.chemical] * (_BASE_EQUIV[c.chemical] || 1);
    }
    // excess > 0 → base in excess; excess < 0 → acid in excess
    return { acidMmol, baseMmol, excess: baseMmol - acidMmol };
}

// ─── Trợ giúp chuẩn độ iodometric ─────────────────────────────────────────────
// Theo dõi lượng I₂ mà oxy hóa tạo ra (qua KI) và lượng Na₂S₂O₃ đã
// tiêu thụ nó cho đến nay. Được sử dụng bởi titration/iodometric cho thay đổi màu tiến triển.
// mmol = C(mol/dm³) × V(cm³)
const _IODO_OXID = {
    KMnO4_acid:   { conc: 0.0175, i2PerMol: 2.5 },  // 2MnO₄⁻ + 10I⁻ → 5I₂
    FA3_oxidiser: { conc: 0.0175, i2PerMol: 2.5 },  // same stoichiometry
    H2O2:         { conc: 0.100,  i2PerMol: 1.0 },  // H₂O₂ + 2I⁻ + 2H⁺ → I₂
    CuSO4:        { conc: 1.000,  i2PerMol: 0.5 },  // 2Cu²⁺ + 4I⁻ → 2CuI + I₂
    FeCl3:        { conc: 0.500,  i2PerMol: 0.5 },  // 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂
    fe3_aq:       { conc: 0.500,  i2PerMol: 0.5 },  // same Fe³⁺ stoichiometry (ammonium iron(III) sulfate)
    I2_solution:  { conc: 0.100,  i2PerMol: 1.0 },  // I₂ itself — direct oxidant; 1 mol I₂ per mol
};
const _S2O3_CONC = 22.00 / 248.2;  // 0.0886 mol/dm³ for Na₂S₂O₃·5H₂O (Mr = 248.2)

function _iodometricBalance(vessel) {
    let i2Mmol = 0, thioMmol = 0;
    for (const c of vessel.contents || []) {
        const vol = c.volume || 0;
        const ox = _IODO_OXID[c.chemical];
        if (ox) i2Mmol += vol * ox.conc * ox.i2PerMol;
        if (c.chemical === 'Na2S2O3_titrant') thioMmol += vol * _S2O3_CONC;
        if (c.chemical === 'Na2S2O3_std')     thioMmol += vol * 0.100;  // 0.100 mol/dm³ standard
    }
    // I₂ + 2Na₂S₂O₃ → 2NaI + Na₂S₄O₆  (1 mol I₂ consumed per 2 mol Na₂S₂O₃)
    const i2Consumed  = thioMmol / 2;
    const i2Remaining = Math.max(0, i2Mmol - i2Consumed);
    const i2Fraction  = i2Mmol > 0 ? (i2Remaining / i2Mmol) : 0;
    return { i2Mmol, thioMmol, i2Remaining, i2Fraction };
}

export const REACTION_RULES = [

    // ── Kinetics ──────────────────────────────────────────────────────────────
    {
        id: "kinetics/thiosulfate-hcl",
        requires: ["Na2S2O3", "HCl"],
        produce(vessel) {
            const contents = vessel.contents || [];
            const thio = contents.find(c => c.chemical === "Na2S2O3");
            const acid = contents.find(c => c.chemical === "HCl");
            const concentration = (thio.volume / (thio.volume + acid.volume)) * 0.10;
            const time = Math.round(200 / concentration + Math.random() * 20 - 10);
            return {
                observation: `Dung dịch chuyển đục/đục sau ~${time}s. Kết tủa lưu huỳnh vàng nhạt hình thành. Mùi nhẹ của SO₂.`,
                reactionTime: time,
                newColor: "#f5f0dc",
                precipitate: "S(s) – chất rắn vàng nhạt",
                hasPrecipitate: true,
                gas: "SO₂ (nhẹ)",
                colorChange: "trong suốt → đục vàng trắng",
            };
        },
        blind(vessel) {
            const contents = vessel.contents || [];
            const thio = contents.find(c => c.chemical === "Na2S2O3");
            const acid = contents.find(c => c.chemical === "HCl");
            const concentration = (thio.volume / (thio.volume + acid.volume)) * 0.10;
            const time = Math.round(200 / concentration + Math.random() * 20 - 10);
            return {
                observation: `Dung dịch chuyển đục/đục sau ~${time}s. Kết tủa chất rắn vàng nhạt hình thành. Mùi cay nhẹ.`,
                reactionTime: time,
                precipitate: "Kết tủa chất rắn vàng nhạt",
                gas: "Khí cay (nhẹ)",
            };
        },
    },

    // ── Năng lượng / chuyển vị ──────────────────────────────────────────────
    {
        id: "energetics/cuso4-mg",
        // Mg_powder HOẶC Mg_ribbon — cùng hóa học chuyển vị
        matches: (chemicals) =>
            chemicals.includes("CuSO4") &&
            (chemicals.includes("Mg_powder") || chemicals.includes("Mg_ribbon")),
        produce(vessel) {
            const contents = vessel.contents || [];
            const cu = contents.find(c => c.chemical === "CuSO4");
            const mg = contents.find(c => c.chemical === "Mg_powder")
                    || contents.find(c => c.chemical === "Mg_ribbon");
            const molesCu = (cu?.volume || 0) * 0.001 * 1.0;
            const molesMg = (mg?.mass || 0) / 24.3;
            const limitingMoles = Math.min(molesCu, molesMg);
            const deltaT = Math.round((limitingMoles * 350000) / (50 * 4.18));
            const maxTemp = 22 + deltaT;
            return {
                observation: `Phản ứng mạnh. Dung dịch chuyển từ xanh sang không màu/nhạt. Kim loại đồng đỏ nâu lắng đọng. Nhiệt độ tăng lên ~${maxTemp}°C (ΔT ≈ ${deltaT}°C).`,
                newColor: "#c8a882",
                precipitate: "Cu(s) – chất rắn đỏ nâu",
                hasPrecipitate: true,
                tempChange: deltaT,
                colorChange: "xanh → không màu + chất rắn đỏ nâu",
            };
        },
        blind(vessel) {
            const contents = vessel.contents || [];
            const cu = contents.find(c => c.chemical === "CuSO4");
            const mg = contents.find(c => c.chemical === "Mg_powder")
                    || contents.find(c => c.chemical === "Mg_ribbon");
            const molesCu = (cu?.volume || 0) * 0.001 * 1.0;
            const molesMg = (mg?.mass || 0) / 24.3;
            const limitingMoles = Math.min(molesCu, molesMg);
            const deltaT = Math.round((limitingMoles * 350000) / (50 * 4.18));
            const maxTemp = 22 + deltaT;
            return {
                observation: `Phản ứng mạnh. Dung dịch màu trở nên nhạt/không màu. Chất rắn đỏ nâu lắng đọng. Nhiệt độ tăng lên ~${maxTemp}°C (ΔT ≈ ${deltaT}°C).`,
                precipitate: "Chất rắn đỏ nâu",
                colorChange: "dung dịch màu → nhạt + chất rắn đỏ nâu",
            };
        },
    },
    {
        id: "energetics/zn-cuso4",
        // Zn (pieces) HOẶC Zn_powder — cả hai chuyển vị Cu từ CuSO4
        matches: (chemicals) =>
            (chemicals.includes("Zn") || chemicals.includes("Zn_powder")) &&
            chemicals.includes("CuSO4"),
        produce() {
            return {
                observation: "Dung dịch CuSO₄ xanh chậm mất màu. Kim loại đồng hồng/đỏ lắng đọng trên kẽm. Ít mạnh hơn chuyển vị Mg. Tăng nhiệt độ nhẹ.",
                newColor: "#d4b896",
                precipitate: "Cu(s) – chất rắn hồng/đỏ nâu",
                hasPrecipitate: true,
                colorChange: "xanh → không màu + lắng đọng Cu đỏ nâu",
            };
        },
        blind() {
            return {
                observation: "Dung dịch màu chậm nhạt. Chất rắn hồng/đỏ nâu lắng đọng trên kim loại. Tăng nhiệt độ nhẹ.",
                precipitate: "Chất rắn hồng/đỏ nâu",
                colorChange: "dung dịch màu → nhạt + lắng đọng chất rắn hồng/đỏ nâu",
            };
        },
    },

    // ── Chuẩn độ iodometric ───────────────────────────────────────────────────
    // PHẢI đứng trước redox/kmno4-ki và redox/ki-* rules — quy tắc nhận biết thể tích
    // kích hoạt đầu tiên bất cứ khi nào Na₂S₂O₃ titrant có mặt cùng oxy hóa + KI.
    // Giai đoạn màu: nâu sâu → vàng nâu → vàng nhạt (thêm tinh bột) →
    //                xanh đen (với tinh bột) → không màu ✓ ĐIỂM CUỐI.
    {
        id: "titration/iodometric",
        matches: (chemicals) =>
            (chemicals.includes("Na2S2O3_titrant") || chemicals.includes("Na2S2O3_std")) &&
            (
                // classic: KI + oxidant → I₂, then titrate with Na₂S₂O₃
                (chemicals.includes("KI") &&
                 (chemicals.includes("KMnO4_acid") || chemicals.includes("FA3_oxidiser") ||
                  chemicals.includes("H2O2") || chemicals.includes("CuSO4") ||
                  chemicals.includes("FeCl3") || chemicals.includes("fe3_aq"))) ||
                // direct: I₂ solution titrated with Na₂S₂O₃ (2022-paper style)
                chemicals.includes("I2_solution")
            ),
        produce(vessel) {
            const { i2Remaining, i2Fraction } = _iodometricBalance(vessel);
            const chems = (vessel.contents || []).map(c => c.chemical);
            const hasStarch = chems.includes("starch");

            if (i2Fraction > 0.4) {
                return {
                    observation: `Dung dịch nâu sâu — I₂ có mặt (${i2Remaining.toFixed(3)} mmol còn lại, ${(i2Fraction*100).toFixed(0)}% I₂ chưa tiêu thụ). Tiếp tục thêm Na₂S₂O₃ từ burette.`,
                    newColor: "#6a3a08",
                    colorChange: "nâu sâu (I₂ dư lớn)",
                };
            }
            if (i2Fraction > 0.1) {
                return {
                    observation: `Vàng nâu, nhạt dần — I₂ đang được tiêu thụ (${i2Remaining.toFixed(3)} mmol còn lại, ${(100*(1-i2Fraction)).toFixed(0)}% tiêu thụ). Tiếp tục chuẩn độ đều.`,
                    newColor: "#b89020",
                    colorChange: "nâu sâu → vàng nâu (I₂ nhạt)",
                };
            }
            if (i2Fraction > 0.01) {
                if (hasStarch) {
                    return {
                        observation: `⚠️ GẦN ĐIỂM CUỐI — xanh đen (phức tinh bột-iodine; ${i2Remaining.toFixed(3)} mmol I₂ còn lại). Thêm Na₂S₂O₃ GIỌT GIỌT — một giọt một lần — cho đến xanh đen vừa biến mất vĩnh viễn.`,
                        newColor: "#12122a",
                        colorChange: "vàng nâu → xanh đen với tinh bột (thêm giọt giọt!)",
                    };
                }
                return {
                    observation: `⚠️ GẦN ĐIỂM CUỐI — vàng NHẠT (${i2Remaining.toFixed(3)} mmol I₂ còn lại). Thêm ~10 giọt chỉ thị tinh bột NGAY BÂY GIỜ cho điểm cuối sắc nét, sau đó tiếp tục chuẩn độ giọt giọt.`,
                    newColor: "#d8c830",
                    colorChange: "nâu → vàng nhạt (gần điểm cuối — thêm tinh bột ngay!)",
                };
            }
            // Tại/quá điểm cuối
            if (hasStarch) {
                return {
                    observation: `✓ ĐIỂM CUỐI — xanh đen BIẾN MẤT → KHÔNG MÀU. Tất cả I₂ tiêu thụ bởi Na₂S₂O₃ (I₂ + 2Na₂S₂O₃ → 2NaI + Na₂S₄O₆). Ghi lần đọc burette.`,
                    newColor: "#f5f5f5",
                    colorChange: "xanh đen → không màu ✓ ĐIỂM CUỐI",
                };
            }
            return {
                observation: `✓ ĐIỂM CUỐI — dung dịch vàng nhạt/rơm → gần không màu. Tất cả I₂ tiêu thụ. Ghi lần đọc burette. (Mẹo: cho điểm cuối sắc nét thêm tinh bột khi gần vàng nhạt.)`,
                newColor: "#fafae8",
                colorChange: "vàng nhạt → không màu/rơm ✓ ĐIỂM CUỐI",
            };
        },
        blind(vessel) {
            const { i2Fraction } = _iodometricBalance(vessel);
            const chems = (vessel.contents || []).map(c => c.chemical);
            const hasStarch = chems.includes("starch");
            if (i2Fraction > 0.4)
                return { observation: "Nâu sâu. Tiếp tục thêm titrant từ burette." };
            if (i2Fraction > 0.1)
                return { observation: "Vàng nâu (nhạt). Tiếp tục chuẩn độ." };
            if (i2Fraction > 0.01 && !hasStarch)
                return { observation: "⚠️ Vàng nhạt. Gần điểm cuối — thêm tinh bột ngay, sau đó thêm giọt giọt." };
            if (i2Fraction > 0.01 && hasStarch)
                return { observation: "⚠️ Xanh đen (tinh bột). Gần điểm cuối — thêm titrant giọt giọt." };
            return hasStarch
                ? { observation: "✓ Xanh đen → không màu. ĐIỂM CUỐI. Ghi lần đọc burette." }
                : { observation: "✓ Rơm nhạt/không màu. ĐIỂM CUỐI. Ghi lần đọc burette." };
        },
    },

    // ── Oxy hóa khử (KMnO4 — mở rộng) ───────────────────────────────────────────────
    {
        id: "redox/kmno4-thiosulfate",
        requires: ["KMnO4_acid", "Na2S2O3"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu ngay lập tức thành không màu. S₂O₃²⁻ khử MnO₄⁻.",
                newColor: "#f5f5f5",
                colorChange: "tím → không màu",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu ngay lập tức thành không màu.",
                colorChange: "tím → không màu",
            };
        },
    },
    {
        id: "redox/kmno4-sulfite",
        requires: ["KMnO4_acid", "Na2SO3"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu thành không màu. SO₃²⁻ khử MnO₄⁻.",
                newColor: "#f5f5f5",
                colorChange: "tím → không màu",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu thành không màu.",
                colorChange: "tím → không màu",
            };
        },
    },
    {
        id: "redox/kmno4-feso4",
        requires: ["KMnO4_acid", "FeSO4"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu nhanh chóng. Fe²⁺ oxy hóa thành Fe³⁺ (MnO₄⁻ → Mn²⁺). Dung dịch chuyển vàng nhạt-cam từ ion Fe³⁺.",
                newColor: "#d4a060",
                colorChange: "tím → vàng nhạt-cam (Fe³⁺ hình thành)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu nhanh chóng. Dung dịch kết quả vàng nhạt-cam.",
                colorChange: "tím → vàng nhạt-cam",
            };
        },
    },
    {
        id: "redox/kmno4-h2o2",
        requires: ["KMnO4_acid", "H2O2"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu nhanh chóng. H₂O₂ hoạt động như chất khử. Sủi bọt — khí O₂ thoát ra (thắp sáng que gỗ cháy đỏ).",
                newColor: "#f5f5f5",
                colorChange: "tím → không màu",
                gas: "O₂ – thắp sáng que gỗ cháy đỏ",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu nhanh chóng. Sủi bọt — khí không màu thoát ra (thắp sáng que gỗ cháy đỏ).",
                gas: "Khí không màu; thắp sáng que gỗ cháy đỏ",
            };
        },
    },
    {
        id: "redox/kmno4-ki",
        // NH4I cũng chứa I⁻ — oxy hóa tương tự bởi KMnO₄
        matches: (chemicals) =>
            chemicals.includes("KMnO4_acid") &&
            (chemicals.includes("KI") || chemicals.includes("NH4I")),
        produce() {
            return {
                observation: "I⁻ oxy hóa thành I₂ bởi MnO₄⁻. Dung dịch chuyển vàng nâu sâu (I₂). Thêm tinh bột để xác nhận — chuyển xanh đen. KMnO₄ tím tiêu thụ.",
                newColor: "#6a4a10",
                colorChange: "tím → vàng nâu (I₂ giải phóng)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím nhạt. Dung dịch kết quả chuyển vàng nâu sâu. Thêm tinh bột → màu xanh đen xuất hiện.",
                colorChange: "tím → vàng nâu",
            };
        },
    },
    {
        id: "redox/kmno4-oxalic",
        requires: ["KMnO4_acid", "oxalic_acid"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu chậm ở nhiệt độ phòng, nhanh chóng khi đun nóng. Sủi bọt CO₂. Phản ứng tự xúc tác cổ điển — tăng tốc khi Mn²⁺ tích tụ.",
                newColor: "#f5f5f5",
                colorChange: "tím → không màu",
                gas: "CO₂",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu chậm ở nhiệt độ phòng, nhanh chóng khi đun nóng. Sủi bọt khí không màu, không mùi. Tốc độ phản ứng tăng tốc tự nhiên.",
                gas: "Khí không màu, không mùi",
            };
        },
    },
    {
        id: "redox/ki-h2o2",
        requires: ["KI", "H2O2"],
        produce() {
            return {
                observation: "H₂O₂ oxy hóa I⁻ thành I₂. Dung dịch chuyển vàng nâu. Thêm dung dịch tinh bột → chuyển xanh đen, xác nhận I₂ có mặt.",
                newColor: "#9a7020",
                colorChange: "không màu → vàng nâu (I₂)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch chuyển vàng nâu. Thêm dung dịch tinh bột → chuyển xanh đen.",
                colorChange: "không màu → vàng nâu",
            };
        },
    },
    {
        id: "redox/ki-cuso4",
        requires: ["KI", "CuSO4"],
        produce() {
            return {
                observation: "Cu²⁺ oxy hóa I⁻ thành I₂. Kết tủa kem/buff của copper(I) iodide (CuI) hình thành. Dung dịch chuyển vàng nâu từ I₂. Thêm tinh bột → xanh đen.",
                newColor: "#9a8060",
                precipitate: "CuI(s) – kết tủa kem/buff",
                hasPrecipitate: true,
                colorChange: "xanh → vàng nâu (kết tủa CuI + I₂ trong dung dịch)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa kem/buff hình thành. Dung dịch chuyển vàng nâu. Thêm tinh bột → màu xanh đen xuất hiện.",
                precipitate: "Kết tủa rắn kem/buff",
                colorChange: "dung dịch màu → kết tủa kem + dung dịch vàng nâu",
            };
        },
    },

    // ── Fe³⁺ oxy hóa I⁻ (FeCl3 + KI) ───────────────────────────────────────
    // PHẢI đứng trước fecl3-naoh để test I⁻ kích hoạt trước test NaOH thuần.
    {
        id: "redox/fecl3-ki",
        matches: (chemicals) => chemicals.includes("KI") && (chemicals.includes("FeCl3") || chemicals.includes("fe3_aq")),
        produce() {
            return {
                observation: "Fe³⁺ oxy hóa I⁻ thành I₂. Dung dịch chuyển vàng nâu sâu (I₂ hình thành). Fe³⁺ khử thành Fe²⁺ (xanh nhạt). Thêm tinh bột → xanh đen xác nhận I₂. Test chính: Fe³⁺ oxy hóa I⁻ nhưng Fe²⁺ KHÔNG — dùng để phân biệt FeSO₄ với FeCl₃.",
                newColor: "#8a6010",
                colorChange: "cam nâu → vàng nâu sâu (I₂ giải phóng; Fe³⁺ → Fe²⁺)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch chuyển vàng nâu sâu. Thêm tinh bột → màu xanh đen xác nhận sự có mặt của loài oxy hóa trong mẫu không xác định. Nhạt màu gốc.",
                colorChange: "dung dịch màu → vàng nâu sâu; tinh bột → xanh đen",
            };
        },
    },

    // ── Test cation Fe³⁺ (FeCl3) ─────────────────────────────────────────────
    // Phải đứng trước naoh-cuso4 và nh3-cuso4 rules.
    {
        id: "qualitative/fecl3-naoh",
        matches: (chemicals) =>
            chemicals.includes("NaOH") && (chemicals.includes("FeCl3") || chemicals.includes("fe3_aq")),
        produce(vessel) {
            const isAmmoniumIron = (vessel.contents || []).some(c => c.chemical === "fe3_aq");
            return {
                observation: isAmmoniumIron
                    ? "Kết tủa gỉ nâu/đỏ nâu của iron(III) hydroxide Fe(OH)₃ hình thành ngay lập tức. Không tan trong NaOH dư. Khi đun nóng, khí ammonia (NH₃) nồng nặc thoát ra — chuyển giấy litmus đỏ ẩm thành xanh. Xác nhận cả Fe³⁺ (kết tủa gỉ nâu) và NH₄⁺ (NH₃ khi đun nóng). KHÔNG tan trong dư."
                    : "Kết tủa gỉ nâu/đỏ nâu của iron(III) hydroxide Fe(OH)₃ hình thành ngay lập tức. Không tan trong NaOH dư. Xác nhận Fe³⁺. KHÔNG tan trong dư (phân biệt với Al³⁺).",
                newColor: "#b05a10",
                precipitate: "Fe(OH)₃(s) – kết tủa gỉ nâu, không tan trong NaOH dư",
                hasPrecipitate: true,
                colorChange: "cam nâu → kết tủa gỉ nâu (Fe(OH)₃)",
                ...(isAmmoniumIron && { gas: "NH₃ – nồng nặc; chuyển giấy litmus đỏ ẩm thành xanh (khi đun nóng)" }),
            };
        },
        blind() {
            return {
                observation: "Kết tủa gỉ nâu/đỏ nâu hình thành ngay lập tức. Không tan trong NaOH dư. KHÔNG tan trong dư. Khi đun nóng, khí nồng nặc thoát ra — chuyển giấy litmus đỏ ẩm thành xanh.",
                precipitate: "Kết tủa gỉ nâu, không tan trong NaOH dư",
                colorChange: "→ kết tủa gỉ nâu",
            };
        },
    },
    {
        id: "qualitative/fecl3-nh3",
        matches: (chemicals) =>
            chemicals.includes("NH3_aq") && (chemicals.includes("FeCl3") || chemicals.includes("fe3_aq")),
        produce() {
            return {
                observation: "Kết tủa gỉ nâu của Fe(OH)₃ hình thành. Không tan trong NH₃(aq) dư — phân biệt chính với Cu²⁺ (tan trong NH₃ dư thành phức xanh sâu).",
                newColor: "#b05a10",
                precipitate: "Fe(OH)₃(s) – kết tủa gỉ nâu, không tan trong NH₃ dư",
                hasPrecipitate: true,
                colorChange: "cam nâu → kết tủa gỉ nâu (Fe(OH)₃)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa gỉ nâu hình thành. Không tan trong NH₃(aq) dư.",
                precipitate: "Kết tủa gỉ nâu, không tan trong NH₃ dư",
                colorChange: "→ kết tủa gỉ nâu",
            };
        },
    },

    // ── Test cation NH4⁺ (NH4Cl) ──────────────────────────────────────────────
    {
        id: "qualitative/nh4cl-naoh-heat",
        requires: ["NH4Cl", "NaOH"],
        actionFilter: "heat",
        produce() {
            return {
                observation: "Khi đun nóng với NaOH: mùi nồng nặc của ammonia (NH₃). Giấy litmus đỏ ẩm cầm trong hơi chuyển xanh. NH₄⁺ + OH⁻ → NH₃(g) + H₂O. Xác nhận ion ammonium NH₄⁺.",
                gas: "NH₃ – khí nồng nặc; chuyển giấy litmus đỏ ẩm thành xanh",
                colorChange: "không thay đổi nhìn thấy trong dung dịch (khí thoát ra)",
            };
        },
        blind() {
            return {
                observation: "Khi đun nóng: mùi nồng nặc. Giấy litmus đỏ ẩm cầm trong hơi chuyển xanh. Không thay đổi nhìn thấy đối với dung dịch.",
                gas: "Khí nồng nặc; chuyển giấy litmus đỏ ẩm thành xanh",
                colorChange: "không thay đổi nhìn thấy trong dung dịch (khí thoát ra)",
            };
        },
    },
    {
        id: "qualitative/nh4cl-naoh",
        requires: ["NH4Cl", "NaOH"],
        produce() {
            return {
                observation: "Không kết tủa ở nhiệt độ phòng. Khi đun nóng, khí ammonia nồng nặc thoát ra — chuyển giấy litmus đỏ ẩm thành xanh. Xác nhận NH₄⁺. Không thay đổi màu dung dịch.",
                colorChange: "không thay đổi nhìn thấy (khí NH₃ khi đun nóng)",
            };
        },
        blind() {
            return {
                observation: "Không kết tủa ở nhiệt độ phòng. Khi đun nóng, khí nồng nặc thoát ra — chuyển giấy litmus đỏ ẩm thành xanh. Không thay đổi màu dung dịch.",
                colorChange: "không thay đổi nhìn thấy (khí nồng nặc khi đun nóng)",
            };
        },
    },

    // ── Test Ca²⁺ (CaCl2) ────────────────────────────────────────────────────
    {
        id: "qualitative/cacl2-naoh",
        requires: ["CaCl2", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa trắng nhẹ của Ca(OH)₂ (vôi) hình thành — có thể xuất hiện sữa hơn là kết tủa rõ ràng. Ca(OH)₂ hơi tan nên kết tủa tan một phần. Không tan trong NaOH dư. Xác nhận Ca²⁺.",
                newColor: "#f0f0ee",
                precipitate: "Ca(OH)₂(s) – kết tủa sữa trắng nhạt (hơi tan)",
                hasPrecipitate: true,
                colorChange: "không màu → sữa trắng nhạt (Ca(OH)₂)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng nhẹ hình thành — có thể xuất hiện sữa hơn là kết tủa rõ ràng. Hơi tan nên kết tủa có thể tan một phần. Không tan trong NaOH dư.",
                precipitate: "Kết tủa sữa trắng nhạt (hơi tan)",
                colorChange: "không màu → sữa trắng nhạt",
            };
        },
    },
    {
        id: "qualitative/cacl2-na2co3",
        requires: ["CaCl2", "Na2CO3"],
        produce() {
            return {
                observation: "Kết tủa trắng của calcium carbonate (CaCO₃) hình thành ngay lập tức. Tan với sủi bọt trong axit hydrochloric loãng. Ca²⁺ xác nhận.",
                newColor: "#f0f0f0",
                precipitate: "CaCO₃(s) – kết tủa trắng; tan trong HCl loãng với sủi bọt CO₂",
                hasPrecipitate: true,
                colorChange: "không màu → sữa trắng (CaCO₃)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành ngay lập tức. Tan với sủi bọt trong axit hydrochloric loãng.",
                precipitate: "Kết tủa trắng; tan trong HCl loãng với sủi bọt",
                colorChange: "không màu → kết tủa trắng",
            };
        },
    },

    // ── Cu₂O + axit ───────────────────────────────────────────────────────────
    {
        id: "qualitative/cu2o-h2so4",
        matches: (chemicals) =>
            chemicals.includes("Cu2O") &&
            (chemicals.includes("H2SO4") || chemicals.includes("HCl")),
        produce() {
            return {
                observation: "Cu₂O tan trong axit ấm. Phân ly: Cu⁺ → Cu⁰ + Cu²⁺. Cặn: kim loại đồng đỏ nâu. Dung dịch lọc: dung dịch xanh nhạt (CuSO₄/CuCl₂, ion Cu²⁺). Lọc để tách. Dung dịch lọc test dương tính với NaOH (kết tủa Cu(OH)₂ xanh nhạt).",
                newColor: "#b3d9ff",
                precipitate: "Cu(s) – cặn kim loại đỏ nâu từ phân ly",
                hasPrecipitate: true,
                colorChange: "rắn đỏ → cặn Cu đỏ nâu + dung dịch lọc xanh nhạt Cu²⁺",
            };
        },
        blind() {
            return {
                observation: "Rắn tan trong axit ấm. Cặn: kim loại đỏ nâu. Dung dịch lọc: dung dịch xanh nhạt. Lọc để tách. Dung dịch lọc test dương tính với NaOH (kết tủa xanh nhạt).",
                precipitate: "Cặn rắn kim loại đỏ nâu",
                colorChange: "rắn → cặn đỏ nâu + dung dịch lọc xanh nhạt",
            };
        },
    },

    // ── NO₂⁻ redox ────────────────────────────────────────────────────────────
    {
        id: "redox/kmno4-kbr",
        requires: ["KMnO4_acid", "KBr"],
        produce() {
            return {
                observation: "KMnO₄ tím chậm mất màu. Br⁻ oxy hóa thành Br₂. Dung dịch chuyển cam nâu (Br₂). Chậm hơn với I⁻ — sức khử: I⁻ > Br⁻ > Cl⁻. Thêm dung môi hữu cơ (vd: cyclohexane) → lớp hữu cơ cam nâu xác nhận Br₂. Xác nhận Br⁻.",
                newColor: "#c87820",
                colorChange: "tím → cam nâu (Br₂ giải phóng; Br⁻ xác nhận)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím chậm mất màu. Dung dịch chuyển cam nâu. Nếu thêm dung môi hữu cơ → lớp hữu cơ cam nâu hình thành.",
                colorChange: "tím → cam nâu",
            };
        },
    },
    {
        id: "redox/kmno4-nano2",
        requires: ["KMnO4_acid", "NaNO2"],
        produce() {
            return {
                observation: "KMnO₄ tím mất màu nhanh chóng. NO₂⁻ oxy hóa thành NO₃⁻. MnO₄⁻ khử thành Mn²⁺. Xác nhận nitrite khử (NO₂⁻) — không hiển thị bởi nitrate (NO₃⁻).",
                newColor: "#f5f5f5",
                colorChange: "tím → không màu (NO₂⁻ khử KMnO₄; NO₃⁻ không)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch tím mất màu nhanh chóng.",
                colorChange: "tím → không màu",
            };
        },
    },

    // ── Test bạc nitrat ───────────────────────────────────────────────────
    // Phải đứng trước rules BaCl2 vì BaCl2 chứa Cl⁻ (sẽ kết tủa AgCl).
    {
        id: "qualitative/agno3-chloride",
        // Nguồn Cl⁻: HCl, NaCl, BaCl2, FeCl3, NH4Cl, CaCl2
        matches: (chemicals) =>
            chemicals.includes("AgNO3") &&
            (chemicals.includes("HCl") || chemicals.includes("NaCl") ||
             chemicals.includes("BaCl2") || chemicals.includes("FeCl3") ||
             chemicals.includes("NH4Cl") || chemicals.includes("CaCl2")),
        produce() {
            return {
                observation: "Kết tủa trắng vón cục của bạc chloride (AgCl) hình thành ngay lập tức. Chuyển xám tím khi tiếp xúc với ánh sáng mặt trời. Tan dễ dàng trong NH₃(aq) loãng và cô đặc. Halogen xác nhận là Cl⁻.",
                newColor: "#f0f0f0",
                precipitate: "AgCl(s) – kết tủa trắng vón cục; tan trong NH₃ loãng",
                hasPrecipitate: true,
                colorChange: "không màu → trắng vón cục (AgCl)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng vón cục hình thành ngay lập tức. Chuyển xám tím khi tiếp xúc với ánh sáng mặt trời. Tan dễ dàng trong NH₃ loãng và cô đặc.",
                precipitate: "Kết tủa trắng vón cục; tan trong NH₃ loãng",
                colorChange: "không màu → kết tủa trắng vón cục",
            };
        },
    },
    {
        id: "qualitative/agno3-fe3aq",
        // fe3_aq chứa SO₄²⁻ nhưng không Cl⁻/Br⁻/I⁻ — không kết tủa AgX halogen
        matches: (chemicals) =>
            chemicals.includes("AgNO3") && chemicals.includes("fe3_aq"),
        produce() {
            return {
                observation: "Không kết tủa trắng vón cục của AgCl. Xác nhận không có Cl⁻, Br⁻ và I⁻. Bất kỳ độ đục nhẹ nào (Ag₂SO₄, tan một phần) tan khi thêm NH₃(aq). Test AgNO₃ âm tính cho halogen.",
                newColor: "#c46008",
                colorChange: "cam nâu → không thay đổi đáng kể (không kết tủa halogen)",
            };
        },
        blind() {
            return {
                observation: "Không kết tủa vón cục với AgNO₃. Bất kỳ độ đục nhẹ nào tan khi thêm NH₃(aq). Xác nhận không có Cl⁻, Br⁻ hoặc I⁻.",
                colorChange: "không thay đổi đáng kể (không kết tủa halogen)",
            };
        },
    },
    {
        id: "qualitative/agno3-bromide",
        requires: ["AgNO3", "KBr"],
        produce() {
            return {
                observation: "Kết tủa kem/kem nhạt của bạc bromide (AgBr) hình thành ngay lập tức. Không tan trong NH₃ loãng; chỉ tan trong NH₃(aq) cô đặc. Halogen xác nhận là Br⁻.",
                newColor: "#fffae0",
                precipitate: "AgBr(s) – kết tủa kem; không tan trong NH₃ loãng; tan trong NH₃ cô đặc",
                hasPrecipitate: true,
                colorChange: "không màu → kem (AgBr)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa kem/kem nhạt hình thành ngay lập tức. Không tan trong NH₃ loãng; chỉ tan trong NH₃ cô đặc.",
                precipitate: "Kết tủa kem; không tan trong NH₃ loãng; tan trong NH₃ cô đặc",
                colorChange: "không màu → kết tủa kem",
            };
        },
    },
    {
        id: "qualitative/agno3-iodide",
        // NH4I cũng cho kết tủa AgI vàng nhạt không tan trong NH₃
        matches: (chemicals) =>
            chemicals.includes("AgNO3") &&
            (chemicals.includes("KI") || chemicals.includes("NH4I")),
        produce() {
            return {
                observation: "Kết tủa vàng nhạt của bạc iodide (AgI) hình thành ngay lập tức. Không tan trong cả NH₃ loãng và cô đặc. Halogen xác nhận là I⁻.",
                newColor: "#ffffa0",
                precipitate: "AgI(s) – kết tủa vàng nhạt; không tan trong NH₃ (bất kỳ nồng độ nào)",
                hasPrecipitate: true,
                colorChange: "không màu → vàng nhạt (AgI)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa vàng nhạt hình thành ngay lập tức. Không tan trong cả NH₃ loãng và cô đặc.",
                precipitate: "Kết tủa vàng nhạt; không tan trong NH₃ (bất kỳ nồng độ nào)",
                colorChange: "không màu → kết tủa vàng nhạt",
            };
        },
    },
    {
        id: "qualitative/agno3-sulfate",
        requires: ["AgNO3", "H2SO4"],
        produce() {
            return {
                observation: "Kết tủa trắng/trắng nhạt của bạc sulfate (Ag₂SO₄) — ít dày/vón cục hơn AgCl. Hơi tan trong nước. Tan trong H₂SO₄ loãng dư.",
                newColor: "#f8f8f0",
                precipitate: "Ag₂SO₄(s) – kết tủa trắng (hơi tan)",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng/trắng nhạt hình thành — ít dày/vón cục hơn một số kết tủa bạc. Hơi tan trong nước. Tan trong axit loãng dư.",
                precipitate: "Kết tủa trắng (hơi tan)",
            };
        },
    },
    {
        id: "qualitative/agno3-carbonate",
        requires: ["AgNO3", "Na2CO3"],
        produce() {
            return {
                observation: "Kết tủa vàng nhạt/kem của bạc carbonate (Ag₂CO₃) hình thành. Tan trong axit nitric loãng.",
                newColor: "#fffacc",
                precipitate: "Ag₂CO₃(s) – kết tủa vàng nhạt; tan trong HNO₃ loãng",
                hasPrecipitate: true,
                colorChange: "không màu → vàng nhạt (Ag₂CO₃)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa vàng nhạt/kem hình thành. Tan trong axit nitric loãng.",
                precipitate: "Kết tủa vàng nhạt; tan trong HNO₃ loãng",
                colorChange: "không màu → kết tủa vàng nhạt",
            };
        },
    },
    {
        id: "qualitative/agno3-sulfite",
        requires: ["AgNO3", "Na2SO3"],
        produce() {
            return {
                observation: "Kết tủa trắng của bạc sulfite (Ag₂SO₃) hình thành. Tối thành nâu/đen khi đứng yên khi Ag₂S hình thành.",
                newColor: "#c0b8a8",
                precipitate: "Ag₂SO₃(s) – kết tủa trắng; tối thành Ag₂S khi đứng yên",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành. Tối thành nâu/đen khi đứng yên.",
                precipitate: "Kết tủa trắng; tối thành nâu/đen khi đứng yên",
            };
        },
    },
    {
        id: "qualitative/agno3-thiosulfate",
        requires: ["AgNO3", "Na2S2O3"],
        produce() {
            return {
                observation: "Kết tủa trắng của Ag₂S₂O₃ hình thành ngay lập tức. Nhanh chóng chuyển vàng sau đó nâu đen khi Ag₂S hình thành — cơ sở của hóa học sửa ảnh.",
                newColor: "#5a3a20",
                precipitate: "Ag₂S₂O₃ → Ag₂S – kết tủa trắng → nâu đen",
                hasPrecipitate: true,
                colorChange: "trắng → vàng → nâu đen tối (Ag₂S)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành ngay lập tức. Nhanh chóng chuyển vàng sau đó nâu đen khi đứng yên.",
                precipitate: "Kết tủa trắng → nâu đen (tối nhanh chóng)",
                colorChange: "trắng → vàng → nâu đen tối",
            };
        },
    },
    {
        id: "qualitative/agno3-naoh",
        requires: ["AgNO3", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa nâu đen của bạc oxide (Ag₂O) hình thành. (AgOH không ổn định và nhanh chóng mất nước thành Ag₂O.) Tan trong NH₃(aq) dư.",
                newColor: "#6b4f3a",
                precipitate: "Ag₂O(s) – kết tủa nâu đen",
                hasPrecipitate: true,
                colorChange: "không màu → nâu đen (Ag₂O)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa nâu đen hình thành. Tan trong NH₃(aq) dư.",
                precipitate: "Kết tủa nâu đen",
                colorChange: "không màu → kết tủa nâu đen",
            };
        },
    },
    {
        id: "qualitative/agno3-nh3",
        requires: ["AgNO3", "NH3_aq"],
        produce() {
            return {
                observation: "Kết tủa nâu nhạt (Ag₂O) hình thành với lượng NH₃ nhỏ, sau đó tan trong NH₃ dư cho dung dịch không màu phức diamminesilver(I) [Ag(NH₃)₂]⁺ — thuốc thử Tollens. Không kết tủa bền vững trong dư.",
                newColor: "#f5f5f5",
                colorChange: "không màu → nâu nhạt → không màu [Ag(NH₃)₂]⁺ (Tollens)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa nâu nhạt hình thành với lượng thuốc thử nhỏ, sau đó tan trong dư cho dung dịch không màu. Không kết tủa bền vững trong dư.",
                colorChange: "không màu → nâu nhạt → không màu trong dư",
            };
        },
    },

    // ── Na2CO3 + FeCl3 (thuỷ phân — kết tủa + CO2) ──────────────────────────────
    // Carbonate KHÔNG kết tủa sắt carbonate: Fe³⁺ thuỷ phân ưu tiên.
    // PHẢI đặt trước rules axit-carbonate và bacl2-carbonate.
    {
        id: "qualitative/na2co3-fecl3",
        matches: (chemicals) =>
            chemicals.includes("Na2CO3") && (chemicals.includes("FeCl3") || chemicals.includes("fe3_aq")),
        produce() {
            return {
                observation: "Kết tủa gỉ nâu/đỏ nâu hình thành ngay lập tức. Sủi bọt CO₂. Fe³⁺ bị thuỷ phân bởi CO₃²⁻ cho Fe(OH)₃(s) — không phải FeCO₃. 2FeCl₃ + 3Na₂CO₃ + 3H₂O → 2Fe(OH)₃↓ + 3CO₂↑ + 6NaCl. Kết tủa nâu phân biệt Fe³⁺ với Ca²⁺ (kết tủa trắng) và Cu²⁺ (kết tủa xanh lục).",
                newColor: "#b05a10",
                precipitate: "Fe(OH)₃(s) – kết tủa gỉ nâu (thuỷ phân, không phải FeCO₃)",
                hasPrecipitate: true,
                gas: "CO₂ (sủi bọt)",
                colorChange: "cam nâu → kết tủa gỉ nâu + sủi bọt",
            };
        },
        blind() {
            return {
                observation: "Kết tủa gỉ nâu hình thành ngay lập tức với sủi bọt. Khí CO₂ thoát ra.",
                precipitate: "Kết tủa gỉ nâu",
                gas: "Sủi bọt (CO₂)",
                colorChange: "dung dịch màu → kết tủa gỉ nâu + sủi bọt",
            };
        },
    },

    // ── NaNO2 + axit → khói nâu ────────────────────────────────────────────
    {
        id: "qualitative/nano2-acid",
        matches: (chemicals) =>
            chemicals.includes("NaNO2") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Khói nâu/đỏ nâu của NO₂ thoát ra. NO xanh nhạt/không màu cũng hình thành. Dung dịch chuyển xanh nhạt sau đó không màu. 3HNO₂ → HNO₃ + 2NO↑ + H₂O (phân ly). Dung dịch axit hóa không ổn định. Nguy hiểm — khói độc (cần mũ khói).",
                gas: "NO₂ (khói nâu) + NO (không màu); độc",
                colorChange: "không màu → xanh nhạt → không màu (với khói nâu trên dung dịch)",
            };
        },
        blind() {
            return {
                observation: "Khói nâu thoát ra khi thêm axit. Dung dịch trở nên không ổn định và không màu. Khói độc.",
                gas: "Khói nâu; độc",
                colorChange: "không màu (khói nâu trên dung dịch)",
            };
        },
    },

    // ── Axit + anion → thoát khí ──────────────────────────────────────────
    // Trước rules BaCl2: axit phân hủy carbonate/sulfite trước khi Ba²⁺ có thể kết tủa chúng.
    {
        id: "qualitative/acid-carbonate",
        matches: (chemicals) =>
            chemicals.includes("Na2CO3") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Sủi bọt mạnh. Khí CO₂ không màu, không mùi thoát ra. Chuyển nước vôi thành sữa trắng. Carbonate xác nhận: CO₃²⁻ + 2H⁺ → H₂O + CO₂.",
                gas: "CO₂ – chuyển nước vôi thành sữa",
                colorChange: "sủi bọt (CO₂)",
            };
        },
        blind() {
            return {
                observation: "Sủi bọt mạnh. Khí không màu, không mùi thoát ra. Chuyển nước vôi thành sữa trắng.",
                gas: "Khí không màu, không mùi; chuyển nước vôi thành sữa",
                colorChange: "sủi bọt",
            };
        },
    },
    {
        id: "qualitative/acid-sulfite",
        matches: (chemicals) =>
            chemicals.includes("Na2SO3") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Sủi bọt khí sulfur dioxide (SO₂) nồng nặc/ngột ngạt. Chuyển giấy litmus đỏ ẩm thành xanh sau đó tẩy trắng. Mất màu dung dịch KMnO₄ axit hóa. SO₃²⁻ + 2H⁺ → H₂O + SO₂.",
                gas: "SO₂ – khí nồng nặc ngột ngạt; chuyển giấy litmus ẩm đỏ sau đó tẩy trắng",
                colorChange: "sủi bọt (SO₂)",
            };
        },
        blind() {
            return {
                observation: "Sủi bọt khí nồng nặc/ngột ngạt. Chuyển giấy litmus ẩm sau đó tẩy trắng. Mất màu dung dịch KMnO₄ axit hóa.",
                gas: "Khí nồng nặc, ngột ngạt; chuyển giấy litmus ẩm sau đó tẩy trắng",
                colorChange: "sủi bọt (khí nồng nặc)",
            };
        },
    },

    // ── Test kết tủa BaCl2 ──────────────────────────────────────────────
    {
        id: "qualitative/bacl2-thiosulfate",
        requires: ["BaCl2", "Na2S2O3"],
        produce() {
            return {
                observation: "Không kết tủa quan sát ngay lập tức. Khi đứng yên với H⁺, kết tủa trắng nhạt/vàng nhạt hình thành chậm.",
                precipitate: "kết tủa trắng nhạt/vàng nhạt chậm",
                hasPrecipitate: true,
            };
        },
        // Quan sát đã mô tả chỉ hiện tượng vật lý — không cần blind.
    },
    {
        id: "qualitative/bacl2-sulfate",
        // Nguồn SO4²⁻: H2SO4, CuSO4, FeSO4, fe3_aq, AlNH4SO4_aq (alum)
        matches: (chemicals) =>
            chemicals.includes("BaCl2") &&
            (chemicals.includes("H2SO4") || chemicals.includes("CuSO4") ||
             chemicals.includes("FeSO4") || chemicals.includes("fe3_aq") ||
             chemicals.includes("AlNH4SO4_aq")),
        produce() {
            return {
                observation: "Kết tủa trắng của barium sulfate (BaSO₄) hình thành ngay lập tức. Không tan trong HCl loãng dư. Ion sulfate xác nhận.",
                newColor: "#f8f8f8",
                precipitate: "BaSO₄(s) – kết tủa trắng, không tan trong HCl loãng",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành ngay lập tức. Không tan trong HCl loãng dư.",
                precipitate: "Kết tủa trắng, không tan trong HCl loãng",
            };
        },
    },
    {
        id: "qualitative/bacl2-sulfite",
        requires: ["BaCl2", "Na2SO3"],
        produce() {
            return {
                observation: "Kết tủa trắng của barium sulfite (BaSO₃) hình thành. Tan trong axit mạnh loãng dư — phân biệt SO₃²⁻ với SO₄²⁻.",
                newColor: "#f5f5f5",
                precipitate: "BaSO₃(s) – kết tủa trắng, tan trong HCl loãng",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành. Tan trong axit mạnh loãng dư.",
                precipitate: "Kết tủa trắng, tan trong HCl loãng",
            };
        },
    },
    {
        id: "qualitative/bacl2-carbonate",
        requires: ["BaCl2", "Na2CO3"],
        produce() {
            return {
                observation: "Kết tủa trắng của barium carbonate (BaCO₃) hình thành. Tan trong axit hydrochloric loãng với sủi bọt — phân biệt CO₃²⁻ với SO₄²⁻ (không tan trong HCl).",
                newColor: "#f8f8f8",
                precipitate: "BaCO₃(s) – kết tủa trắng, tan trong HCl loãng (với CO₂)",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành. Tan trong axit hydrochloric loãng với sủi bọt.",
                precipitate: "Kết tủa trắng, tan trong HCl loãng (với sủi bọt)",
            };
        },
    },

    // ── Test cation NaOH ──────────────────────────────────────────────────────
    {
        id: "qualitative/naoh-cuso4",
        requires: ["NaOH", "CuSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh nhạt của copper(II) hydroxide Cu(OH)₂ hình thành. Không tan trong NaOH dư.",
                newColor: "#b8d4e8",
                precipitate: "Cu(OH)₂(s) – kết tủa xanh nhạt, không tan trong NaOH dư",
                hasPrecipitate: true,
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh nhạt hình thành. Không tan trong NaOH dư.",
                precipitate: "Kết tủa xanh nhạt, không tan trong NaOH dư",
            };
        },
    },
    {
        id: "qualitative/naoh-feso4",
        requires: ["NaOH", "FeSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh bẩn/xanh tối của iron(II) hydroxide Fe(OH)₂ hình thành. Không tan trong NaOH dư. Tối thành gỉ đỏ nâu khi đứng yên (oxy hóa không khí: Fe(OH)₂ → Fe(OH)₃).",
                newColor: "#6a8a5a",
                precipitate: "Fe(OH)₂(s) – kết tủa xanh bẩn (→ gỉ nâu khi đứng yên trong không khí)",
                hasPrecipitate: true,
                colorChange: "xanh nhạt → kết tủa xanh bẩn (→ gỉ nâu khi tiếp xúc không khí)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh bẩn/xanh tối hình thành. Không tan trong NaOH dư. Tối thành gỉ đỏ nâu khi đứng yên trong không khí.",
                precipitate: "Kết tủa xanh bẩn (→ gỉ nâu khi đứng yên trong không khí)",
                colorChange: "xanh nhạt → kết tủa xanh bẩn",
            };
        },
    },
    // ── Quy tắc điểm cuối chỉ thị axit-bazơ ────────────────────────────────────
    // PHẢI đứng trước naoh-neutralise (trận đầu thắng).
    // Kích hoạt bất cứ khi nào chỉ thị ở trong bình cùng với bất kỳ axit hoặc bazơ nào.
    // Hàm produce() tính toán cân bằng axit/bazơ hiện tại và trả về
    // màu đúng + quan sát ở mỗi bước thêm 1 cm³.
    {
        id: "titration/phenolphthalein",
        matches: (chemicals) =>
            chemicals.includes("phenolphthalein") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4") ||
             chemicals.includes("NaOH") || chemicals.includes("Na2CO3") ||
             chemicals.includes("NH3_aq")),
        produce(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            const contents = vessel.contents || [];
            const hasCarbonate = contents.some(c => c.chemical === "Na2CO3");
            const co2Note = hasCarbonate ? " (Sủi bọt CO₂ có thể quan sát khi HCl phản ứng với Na₂CO₃)" : "";

            // Chỉ chỉ thị + axit, chưa có bazơ
            if (baseMmol === 0 && acidMmol > 0) {
                return {
                    observation: `Chỉ thị phenolphthalein thêm. Dung dịch KHÔNG MÀU trong điều kiện axit (pH < 8.2).${co2Note} Thêm kiềm từ burette để bắt đầu chuẩn độ.`,
                    newColor: "#fff0f8",
                    colorChange: "không màu (axit, pH < 8.2)",
                };
            }
            // Chỉ chỉ thị + bazơ, chưa có axit
            if (acidMmol === 0 && baseMmol > 0) {
                return {
                    observation: "Chỉ thị phenolphthalein trong dung dịch kiềm: hồng vĩnh viễn. Không có axit. Thêm axit để bắt đầu chuẩn độ.",
                    newColor: "#ffb0d0",
                    colorChange: "hồng (kiềm, pH > 8.2)",
                };
            }
            // Cả axit và bazơ đều có — tính toán cân bằng
            if (excess < -2.0) {
                return {
                    observation: `Axit dư lớn (axit: ${acidMmol.toFixed(1)} mmol, bazơ: ${baseMmol.toFixed(1)} mmol). Phenolphthalein KHÔNG MÀU. Tiếp tục thêm kiềm từ burette.${co2Note}`,
                    newColor: "#fff0f8",
                    colorChange: "không màu (vẫn axit)",
                };
            }
            if (excess < 0) {
                return {
                    observation: `⚠️ GẦN ĐIỂM CUỐI — axit dư chỉ ${Math.abs(excess).toFixed(1)} mmol. Hồng nhạt xuất hiện sau đó nhạt khi khuấy. Thêm kiềm GIỌT GIỌT ngay bây giờ.${co2Note}`,
                    newColor: "#ffe0f0",
                    colorChange: "không màu → hồng nhạt nhạt (thêm giọt giọt!)",
                };
            }
            if (excess <= 1.0) {
                return {
                    observation: `✓ ĐẠT ĐIỂM CUỐI — hồng nhạt vĩnh viễn. Bazơ dư chỉ ${excess.toFixed(1)} mmol (≈ nửa giọt tương đương). Ghi lần đọc burette ngay bây giờ.`,
                    newColor: "#ffb0d0",
                    colorChange: "không màu → hồng nhạt vĩnh viễn ✓ ĐIỂM CUỐI",
                };
            }
            return {
                observation: `Chuẩn độ quá mức — ${excess.toFixed(1)} mmol kiềm dư. Phenolphthalein HỒNG SÂU/MAGENTA. Điểm cuối đã qua. Lặp lại chuẩn độ.`,
                newColor: "#e060a0",
                colorChange: "hồng sâu/magenta (chuẩn độ quá mức — kiềm dư)",
            };
        },
        blind(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            if (baseMmol === 0 && acidMmol > 0)
                return { observation: "Chỉ thị thêm. Dung dịch không màu. Thêm kiềm từ burette." };
            if (acidMmol === 0 && baseMmol > 0)
                return { observation: "Chỉ thị trong dung dịch kiềm: hồng vĩnh viễn. Không có axit." };
            if (excess < -2.0)
                return { observation: "Không màu. Vẫn axit. Tiếp tục thêm kiềm." };
            if (excess < 0)
                return { observation: "⚠️ Hồng nhạt xuất hiện sau đó nhạt. GẦN ĐIỂM CUỐI — thêm giọt giọt." };
            if (excess <= 1.0)
                return { observation: "✓ Hồng nhạt vĩnh viễn — ĐẠT ĐIỂM CUỐI. Ghi lần đọc burette." };
            return { observation: "Hồng sâu/magenta — chuẩn độ quá mức. Lặp lại với dung dịch mới." };
        },
    },
    {
        id: "titration/methyl-orange",
        matches: (chemicals) =>
            chemicals.includes("methyl_orange") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4") ||
             chemicals.includes("NaOH") || chemicals.includes("Na2CO3") ||
             chemicals.includes("NH3_aq")),
        produce(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            const contents = vessel.contents || [];
            const hasCarbonate = contents.some(c => c.chemical === "Na2CO3");
            const co2Note = hasCarbonate ? " Sủi bọt CO₂ xảy ra khi HCl phản ứng với Na₂CO₃ — điều này bình thường." : "";

            if (baseMmol === 0 && acidMmol > 0) {
                return {
                    observation: `Chỉ thị methyl orange thêm. Dung dịch ĐỎ trong điều kiện axit (pH < 3.1).${co2Note} Thêm kiềm từ burette để bắt đầu chuẩn độ. Màu điểm cuối = CAM (không phải vàng).`,
                    newColor: "#cc2200",
                    colorChange: "đỏ (axit mạnh, pH < 3.1)",
                };
            }
            if (acidMmol === 0 && baseMmol > 0) {
                return {
                    observation: "Methyl orange trong dung dịch kiềm: VÀNG (pH > 4.4). Thêm axit để bắt đầu chuẩn độ.",
                    newColor: "#ddaa00",
                    colorChange: "vàng (kiềm, pH > 4.4)",
                };
            }
            if (excess < -2.0) {
                return {
                    observation: `Axit dư lớn (axit: ${acidMmol.toFixed(1)} mmol, bazơ: ${baseMmol.toFixed(1)} mmol). Methyl orange ĐỎ. Tiếp tục thêm kiềm.${co2Note}`,
                    newColor: "#cc2200",
                    colorChange: "đỏ (axit mạnh)",
                };
            }
            if (excess < 0) {
                return {
                    observation: `⚠️ GẦN ĐIỂM CUỐI — chuyển từ ĐỎ sang CAM. Axit dư chỉ ${Math.abs(excess).toFixed(1)} mmol. Thêm kiềm GIỌT GIỌT. Điểm cuối là CAM (vĩnh viễn), không phải vàng.${co2Note}`,
                    newColor: "#dd6600",
                    colorChange: "đỏ → cam (gần điểm cuối — thêm giọt giọt!)",
                };
            }
            if (excess <= 1.0) {
                return {
                    observation: `✓ ĐẠT ĐIỂM CUỐI — dung dịch là CAM (pH ≈ 4.0). Bazơ dư ${excess.toFixed(1)} mmol. Ghi lần đọc burette. Lưu ý: điểm cuối methyl orange cho chuẩn độ axit mạnh/Na₂CO₃.`,
                    newColor: "#cc6600",
                    colorChange: "đỏ → cam ✓ ĐIỂM CUỐI (pH ≈ 4.0)",
                };
            }
            return {
                observation: `Chuẩn độ quá mức — ${excess.toFixed(1)} mmol kiềm dư. Methyl orange VÀNG (pH > 4.4). Điểm cuối ở cam. Lặp lại chuẩn độ.`,
                newColor: "#ddaa00",
                colorChange: "cam → vàng (chuẩn độ quá mức)",
            };
        },
        blind(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            if (baseMmol === 0 && acidMmol > 0)
                return { observation: "Đỏ (axit mạnh). Thêm kiềm từ burette. Màu điểm cuối = cam." };
            if (acidMmol === 0 && baseMmol > 0)
                return { observation: "Vàng (kiềm). Thêm axit để bắt đầu chuẩn độ." };
            if (excess < -2.0)
                return { observation: "Đỏ. Vẫn axit mạnh. Tiếp tục thêm kiềm." };
            if (excess < 0)
                return { observation: "⚠️ Chuyển cam. GẦN ĐIỂM CUỐI — thêm giọt giọt ngay bây giờ." };
            if (excess <= 1.0)
                return { observation: "✓ CAM — ĐẠT ĐIỂM CUỐI. Ghi lần đọc burette." };
            return { observation: "Vàng — chuẩn độ quá mức (kiềm quá nhiều). Lặp lại chuẩn độ." };
        },
    },

    // ── Chỉ thị bromophenol blue ─────────────────────────────────────────────
    // Cho chuẩn độ MHCO₃ + H₂SO₄ (kiểu 2021). Vàng < pH 3; xanh ở pH 3–4.5;
    // lam > pH 4.5. Bắt đầu lam trong bình kiềm MHCO₃; thêm axit → điểm cuối xanh.
    // Đặt ở đây để kích hoạt trước naoh-neutralise và nahco3-acid rules chung.
    {
        id: "titration/bromophenol-blue",
        matches: (chemicals) =>
            chemicals.includes("bromophenol_blue") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4") ||
             chemicals.includes("NaOH") || chemicals.includes("Na2CO3") ||
             chemicals.includes("NaHCO3") || chemicals.includes("NaHCO3_aq")),
        produce(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            if (baseMmol === 0 && acidMmol > 0) {
                return {
                    observation: "Bromophenol blue trong axit — VÀNG (pH < 3). Thêm kiềm từ burette. Điểm cuối: vàng → xanh/lam-xanh.",
                    newColor: "#ddaa00",
                    colorChange: "vàng (axit, pH < 3)",
                };
            }
            if (acidMmol === 0 && baseMmol > 0) {
                return {
                    observation: "Bromophenol blue trong dung dịch kiềm — LAM (pH > 4.5). Thêm axit từ burette. Màu điểm cuối: vàng-xanh hoặc xanh.",
                    newColor: "#4040c0",
                    colorChange: "lam (kiềm, pH > 4.5)",
                };
            }
            if (excess < -2.0) {
                return {
                    observation: `Axit dư lớn (axit: ${acidMmol.toFixed(1)} mmol, bazơ: ${baseMmol.toFixed(1)} mmol). Bromophenol blue VÀNG. Tiếp tục thêm bazơ.`,
                    newColor: "#ddaa00",
                    colorChange: "vàng (axit dư lớn)",
                };
            }
            if (excess < 0) {
                return {
                    observation: `⚠️ GẦN ĐIỂM CUỐI — VÀNG-XANH, nhạt dần. Bazơ dư: ${Math.abs(excess).toFixed(1)} mmol. Thêm kiềm GIỌT GIỌT.`,
                    newColor: "#88aa20",
                    colorChange: "vàng → vàng-xanh (gần điểm cuối — thêm giọt giọt!)",
                };
            }
            if (excess <= 1.0) {
                return {
                    observation: `✓ ĐẠT ĐIỂM CUỐI — XANH/LAM-XANH (pH ≈ 4.5). Bazơ dư chỉ ${excess.toFixed(1)} mmol. Ghi lần đọc burette.`,
                    newColor: "#3a8a40",
                    colorChange: "vàng → xanh ✓ ĐIỂM CUỐI (pH ≈ 4.5)",
                };
            }
            return {
                observation: `Chuẩn độ quá mức — ${excess.toFixed(1)} mmol bazơ dư. Bromophenol blue LAM. Điểm cuối ở xanh. Lặp lại chuẩn độ.`,
                newColor: "#4040c0",
                colorChange: "xanh → lam (chuẩn độ quá mức)",
            };
        },
        blind(vessel) {
            const { acidMmol, baseMmol, excess } = _titrationBalance(vessel);
            if (baseMmol === 0 && acidMmol > 0)
                return { observation: "Vàng (axit). Thêm kiềm từ burette. Điểm cuối: vàng → xanh." };
            if (acidMmol === 0 && baseMmol > 0)
                return { observation: "Lam (kiềm). Thêm axit từ burette. Điểm cuối: lam → xanh." };
            if (excess < -2.0)
                return { observation: "Vàng. Axit dư. Tiếp tục thêm kiềm." };
            if (excess < 0)
                return { observation: "⚠️ Vàng-xanh. GẦN ĐIỂM CUỐI — thêm kiềm giọt giọt." };
            if (excess <= 1.0)
                return { observation: "✓ XANH — ĐIỂM CUỐI. Ghi lần đọc burette." };
            return { observation: "Lam — chuẩn độ quá mức (kiềm quá nhiều). Lặp lại chuẩn độ." };
        },
    },

    {
        id: "qualitative/naoh-neutralise",
        // NaOH + axit → muối + nước (trung hòa, không thay đổi nhìn thấy)
        matches: (chemicals) =>
            chemicals.includes("NaOH") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Trung hòa axit-bazơ. Không thay đổi nhìn thấy (cả hai dung dịch không màu). Dung dịch ấm nhẹ — phản ứng tỏa nhiệt. pH tiếp cận 7.",
                colorChange: "không thay đổi nhìn thấy (trung hòa; tăng nhiệt nhẹ)",
            };
        },
    },

    // ── Test cation NH3(aq) ───────────────────────────────────────────────────
    {
        id: "qualitative/nh3-cuso4",
        requires: ["NH3_aq", "CuSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh nhạt của Cu(OH)₂ hình thành ban đầu. Tan trong NH₃(aq) dư cho dung dịch xanh hoàng gia sâu của tetraamminecopper(II) [Cu(NH₃)₄]²⁺.",
                newColor: "#1a4a9a",
                precipitate: "Cu(OH)₂ ban đầu (kết tủa xanh nhạt) → tan trong NH₃ dư",
                hasPrecipitate: false,
                colorChange: "xanh → kết tủa xanh nhạt → dung dịch xanh hoàng gia sâu trong NH₃ dư",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh nhạt hình thành ban đầu. Tan trong NH₃(aq) dư cho dung dịch xanh hoàng gia sâu.",
                precipitate: "Kết tủa xanh nhạt ban đầu → tan trong NH₃ dư",
                colorChange: "dung dịch màu → kết tủa xanh nhạt → xanh hoàng gia sâu trong dư",
            };
        },
    },
    {
        id: "qualitative/nh3-feso4",
        requires: ["NH3_aq", "FeSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh bẩn/xanh tối của Fe(OH)₂ hình thành. Không tan trong NH₃ dư (phân biệt chính với Cu²⁺). Tối thành gỉ nâu khi đứng yên.",
                newColor: "#6a8a5a",
                precipitate: "Fe(OH)₂(s) – kết tủa xanh bẩn, không tan trong NH₃ dư",
                hasPrecipitate: true,
                colorChange: "xanh nhạt → kết tủa xanh bẩn",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh bẩn/xanh tối hình thành. Không tan trong NH₃ dư. Tối thành gỉ nâu khi đứng yên.",
                precipitate: "Kết tủa xanh bẩn, không tan trong NH₃ dư",
                colorChange: "xanh nhạt → kết tủa xanh bẩn",
            };
        },
    },

    // ── Nhôm + kiềm (amphoteric — PHẢI đứng trước mg-acid / zn-acid) ────────
    {
        id: "qualitative/al-naoh",
        matches: (chemicals) =>
            chemicals.includes("Al_foil") && chemicals.includes("NaOH"),
        produce() {
            return {
                observation: "Al tan mạnh trong NaOH(aq). Sủi bọt đều sau đó mạnh. Khí H₂ thoát ra — nổ với que gỗ cháy. Dung dịch ấm. Tetrahydroxoaluminate [Al(OH)₄]⁻ (aluminat) hình thành trong dung dịch. ĐẶC TRƯNG: rất ít kim loại tan trong kiềm (Al là amphoteric).",
                gas: "H₂ – nổ với que gỗ cháy",
                colorChange: "dung dịch không màu (Al tan mạnh trong NaOH)",
                tempChange: 8,
            };
        },
        blind() {
            return {
                observation: "Kim loại tan mạnh trong NaOH(aq). Sủi bọt đều. Khí không màu thoát ra — nổ với que gỗ cháy. Dung dịch ấm. Hành vi bất thường: tan trong kiềm.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "dung dịch không màu (kim loại tan trong NaOH)",
            };
        },
    },

    // ── Nhôm + axit ──────────────────────────────────────────────────────
    {
        id: "qualitative/al-acid",
        matches: (chemicals) =>
            chemicals.includes("Al_foil") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Nhôm foil tan trong axit với sủi bọt đều. Khí H₂ thoát ra — nổ với que gỗ cháy. Dung dịch ấm. Dung dịch Al³⁺ không màu (AlCl₃ hoặc Al₂(SO₄)₃) hình thành. Foil dần biến mất.",
                gas: "H₂ – nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt; Al tan)",
                tempChange: 10,
            };
        },
        blind() {
            return {
                observation: "Kim loại tan trong axit với sủi bọt đều. Khí không màu thoát ra — nổ với que gỗ cháy. Dung dịch ấm. Kim loại dần biến mất.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt; kim loại tan)",
            };
        },
    },

    // ── Nhôm + CuSO4 (thay thế) ─────────────────────────────────────
    {
        id: "energetics/al-cuso4",
        matches: (chemicals) =>
            chemicals.includes("Al_foil") && chemicals.includes("CuSO4"),
        produce() {
            const deltaT = 12;
            return {
                observation: `Dung dịch CuSO₄ xanh chậm mất màu. Kim loại đồng đỏ/nâu lắng đọng trên bề mặt nhôm foil. Al thay thế Cu (Al cao hơn trong dãy hoạt động). Nhiệt độ tăng ~${deltaT}°C. Phản ứng cuối cùng chậm lại khi lớp Cu ngăn cản tiếp xúc thêm.`,
                newColor: "#d4b896",
                precipitate: "Cu(s) – lớp kim loại đỏ/nâu trên Al",
                hasPrecipitate: true,
                tempChange: deltaT,
                colorChange: "xanh → không màu + lắng đọng Cu đỏ-nâu trên Al",
            };
        },
        blind() {
            return {
                observation: "Dung dịch xanh chậm nhạt. Chất rắn đỏ/nâu lắng đọng trên bề mặt kim loại. Nhiệt độ tăng. Phản ứng chậm lại khi lớp rắn hình thành trên kim loại.",
                precipitate: "Chất rắn kim loại đỏ/nâu trên bề mặt",
                colorChange: "xanh → không màu + lắng đọng đỏ-nâu trên kim loại",
            };
        },
    },

    // ── Mg + dung dịch Fe³⁺ axit (fe3_aq) ────────────────────────────────────
    // fe3_aq là axit (H⁺ từ thủy phân Fe³⁺) và Fe³⁺ là chất oxy hóa.
    // Mg + 2H⁺ → Mg²⁺ + H₂(g) VÀ Mg + 2Fe³⁺ → Mg²⁺ + 2Fe²⁺
    // PHẢI đứng trước qualitative/mg-acid để kích hoạt khi fe3_aq có mặt.
    {
        id: "qualitative/mg-fe3",
        matches: (chemicals) =>
            (chemicals.includes("Mg_powder") || chemicals.includes("Mg_ribbon")) &&
            chemicals.includes("fe3_aq"),
        produce() {
            return {
                observation: "Quan sát sủi bọt — khí hydro (H₂) thoát ra; nổ với que gỗ cháy. Mg phản ứng với H⁺ có mặt trong dung dịch sắt(III) axit: Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g). Fe³⁺ cũng oxy hóa Mg: Mg + 2Fe³⁺ → Mg²⁺ + 2Fe²⁺. Màu dung dịch thay đổi từ cam-gỉ sang xanh nhạt/vàng (Fe³⁺ → Fe²⁺) khi Mg tan.",
                gas: "H₂ – nổ với que gỗ cháy",
                newColor: "#8ab86a",
                colorChange: "cam-gỉ → xanh nhạt/vàng (Fe²⁺; Mg tan)",
            };
        },
        blind() {
            return {
                observation: "Quan sát sủi bọt — khí không màu thoát ra; nổ với que gỗ cháy. Chất rắn tan. Màu dung dịch thay đổi sang bóng nhạt hơn. Xác nhận H⁺ và/hoặc cation oxy hóa có mặt.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "dung dịch màu → nhạt hơn; chất rắn tan",
            };
        },
    },

    // ── Mg + axit (HOẶC-logic ở cả hai bên) ────────────────────────────────────
    {
        id: "qualitative/mg-acid",
        matches: (chemicals) =>
            (chemicals.includes("Mg_powder") || chemicals.includes("Mg_ribbon")) &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Sủi bọt mạnh. Mg tan nhanh. Khí hydro thoát ra — nổ với que gỗ cháy (H₂). Dung dịch ấm đáng kể.",
                gas: "H₂ – nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt mạnh)",
            };
        },
        blind() {
            return {
                observation: "Sủi bọt mạnh. Chất rắn tan nhanh. Khí không màu thoát ra — nổ với que gỗ cháy. Dung dịch ấm đáng kể.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt mạnh)",
            };
        },
    },

    // ── Zn + NaOH (amphoteric — PHẢI đứng trước zn-acid) ────────────────────────
    {
        id: "qualitative/zn-naoh",
        matches: (chemicals) =>
            (chemicals.includes("Zn") || chemicals.includes("Zn_powder")) &&
            chemicals.includes("NaOH"),
        produce() {
            return {
                observation: "Kẽm tan trong NaOH(aq) — hành vi amphoteric. Sủi bọt; khí H₂ thoát ra (nổ với que gỗ cháy). Tetrahydroxozincat không màu [Zn(OH)₄]²⁻ (zincat) hình thành. Phản ứng ít mạnh hơn Al + NaOH. Zn_powder phản ứng nhanh hơn (diện tích bề mặt lớn hơn). ĐẶC TRƯNG: Zn và Al đều tan trong NaOH; Mg thì không.",
                gas: "H₂ – nổ với que gỗ cháy",
                colorChange: "không màu (Zn tan; sủi bọt)",
                tempChange: 5,
            };
        },
        blind() {
            return {
                observation: "Kim loại tan trong NaOH(aq). Sủi bọt; khí không màu thoát ra (nổ với que gỗ cháy). Phản ứng xảy ra chậm; dạng bột phản ứng nhanh hơn. Hành vi amphoteric.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "không màu (kim loại tan trong NaOH; sủi bọt)",
            };
        },
    },

    // ── Zn + axit ─────────────────────────────────────────────────────────────
    {
        id: "qualitative/zn-acid",
        matches: (chemicals) =>
            (chemicals.includes("Zn") || chemicals.includes("Zn_powder")) &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Kẽm tan với sủi bọt đều. Khí hydro thoát ra — nổ với que gỗ cháy (H₂). Zn_powder phản ứng nhanh hơn (diện tích bề mặt lớn hơn). Dung dịch ấm.",
                gas: "H₂ – nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt; Zn tan)",
            };
        },
        blind() {
            return {
                observation: "Chất rắn tan với sủi bọt đều. Khí không màu thoát ra — nổ với que gỗ cháy. Dung dịch ấm.",
                gas: "Khí không màu; nổ với que gỗ cháy",
                colorChange: "không màu (sủi bọt)",
            };
        },
    },

    // ── Carbonate precipitation ────────────────────────────────────────────────
    {
        id: "qualitative/na2co3-cuso4",
        requires: ["Na2CO3", "CuSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh lục của basic copper carbonate (Cu₂(OH)₂CO₃) hình thành. Dung dịch Cu²⁺ xanh nhạt khi đồng được kết tủa.",
                newColor: "#4a9a7a",
                precipitate: "Cu₂(OH)₂CO₃(s) – kết tủa xanh lục",
                hasPrecipitate: true,
                colorChange: "xanh → kết tủa xanh lục",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh lục hình thành. Dung dịch màu nhạt khi chất rắn kết tủa.",
                precipitate: "Kết tủa xanh lục",
                colorChange: "dung dịch màu → kết tủa xanh lục",
            };
        },
    },
    {
        id: "qualitative/na2co3-feso4",
        requires: ["Na2CO3", "FeSO4"],
        produce() {
            return {
                observation: "Kết tủa xanh nhạt/trắng của iron(II) carbonate (FeCO₃) hình thành. Có thể thấy sủi bọt nhẹ.",
                newColor: "#c8d8b8",
                precipitate: "FeCO₃(s) – kết tủa xanh nhạt/trắng",
                hasPrecipitate: true,
                colorChange: "dung dịch xanh nhạt → kết tủa xanh nhạt",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xanh nhạt/trắng hình thành. Có thể thấy sủi bọt nhẹ.",
                precipitate: "Kết tủa xanh nhạt/trắng",
                colorChange: "dung dịch xanh nhạt → kết tủa xanh nhạt",
            };
        },
    },
    {
        id: "qualitative/limewater-carbonate",
        requires: ["limewater", "Na2CO3"],
        produce() {
            return {
                observation: "Nước vôi chuyển sữa trắng. Calcium carbonate (CaCO₃) kết tủa. Test dương tính cho CO₃²⁻ / CO₂.",
                newColor: "#f0f0f0",
                precipitate: "CaCO₃(s) – kết tủa sữa trắng",
                hasPrecipitate: true,
                colorChange: "trong → sữa trắng (test carbonate/CO₂ dương tính)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch chuyển thành sữa trắng. Test dương tính cho carbonat hoặc CO₂.",
                precipitate: "Kết tủa sữa trắng",
                colorChange: "trong → sữa trắng",
            };
        },
    },

    // ── Iod / chuẩn độ ────────────────────────────────────────────────────
    {
        id: "titration/starch-iodine",
        // Kích hoạt bất cứ khi nào tinh bột có mặt VÀ I₂ đã được (hoặc có thể được) tạo ra:
        // – FA3_oxidiser (nguồn iodat/IO₃⁻)
        // – KI hoặc NH4I + bất kỳ chất oxy hóa nào giải phóng I₂
        // – I2_solution trực tiếp
        matches: (chemicals) =>
            chemicals.includes("starch") && (
                chemicals.includes("FA3_oxidiser") ||
                chemicals.includes("I2_solution") ||
                ((chemicals.includes("KI") || chemicals.includes("NH4I")) && (
                    chemicals.includes("KMnO4_acid") ||
                    chemicals.includes("H2O2") ||
                    chemicals.includes("CuSO4") ||
                    chemicals.includes("FeCl3") ||
                    chemicals.includes("fe3_aq")
                ))
            ),
        produce() {
            return {
                observation: "Màu xanh đen tối xuất hiện — phức tinh bột-iod hình thành. Xác nhận I₂ có mặt trong dung dịch.",
                newColor: "#1a1a4a",
                colorChange: "không màu/vàng nâu → xanh đen sâu (phức tinh bột-iod)",
            };
        },
        blind() {
            return {
                observation: "Màu xanh đen tối xuất hiện khi thêm tinh bột.",
                colorChange: "không màu/vàng nâu → xanh đen sâu",
            };
        },
    },
    {
        id: "titration/h2o2-fa3",
        requires: ["H2O2", "FA3_oxidiser"],
        produce() {
            return {
                observation: "Sủi bọt. Khí thắp sáng que gỗ cháy (O₂). FA3 oxy hóa H₂O₂, hoặc H₂O₂ khử FA3 tùy thuộc nồng độ.",
                gas: "O₂ – thắp sáng que gỗ cháy",
            };
        },
    },

    // ── Phân hủy nhiệt KNO3 ────────────────────────────────────────────
    {
        id: "thermal/kno3-heat",
        requires: ["KNO3"],
        actionFilter: "heat",
        produce() {
            return {
                observation: "KNO₃ nóng chảy thành chất lỏng không màu khi đun (~334°C). Khi đun mạnh: phân hủy thành kali nitrit (KNO₂) và oxy (O₂). 2KNO₃ → 2KNO₂ + O₂. Que gỗ cháy thắp sáng lại bởi O₂ thoát ra. KNO₃ nóng chảy là chất oxy hóa mạnh. Nitrat nhóm 1 phân hủy thành nitrit + O₂ (khác với nitrat nhóm 2 đi đến oxit + NO₂ + O₂).",
                gas: "O₂ – thắp sáng que gỗ cháy",
                colorChange: "chất rắn tinh thể trắng → nóng chảy không màu → cặn KNO₂ trắng",
            };
        },
        blind() {
            return {
                observation: "Chất rắn nóng chảy thành chất lỏng không màu khi đun. Khi đun mạnh hơn: khí không màu thoát ra thắp sáng que gỗ cháy.",
                gas: "Khí không màu; thắp sáng que gỗ cháy",
                colorChange: "chất rắn trắng → nóng chảy không màu",
            };
        },
    },

    // ── Nhiệt ───────────────────────────────────────────────────────────────
    {
        id: "thermal/potassium-alum-heat",
        requires: ["potassium_alum_hydrated"],
        actionFilter: "heat",
        produce(vessel) {
            const contents = vessel.contents || [];
            const mass = contents.find(c => c.chemical === "potassium_alum_hydrated")?.mass || 5;
            const residueMass = (mass * 258.2 / 474.4).toFixed(2);
            return {
                observation: `Chất rắn tinh thể trắng mất nước khi đun. Sizzling và bubbling khi nước thoát ra. Sau khi đun mạnh: cặn bột trắng khan (~${residueMass}g). Mất khối lượng = ${(mass - parseFloat(residueMass)).toFixed(2)}g (= nước kết tinh).`,
                colorChange: "tinh thể trắng → bột trắng (khan)",
            };
        },
    },

    // ── NH4Cl rắn — thăng hoa khi đun ──────────────────────────────────
    {
        id: "qualitative/nh4cl-solid-heat",
        requires: ["NH4Cl_solid"],
        actionFilter: "heat",
        produce() {
            return {
                observation: "NH₄Cl thăng hoa hoàn toàn — không có cặn lỏng. Khói trắng (hỗn hợp NH₃ + HCl hơi) lấp đầy ống. Vòng tinh thể trắng hình thành gần phần trên lạnh hơn của ống. Giấy quỳ đỏ ẩm gần miệng ống chuyển xanh (NH₃); giấy quỳ xanh ẩm xa hơn chuyển đỏ (HCl). NH₄Cl(s) ⇌ NH₃(g) + HCl(g). Xác nhận muối amoni bằng thăng hoa. Hòa tan vòng trắng trở lại trong nước → tái tạo NH₄Cl. NH₄⁺ xác nhận: không có cặn cố định, thăng hoa là chẩn đoán.",
                gas: "NH₃ + HCl (khói trắng; thăng hoa)",
                colorChange: "chất rắn trắng → khói trắng + vòng tinh thể trắng gần đầu ống; không cặn",
            };
        },
        blind() {
            return {
                observation: "Chất rắn thăng hoa khi đun — khói trắng lấp đầy ống. Vòng tinh thể trắng hình thành ở phần lạnh hơn. Mùi hăng. Giấy quỳ đỏ ẩm ở miệng ống chuyển xanh (NH₃); giấy quỳ xanh ẩm xa hơn chuyển đỏ (HCl). Không có cặn lỏng hoặc màu. Thăng hoa là chẩn đoán cho NH₄Cl.",
                gas: "Khói trắng (hai khí hăng); thăng hoa",
                colorChange: "chất rắn trắng → khói trắng + vòng tinh thể trắng; không cặn",
            };
        },
    },

    // ── Test cation/anion NH4I ────────────────────────────────────────────────
    {
        id: "qualitative/nh4i-naoh-heat",
        requires: ["NH4I", "NaOH"],
        actionFilter: "heat",
        produce() {
            return {
                observation: "Khi ấm với NaOH: khí amoni hăng (NH₃) thoát ra — giấy quỳ đỏ ẩm cầm trong hơi chuyển xanh. Không kết tủa. NH₄⁺ + OH⁻ → NH₃(g) + H₂O. Xác nhận NH₄⁺. NaOH lạnh không cho kết tủa (I⁻ không bị kết tủa bởi NaOH).",
                gas: "NH₃ – hăng; chuyển giấy quỳ đỏ ẩm xanh (khi ấm)",
                colorChange: "không thay đổi nhìn thấy trong dung dịch (khí NH₃ thoát ra khi ấm)",
            };
        },
        blind() {
            return {
                observation: "Khi ấm: mùi hăng. Giấy quỳ đỏ ẩm chuyển xanh. Không thay đổi nhìn thấy dung dịch.",
                gas: "Khí hăng; chuyển giấy quỳ đỏ ẩm xanh",
                colorChange: "không thay đổi nhìn thấy (khí hăng khi ấm)",
            };
        },
    },
    {
        id: "qualitative/nh4i-naoh",
        requires: ["NH4I", "NaOH"],
        produce() {
            return {
                observation: "Không kết tủa ở nhiệt độ phòng — I⁻ KHÔNG bị kết tủa bởi NaOH. Khi ấm: amoni hăng thoát ra — chuyển giấy quỳ đỏ ẩm xanh (NH₄⁺ xác nhận). Không thay đổi màu dung dịch. Đối chiếu: Fe³⁺ cho kết tủa nâu gỉ; Cu²⁺ cho kết tủa xanh nhạt.",
                colorChange: "không thay đổi nhìn thấy (không kết tủa; khí NH₃ khi ấm)",
            };
        },
        blind() {
            return {
                observation: "Không kết tủa ở nhiệt độ phòng. Khi ấm, khí hăng thoát ra — chuyển giấy quỳ đỏ ẩm xanh. Không thay đổi màu dung dịch.",
                colorChange: "không thay đổi nhìn thấy (khí hăng khi ấm)",
            };
        },
    },
    {
        id: "qualitative/nh4i-acid",
        matches: (chemicals) =>
            chemicals.includes("NH4I") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Không phản ứng nhìn thấy — không kết tủa, không khí, không thay đổi màu. NH₄I ổn định trong axit loãng. I⁻ không bị oxy hóa bởi H₂SO₄ hoặc HCl loãng (H₂SO₄ cô đặc sẽ oxy hóa I⁻ → I₂). NH₄⁺ không bị thay thế như NH₃ bởi axit.",
                colorChange: "không thay đổi nhìn thấy (NH₄I ổn định trong axit loãng)",
            };
        },
        blind() {
            return {
                observation: "Không thay đổi nhìn thấy. Không kết tủa, không khí thoát ra. Xác nhận không có nhóm dễ khử/oxy hóa phản ứng dưới điều kiện này.",
                colorChange: "không thay đổi nhìn thấy",
            };
        },
    },

    // ── Phản ứng CuCO₃ ────────────────────────────────────────────────────────
    // PHẢI đứng trước qualitative/acid-carbonate (yêu cầu Na2CO3 cụ thể).
    {
        id: "qualitative/cuco3-acid",
        matches: (chemicals) =>
            chemicals.includes("CuCO3") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Chất rắn CuCO₃ xanh tan trong axit với sủi bọt mạnh. CO₂ thoát ra — chuyển nước vôi thành sữa. Dung dịch CuCl₂ xanh/xanh ngọc (với HCl) hoặc CuSO₄ xanh nhạt (với H₂SO₄) hình thành. CuCO₃(s) + 2HCl(aq) → CuCl₂(aq) + H₂O(l) + CO₂(g). Test dung dịch với NaOH → kết tủa Cu(OH)₂ xanh nhạt (xác nhận Cu²⁺); với NH₃ (dư) → [Cu(NH₃)₄]²⁺ xanh sâu.",
                newColor: "#2a88c0",
                gas: "CO₂ – chuyển nước vôi thành sữa",
                colorChange: "chất rắn xanh tan → dung dịch xanh/xanh ngọc + sủi bọt CO₂",
            };
        },
        blind() {
            return {
                observation: "Chất rắn màu tan trong axit với sủi bọt mạnh. Khí không màu thoát ra — chuyển nước vôi thành sữa. Dung dịch màu (xanh/xanh ngọc) hình thành.",
                gas: "Khí không màu; chuyển nước vôi thành sữa",
                colorChange: "chất rắn màu → dung dịch xanh/xanh ngọc + sủi bọt",
            };
        },
    },
    {
        id: "thermal/cuco3-heat",
        requires: ["CuCO3"],
        actionFilter: "heat",
        produce() {
            return {
                observation: "Bột CuCO₃ xanh chuyển đen khi đun. Cặn CuO đen còn lại. Hơi nước ngưng tụ ở phần lạnh hơn của ống. CO₂ thoát ra — chuyển nước vôi thành sữa. CuCO₃(s) → CuO(s) + CO₂(g). Xác nhận CO₃²⁻ (test nước vôi) và Cu²⁺ (xanh → CuO đen). CuO đen tan trong HCl loãng → dung dịch xanh (Cu²⁺).",
                gas: "CO₂ – chuyển nước vôi thành sữa",
                colorChange: "chất rắn xanh → chất rắn đen (CuO) + CO₂ + ngưng tụ nước",
            };
        },
        blind() {
            return {
                observation: "Chất rắn thay đổi màu khi đun. Ngưng tụ nước nhìn thấy ở phần lạnh hơn của ống. Khí không màu thoát ra — chuyển nước vôi thành sữa. Cặn chất rắn màu còn lại.",
                gas: "Khí không màu; chuyển nước vôi thành sữa",
                colorChange: "chất rắn màu thay đổi màu khi đun; ngưng tụ nước",
            };
        },
    },

    // ── Na₂S₂O₃ + FeCl₃ → mất màu ────────────────────────────────────
    // PHẢI đứng trước qualitative/fecl3-naoh và qualitative/fecl3-nh3.
    {
        id: "qualitative/na2s2o3-fecl3",
        matches: (chemicals) =>
            chemicals.includes("Na2S2O3") &&
            (chemicals.includes("FeCl3") || chemicals.includes("fe3_aq")),
        produce() {
            return {
                observation: "Dung dịch FeCl₃ cam-nâu mất màu ngay lập tức thành không màu/rất nhạt. S₂O₃²⁻ khử Fe³⁺ thành Fe²⁺: 2Fe³⁺ + S₂O₃²⁻ → 2Fe²⁺ + S₄O₆²⁻ (tetrathionat). Đặc trưng: thiosulfat mất màu FeCl₃; sulfat (SO₄²⁻) KHÔNG — test chính để phân biệt S₂O₃²⁻ với SO₄²⁻.",
                newColor: "#f0f0f0",
                colorChange: "cam-nâu (FeCl₃) → không màu (Fe³⁺ khử thành Fe²⁺ bởi S₂O₃²⁻)",
            };
        },
        blind() {
            return {
                observation: "Dung dịch cam-nâu mất màu/chuyển không màu khi thêm thuốc thử. Xác nhận anion khử (S₂O₃²⁻). Đối chiếu: SO₄²⁻ không thay đổi với FeCl₃.",
                colorChange: "cam-nâu → không màu (mất màu xác nhận anion khử)",
            };
        },
    },

    // ── Test cation AlNH4SO4_aq (alum) ──────────────────────────────────────
    {
        id: "qualitative/alnh4so4-naoh",
        requires: ["AlNH4SO4_aq", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa gelatin trắng của Al(OH)₃ hình thành ngay lập tức. Al³⁺ + 3OH⁻ → Al(OH)₃(s). Tan trong NaOH dư → [Al(OH)₄]⁻ không màu (aluminat; amphoteric). Khi ấm: NH₃ hăng thoát ra — chuyển giấy quỳ đỏ ẩm xanh. NH₄⁺ + OH⁻ → NH₃ + H₂O. Xác nhận Al³⁺ (kết tủa trắng tan trong NaOH dư) và NH₄⁺ (NH₃ khi ấm).",
                newColor: "#f0f0f5",
                precipitate: "Al(OH)₃(s) – kết tủa gelatin trắng, tan trong NaOH dư",
                hasPrecipitate: true,
                gas: "NH₃ – hăng (khi ấm); chuyển giấy quỳ đỏ ẩm xanh",
                colorChange: "không màu → kết tủa gelatin trắng → không màu [Al(OH)₄]⁻ trong dư",
            };
        },
        blind() {
            return {
                observation: "Kết tủa gelatin trắng hình thành. Tan trong NaOH dư. Khi ấm: khí hăng thoát ra — chuyển giấy quỳ đỏ ẩm xanh. Xác nhận cation amphoteric (Al³⁺) và NH₄⁺.",
                precipitate: "Kết tủa gelatin trắng; tan trong NaOH dư",
                gas: "Khí hăng khi ấm; chuyển giấy quỳ đỏ ẩm xanh",
                colorChange: "không màu → kết tủa trắng → không màu (NaOH dư); NH₃ khi ấm",
            };
        },
    },
    {
        id: "qualitative/alnh4so4-nh3",
        requires: ["AlNH4SO4_aq", "NH3_aq"],
        produce() {
            return {
                observation: "Kết tủa gelatin trắng của Al(OH)₃ hình thành. Al³⁺ + 3NH₃ + 3H₂O → Al(OH)₃(s) + 3NH₄⁺. Không tan trong NH₃(aq) dư — phân biệt chính với Cu²⁺ (cho phức [Cu(NH₃)₄]²⁺ xanh sâu trong NH₃ dư). Xác nhận Al³⁺.",
                newColor: "#f0f0f5",
                precipitate: "Al(OH)₃(s) – kết tủa gelatin trắng, không tan trong NH₃ dư",
                hasPrecipitate: true,
                colorChange: "không màu → kết tủa gelatin trắng (không tan trong NH₃ dư)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa gelatin trắng hình thành. Không tan trong NH₃ dư. Phân biệt với Cu²⁺ (cho xanh sâu trong NH₃ dư).",
                precipitate: "Kết tủa gelatin trắng; không tan trong NH₃ dư",
                colorChange: "không màu → kết tủa gelatin trắng",
            };
        },
    },
    {
        id: "qualitative/fecl3-alum-no-reaction",
        requires: ["AlNH4SO4_aq", "FeCl3"],
        produce() {
            return {
                observation: "Không phản ứng đáng kể — màu FeCl₃ cam-nâu không thay đổi. Alum (SO₄²⁻, Al³⁺, NH₄⁺) không chứa chất khử; không ion nào khử Fe³⁺. Đối chiếu: Na₂S₂O₃ mất màu FeCl₃ ngay lập tức. Kết quả âm này giúp xác định SO₄²⁻ vs S₂O₃²⁻.",
                newColor: "#c46008",
                colorChange: "cam-nâu — không thay đổi (SO₄²⁻ không phản ứng với Fe³⁺)",
            };
        },
        blind() {
            return {
                observation: "Không thay đổi đáng kể màu. Xác nhận không có anion khử (S₂O₃²⁻ sẽ mất màu FeCl₃; SO₄²⁻ không).",
                colorChange: "không thay đổi đáng kể",
            };
        },
    },
    {
        id: "qualitative/kmno4-alum-no-reaction",
        matches: (chemicals) =>
            chemicals.includes("KMnO4_acid") && chemicals.includes("AlNH4SO4_aq") &&
            !chemicals.includes("KI") && !chemicals.includes("Na2S2O3") &&
            !chemicals.includes("Na2SO3") && !chemicals.includes("FeSO4") &&
            !chemicals.includes("H2O2") && !chemicals.includes("oxalic_acid"),
        produce() {
            return {
                observation: "Không phản ứng — KMnO₄ vẫn tím. SO₄²⁻ không thể khử MnO₄⁻. Kết quả âm mong đợi: alum chỉ chứa SO₄²⁻, Al³⁺, NH₄⁺ — không có chất khử. Đối chiếu: S₂O₃²⁻, SO₃²⁻, Fe²⁺, và H₂O₂ đều mất màu KMnO₄. Điều này xác nhận anion là SO₄²⁻ (không phải SO₃²⁻ hoặc S₂O₃²⁻).",
                newColor: "#9b10c8",
                colorChange: "tím (không thay đổi — SO₄²⁻ không phải chất khử)",
            };
        },
        blind() {
            return {
                observation: "Màu tím vẫn còn — không mất màu. Xác nhận không có chất khử (S₂O₃²⁻ hoặc SO₃²⁻ sẽ mất màu KMnO₄).",
                colorChange: "tím (không thay đổi)",
            };
        },
    },

    // ── Test cation Cr³⁺ (Cr_aq) ─────────────────────────────────────────────
    {
        id: "qualitative/cr3-naoh",
        requires: ["Cr_aq", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa Cr(OH)₃ xám-xanh hình thành ngay lập tức. Cr³⁺ + 3OH⁻ → Cr(OH)₃(s). Tan trong NaOH dư → dung dịch xanh tối [Cr(OH)₄]⁻ hoặc [Cr(OH)₆]³⁻ (amphoteric). Không NH₃ khi ấm. Phân biệt Cr³⁺ với Fe³⁺ (kết tủa nâu gỉ không tan trong NaOH dư) và Al³⁺ (kết tủa trắng tan trong NaOH dư → không màu).",
                newColor: "#3a6a3a",
                precipitate: "Cr(OH)₃(s) – kết tủa xám-xanh, tan trong NaOH dư → xanh tối",
                hasPrecipitate: true,
                colorChange: "xanh → kết tủa xám-xanh → dung dịch xanh tối trong NaOH dư",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xám-xanh hình thành. Tan trong NaOH dư cho dung dịch xanh tối. Không NH₃ khi ấm. Hành vi amphoteric.",
                precipitate: "Kết tủa xám-xanh; tan trong NaOH dư (dung dịch xanh tối)",
                colorChange: "kết tủa xám-xanh → xanh tối (NaOH dư)",
            };
        },
    },
    {
        id: "qualitative/cr3-nh3",
        requires: ["Cr_aq", "NH3_aq"],
        produce() {
            return {
                observation: "Kết tủa Cr(OH)₃ xám-xanh hình thành. Không tan trong NH₃(aq) dư — phân biệt Cr³⁺ với Cu²⁺ (phức xanh sâu với NH₃ dư). Xác nhận Cr³⁺. Cr(OH)₃ là chất rắn gelatin xám-xanh.",
                newColor: "#4a7a4a",
                precipitate: "Cr(OH)₃(s) – kết tủa xám-xanh, không tan trong NH₃ dư",
                hasPrecipitate: true,
                colorChange: "dung dịch xanh → kết tủa xám-xanh (không tan trong NH₃ dư)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa xám-xanh hình thành. Không tan trong NH₃(aq) dư.",
                precipitate: "Kết tủa xám-xanh; không tan trong NH₃ dư",
                colorChange: "kết tủa xám-xanh hình thành",
            };
        },
    },

    // ── Test cation Mn²⁺ (MnSO4) ─────────────────────────────────────────────
    {
        id: "qualitative/mn2-naoh",
        requires: ["MnSO4", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa Mn(OH)₂ trắng đục/màu thịt hình thành ngay lập tức. Không tan trong NaOH dư. Mn²⁺ + 2OH⁻ → Mn(OH)₂(s). Chuyển thành nâu nhạt rồi nâu tối khi đứng yên trong không khí — Mn(OH)₂ bị oxy hóa thành MnO₂·xH₂O bởi O₂ khí quyển. Thay đổi màu là chẩn đoán: trắng đục → nâu khi tiếp xúc không khí.",
                newColor: "#c8a878",
                precipitate: "Mn(OH)₂(s) – kết tủa trắng đục/màu thịt → nâu MnO₂ khi đứng trong không khí",
                hasPrecipitate: true,
                colorChange: "hồng nhạt → kết tủa trắng đục → nâu (oxy hóa không khí của Mn(OH)₂ → MnO₂)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng đục/màu thịt hình thành ngay lập tức. Không tan trong NaOH dư. Nhanh chóng chuyển nâu khi đứng trong không khí (oxy hóa bởi O₂ khí quyển).",
                precipitate: "Kết tủa trắng đục → nâu khi đứng; không tan trong NaOH dư",
                colorChange: "kết tủa trắng đục → nâu (oxy hóa không khí)",
            };
        },
    },
    {
        id: "qualitative/mn2-nh3",
        requires: ["MnSO4", "NH3_aq"],
        produce() {
            return {
                observation: "Kết tủa Mn(OH)₂ trắng đục/màu thịt hình thành. Không tan trong NH₃(aq) dư. Chuyển nâu khi đứng trong không khí. Tương tự test NaOH — cả hai cho kết tủa trắng đục không tan trong dư. Xác nhận Mn²⁺.",
                newColor: "#c8a878",
                precipitate: "Mn(OH)₂(s) – kết tủa trắng đục → nâu khi đứng; không tan trong NH₃ dư",
                hasPrecipitate: true,
                colorChange: "hồng nhạt → kết tủa trắng đục → nâu (oxy hóa không khí)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng đục/màu thịt hình thành. Không tan trong NH₃ dư. Chuyển nâu khi đứng trong không khí.",
                precipitate: "Kết tủa trắng đục → nâu khi đứng; không tan trong NH₃ dư",
                colorChange: "kết tủa trắng đục → nâu",
            };
        },
    },

    // ── Ba²⁺ + NaOH → Kết tủa Ba(OH)₂ ────────────────────────────────────
    {
        id: "qualitative/bacl2-naoh",
        requires: ["BaCl2", "NaOH"],
        produce() {
            return {
                observation: "Kết tủa bari hydroxit trắng Ba(OH)₂ hình thành. Hơi tan nhưng kết tủa ở nồng độ vừa phải. Không tan trong NaOH dư. Ba²⁺ + 2OH⁻ → Ba(OH)₂(s). Khi ấm: không amoni thoát ra (xác nhận không có NH₄⁺). Phân biệt Ba²⁺: NaOH cho kết tủa trắng; đối chiếu Cu²⁺ (kết tủa xanh nhạt), Fe³⁺ (kết tủa nâu gỉ), Al³⁺ (kết tủa trắng tan trong dư).",
                newColor: "#f0f0ee",
                precipitate: "Ba(OH)₂(s) – kết tủa trắng, hơi tan; không tan trong NaOH dư",
                hasPrecipitate: true,
                colorChange: "không màu → kết tủa trắng (Ba(OH)₂; không tan trong NaOH dư)",
            };
        },
        blind() {
            return {
                observation: "Kết tủa trắng hình thành. Không tan trong NaOH dư. Không amoni khi ấm. Hơi tan nên kết tủa có thể nhạt ở nồng độ thấp.",
                precipitate: "Kết tủa trắng; không tan trong NaOH dư",
                colorChange: "không màu → kết tủa trắng",
            };
        },
    },

    // ── Phản ứng NaHCO₃ ───────────────────────────────────────────────────────
    {
        id: "qualitative/nahco3-acid",
        matches: (chemicals) =>
            (chemicals.includes("NaHCO3") || chemicals.includes("NaHCO3_aq")) &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Sủi bọt mạnh — khí CO₂ thoát ra ngay lập tức. Chuyển nước vôi thành sữa. 2MHCO₃(aq) + H₂SO₄(aq) → M₂SO₄(aq) + 2H₂O(l) + 2CO₂(g). Dung dịch không màu còn lại. Chỉ thị bromophenol blue chuyển vàng ở điểm cuối (axit dư).",
                gas: "CO₂ – chuyển nước vôi thành sữa",
                colorChange: "sủi bọt (CO₂) khi thêm axit vào bicarbonat",
            };
        },
        blind() {
            return {
                observation: "Sủi bọt mạnh. Khí không màu thoát ra — chuyển nước vôi thành sữa.",
                gas: "Khí không màu, không mùi; chuyển nước vôi thành sữa",
                colorChange: "sủi bọt",
            };
        },
    },
    {
        id: "thermal/nahco3-heat",
        matches: (chemicals) =>
            chemicals.includes("NaHCO3") || chemicals.includes("NaHCO3_aq"),
        actionFilter: "heat",
        produce() {
            return {
                observation: "Khi đun mạnh: cặn Na₂CO₃ trắng còn lại. CO₂ thoát ra — chuyển nước vôi thành sữa. Hơi nước ngưng tụ ở phần lạnh hơn. 2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g). Mất khối lượng tính để tìm Mr của MHCO₃. Cặn (Na₂CO₃) test với HCl loãng → sủi bọt (CO₂) xác nhận carbonat. Đun đến khối lượng không đổi cho phân hủy hoàn toàn.",
                gas: "CO₂ – chuyển nước vôi thành sữa (+ ngưng tụ hơi nước)",
                colorChange: "chất rắn trắng → cặn Na₂CO₃ trắng + CO₂ + ngưng tụ nước",
            };
        },
        blind() {
            return {
                observation: "Chất rắn trắng phân hủy khi đun. Cặn trắng còn lại. CO₂ thoát ra — chuyển nước vôi thành sữa. Ngưng tụ nước. Cặn phản ứng với axit loãng với sủi bọt.",
                gas: "Khí không màu; chuyển nước vôi thành sữa",
                colorChange: "chất rắn trắng → cặn trắng (phân hủy nhiệt)",
            };
        },
    },

    // ── Phản ứng carbonat kẽm bazơ ─────────────────────────────────────────
    {
        id: "thermal/basic-zinc-carbonate-heat",
        requires: ["basic_zinc_carbonate"],
        actionFilter: "heat",
        produce(vessel) {
            const contents = vessel.contents || [];
            const mass = contents.find(c => c.chemical === "basic_zinc_carbonate")?.mass || 3.0;
            // ZnCO₃·2Zn(OH)₂·xH₂O → 3ZnO + CO₂ + (x+2)H₂O; Mr ≈ 360 for x=1
            const residueMass = (mass * 244.2 / 360).toFixed(2);
            return {
                observation: `Chất rắn trắng/màu kem đun mạnh. Cặn ZnO trắng (~${residueMass}g). Vàng khi nóng, trắng khi nguội. CO₂ thoát ra — chuyển nước vôi thành sữa. Hơi nước ngưng tụ. ZnCO₃·2Zn(OH)₂·xH₂O(s) → 3ZnO(s) + CO₂(g) + (x+2)H₂O(g). Sử dụng: n(ZnO) = cặn/81.4; n(hợp chất) = n(ZnO)/3; Mr = khối lượng/n(hợp chất). Tính x từ (Mr − 324.2)/18.`,
                gas: "CO₂ – chuyển nước vôi thành sữa (+ ngưng tụ hơi nước)",
                colorChange: "chất rắn trắng/màu kem → cặn ZnO trắng (vàng nóng, trắng lạnh) + CO₂ + ngưng tụ nước",
            };
        },
        blind() {
            return {
                observation: "Chất rắn trắng/màu kem đun mạnh. Cặn trắng còn lại (vàng khi nóng, trắng khi nguội). Khí không màu thoát ra — chuyển nước vôi thành sữa. Ngưng tụ nước ở phần lạnh hơn.",
                gas: "Khí không màu; chuyển nước vôi thành sữa",
                colorChange: "chất rắn trắng → cặn trắng (phân hủy nhiệt)",
            };
        },
    },
    {
        id: "qualitative/basic-zinc-carbonate-acid",
        matches: (chemicals) =>
            chemicals.includes("basic_zinc_carbonate") &&
            (chemicals.includes("HCl") || chemicals.includes("H2SO4")),
        produce() {
            return {
                observation: "Carbonat kẽm bazơ tan trong axit với sủi bọt. CO₂ thoát ra — chuyển nước vôi thành sữa. Dung dịch Zn²⁺ không màu hình thành. ZnCO₃·2Zn(OH)₂·xH₂O + 6HCl → 3ZnCl₂ + CO₂ + (x+5)H₂O. Test dung dịch với NaOH → kết tủa Zn(OH)₂ trắng tan trong NaOH dư (Zn²⁺ amphoteric).",
                gas: "CO₂ – chuyển nước vôi thành sữa",
                colorChange: "chất rắn trắng tan → dung dịch không màu + sủi bọt CO₂",
            };
        },
        blind() {
            return {
                observation: "Chất rắn tan trong axit với sủi bọt. Khí không màu thoát ra — chuyển nước vôi thành sữa. Dung dịch không màu hình thành.",
                gas: "Khí không màu; chuyển nước vôi thành sữa",
                colorChange: "chất rắn trắng tan → dung dịch không màu + sủi bọt",
            };
        },
    },

    // ── Dung dịch I₂ (I₂ trực tiếp) phản ứng ─────────────────────────────────────
    {
        id: "qualitative/i2-starch",
        requires: ["I2_solution", "starch"],
        produce() {
            return {
                observation: "Màu xanh đen sâu ngay lập tức — phức tinh bột-iod hình thành. Xác nhận I₂ có mặt trong dung dịch. Mất màu khi đun (phức phân hủy); trở lại xanh đen khi nguội.",
                newColor: "#0a0a2a",
                colorChange: "nâu (I₂) → xanh đen sâu (phức tinh bột-iod)",
            };
        },
        blind() {
            return {
                observation: "Màu xanh đen sâu hình thành ngay lập tức khi thêm tinh bột vào dung dịch nâu. Xác nhận I₂ có mặt.",
                colorChange: "nâu → xanh đen sâu (tinh bột-iod)",
            };
        },
    },
    {
        id: "qualitative/i2-sulfite",
        requires: ["I2_solution", "Na2SO3"],
        produce() {
            return {
                observation: "Dung dịch I₂ nâu mất màu khi Na₂SO₃ khử I₂. Na₂SO₃ + I₂ + H₂O → Na₂SO₄ + 2HI. Nếu Na₂SO₃ dư: dung dịch không màu (tất cả I₂ tiêu thụ). Nếu I₂ dư: vàng nâu từ I₂ còn lại — thêm tinh bột → xanh đen. Phản ứng này là cơ sở cho định lượng iodometric của nước kết tinh Na₂SO₃·xH₂O.",
                newColor: "#f5f5f5",
                colorChange: "nâu (I₂) → không màu (SO₃²⁻ khử I₂) [vàng nâu nếu I₂ dư]",
            };
        },
        blind() {
            return {
                observation: "Dung dịch nâu mất màu khi thêm thuốc thử. Xác nhận anion khử. Thêm tinh bột để kiểm tra I₂ còn lại.",
                colorChange: "nâu → không màu/nhạt (anion khử có mặt)",
            };
        },
    },

    // ── Fallbacks (cuối cùng — chỉ khớp khi không có quy tắc cụ thể kích hoạt) ────────────
    {
        id: "fallback/heat",
        actionFilter: "heat",
        matches: (_chemicals, vessel) => (vessel.contents || []).length > 0,
        produce() {
            return { observation: "Dung dịch/hỗn hợp ấm. Nhiệt độ tăng." };
        },
    },
    {
        id: "fallback/stir",
        actionFilter: "stir",
        matches: (_chemicals, vessel) => (vessel.contents || []).length > 0,
        produce() {
            return { observation: "Nội dung trộn kỹ. Không thay đổi nhìn thấy." };
        },
    },
    {
        id: "fallback/filter",
        actionFilter: "filter",
        produce() {
            return { observation: "Lọc hoàn tất. Cặn thu thập trên giấy lọc. Dung dịch lọc thu thập trong bình chứa." };
        },
    },
];
