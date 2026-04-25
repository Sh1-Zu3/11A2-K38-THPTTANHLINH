// Động cơ đánh giá – nhận biết bài thi, chấm điểm từng phần
// evaluateLog(actionLog, studentNotes, paper) → { total, maxMarks, grade, sections, feedback }

// ─── Helpers ────────────────────────────────────────────────────────────────

function has(log, keyword) {
    const kw = keyword.toLowerCase();
    return log.some(a => JSON.stringify(a).toLowerCase().includes(kw));
}

function hasChemical(log, chemId) {
    return log.some(a => a.chemical === chemId);
}

function countAction(log, action) {
    return log.filter(a => a.action === action).length;
}

function notesMatch(notes, ...patterns) {
    return patterns.some(p =>
        typeof p === "string"
            ? notes.toLowerCase().includes(p.toLowerCase())
            : p.test(notes)
    );
}

function crit(status, text, marks) {
    // status: "pass" | "partial" | "warn" | "fail"
    return { status, text, marks };
}

function gradeFromPct(pct) {
    if (pct >= 0.88) return "A*";
    if (pct >= 0.78) return "A";
    if (pct >= 0.68) return "B";
    if (pct >= 0.58) return "C";
    if (pct >= 0.48) return "D";
    return "U";
}

// ─── Q1 Scoring ─────────────────────────────────────────────────────────────

function scoreRateClock(log, notes, q) {
    const criteria = [];

    // Core reagents
    const hasThio = hasChemical(log, "Na2S2O3");
    const hasAcid = hasChemical(log, "HCl");
    criteria.push(crit(
        hasThio && hasAcid ? "pass" : "fail",
        hasThio && hasAcid
            ? "✅ Hòa trộn Na₂S₂O₃ với HCl – thực hiện phản ứng cốt lõi"
            : "❌ Không thêm cả Na₂S₂O₃ (FA 1) và HCl (FA 2)",
        hasThio && hasAcid ? 2 : 0
    ));

    // Clock usage
    const started = countAction(log, "start_clock");
    const stopped = countAction(log, "stop_clock");
    criteria.push(crit(
        started > 0 && stopped > 0 ? "pass" : started > 0 ? "partial" : "fail",
        started > 0 && stopped > 0
            ? `✅ Đồng hồ dừng được khởi động và dừng (${stopped} lần chạy được định thời${stopped > 1 ? "s" : ""})`
            : started > 0 ? "⚠️ Đồng hồ được khởi động nhưng không bao giờ dừng" : "❌ Không sử dụng đồng hồ dừng",
        started > 0 && stopped > 0 ? 2 : started > 0 ? 1 : 0
    ));

    // Multiple experiments
    const expts = stopped;
    criteria.push(crit(
        expts >= 5 ? "pass" : expts >= 3 ? "partial" : "fail",
        expts >= 5 ? `✅ ${expts} thí nghiệm được thực hiện (cần 5 để đạt điểm tối đa)`
                   : expts >= 3 ? `⚠️ Chỉ ${expts}/5 thí nghiệm được thực hiện`
                   : `❌ Thực hiện ít hơn 3 thí nghiệm (${expts} tìm thấy)`,
        expts >= 5 ? 3 : expts >= 3 ? 2 : expts >= 1 ? 1 : 0
    ));

    // Dilution with distilled water
    const usedWater = hasChemical(log, "distilled_water");
    criteria.push(crit(
        usedWater ? "pass" : "warn",
        usedWater
            ? "✅ Sử dụng nước cất để thay đổi nồng độ"
            : "⚠️ Không thêm nước cất (cần để duy trì thể tích tổng không đổi)",
        usedWater ? 2 : 0
    ));

    // Data table
    const hasTable = log.some(a => a.action === "add_table" || (a.details || "").includes("table"));
    criteria.push(crit(
        hasTable ? "pass" : "warn",
        hasTable ? "✅ Bảng kết quả được ghi trong tab Dữ liệu" : "⚠️ Không tìm thấy bảng kết quả trong tab Dữ liệu",
        hasTable ? 2 : 0
    ));

    // Rate calculation in notes
    const notesRate = notesMatch(notes, /1000\s*\/\s*t|relative rate|1\/t|rate\s*=/, "1000/", "rate");
    criteria.push(crit(
        notesRate ? "pass" : "warn",
        notesRate ? "✅ Tốc độ (1000/t) tính toán được hiển thị trong sổ trả lời"
                  : "⚠️ Không thấy tính toán tốc độ trong sổ trả lời",
        notesRate ? 2 : 0
    ));

    // Graph
    const hasGraph = log.some(a => a.action === "add_graph");
    criteria.push(crit(
        hasGraph ? "pass" : "warn",
        hasGraph ? "✅ Đồ thị được vẽ trong tab Dữ liệu" : "⚠️ Không vẽ đồ thị trong tab Dữ liệu",
        hasGraph ? 2 : 0
    ));

    // Precision: volumes to 2 d.p. in notes
    const burettePrecision = /\b\d{1,2}\.\d[05]\s*cm/.test(notes);
    criteria.push(crit(
        burettePrecision ? "pass" : "warn",
        burettePrecision
            ? "✅ Thể tích ghi đến độ chính xác 0.05 cm³ (vd: 25.00 cm³)"
            : "⚠️ Độ chính xác: thể tích nên ghi đến 0.05 cm³ (vd: 25.00 hoặc 12.50 cm³)",
        burettePrecision ? 2 : 0
    ));

    return criteria;
}

function scoreTitration(log, notes, q) {
    const criteria = [];

    // At least 3 additions (rough + ≥2 accurate)
    const addCount = log.filter(a => a.action === "add_chemical").length;
    criteria.push(crit(
        addCount >= 3 ? "pass" : addCount >= 1 ? "partial" : "fail",
        addCount >= 3 ? `✅ ${addCount} lần thêm hóa chất được ghi (thô + chuẩn độ chính xác)`
                     : addCount >= 1 ? `⚠️ Chỉ ${addCount} lần thêm – cần thô + ≥2 chuẩn độ chính xác`
                     : "❌ Không thêm hóa chất",
        addCount >= 3 ? 3 : addCount >= 1 ? 1 : 0
    ));

    // Indicator
    const usedIndicator = hasChemical(log, "starch") ||
        log.some(a => (a.details || "").toLowerCase().includes("indicator"));
    criteria.push(crit(
        usedIndicator ? "pass" : "warn",
        usedIndicator ? "✅ Sử dụng chỉ thị" : "⚠️ Không ghi chỉ thị – cần để phát hiện điểm cuối",
        usedIndicator ? 1 : 0
    ));

    // Burette readings / titre values in notes
    const notesHasTitre = notesMatch(notes, /\d+\.\d{2}/, "titre", "cm³", "cm3", "burette");
    criteria.push(crit(
        notesHasTitre ? "pass" : "warn",
        notesHasTitre ? "✅ Đọc burette / giá trị titre trong sổ trả lời"
                      : "⚠️ Không tìm thấy dữ liệu chuẩn độ trong sổ trả lời",
        notesHasTitre ? 2 : 0
    ));

    // Mean titre in notes
    const notesMean = notesMatch(notes, "mean", "average", /mean titre/i);
    criteria.push(crit(
        notesMean ? "pass" : "warn",
        notesMean ? "✅ Titre trung bình tính toán trong sổ trả lời" : "⚠️ Không hiển thị titre trung bình trong sổ trả lời",
        notesMean ? 2 : 0
    ));

    // Precision: burette readings to 0.05 cm³
    const burettePrecision = /\b\d{1,2}\.\d[05]\s*cm/.test(notes);
    criteria.push(crit(
        burettePrecision ? "pass" : "warn",
        burettePrecision
            ? "✅ Đọc burette đến độ chính xác 0.05 cm³ (vd: 23.45 hoặc 23.50 cm³)"
            : "⚠️ Độ chính xác: đọc burette phải kết thúc bằng 0 hoặc 5 (vd: 12.45, 12.50 cm³)",
        burettePrecision ? 1 : 0
    ));

    // Moles / concentration calculation
    const notesMol = notesMatch(notes, /mol|n\s*=|conc/i, "moles", "amount");
    criteria.push(crit(
        notesMol ? "pass" : "warn",
        notesMol ? "✅ Tính toán mol/nồng độ trong sổ trả lời"
                 : "⚠️ Không có tính toán mol trong sổ trả lời",
        notesMol ? 2 : 0
    ));

    // Chuyển / pipette được sử dụng
    const hasPipette = has(log, "pipette") || log.some(a => a.action === "transfer");
    criteria.push(crit(
        hasPipette ? "pass" : "warn",
        hasPipette ? "✅ Ghi hoạt động chuyển / pipette"
                   : "⚠️ Không ghi pipette/chuyển sang bình nón",
        hasPipette ? 1 : 0
    ));

    return criteria;
}

function scoreCrystallisation(log, notes, q) {
    const criteria = [];

    const heatCount = countAction(log, "heat");
    criteria.push(crit(
        heatCount >= 2 ? "pass" : heatCount === 1 ? "partial" : "fail",
        heatCount >= 2 ? `✅ Đun đến khối lượng không đổi (${heatCount} lần đun được ghi)`
                       : heatCount === 1 ? "⚠️ Đun một lần – đun lại để xác nhận khối lượng không đổi"
                       : "❌ Không đun mẫu",
        heatCount >= 2 ? 3 : heatCount === 1 ? 1 : 0
    ));

    const weighCount = countAction(log, "weigh");
    criteria.push(crit(
        weighCount >= 3 ? "pass" : weighCount >= 2 ? "partial" : "fail",
        weighCount >= 3 ? `✅ Cân trước, trong và sau khi đun (${weighCount} lần cân)`
                       : weighCount >= 2 ? `⚠️ ${weighCount} lần cân được ghi (cần chén + mẫu + cặn)`
                       : "❌ Không đo khối lượng",
        weighCount >= 3 ? 3 : weighCount >= 2 ? 2 : weighCount >= 1 ? 1 : 0
    ));

    const notesMoles = notesMatch(notes, /mol|mole|18|water of/i, "h2o", "H₂O");
    criteria.push(crit(
        notesMoles ? "pass" : "warn",
        notesMoles ? "✅ Tính toán mol nước / Mr trong sổ trả lời"
                   : "⚠️ Không có tính toán nước kết tinh trong sổ trả lời",
        notesMoles ? 2 : 0
    ));

    const notesMr = notesMatch(notes, /Mr|formula|ratio|mole ratio/i);
    criteria.push(crit(
        notesMr ? "pass" : "warn",
        notesMr ? "✅ Mr / công thức được tính trong sổ trả lời" : "⚠️ Không xác định công thức/Mr trong sổ trả lời",
        notesMr ? 1 : 0
    ));

    // Precision: balance readings to 0.01 g
    const massPrecision = /\d+\.\d{2}\s*g/.test(notes);
    criteria.push(crit(
        massPrecision ? "pass" : "warn",
        massPrecision
            ? "✅ Đọc cân ghi đến 0.01 g (2 chữ số thập phân) trong sổ trả lời"
            : "⚠️ Độ chính xác: tất cả đọc cân phải đến 0.01 g (vd: 5.23 g, không phải 5.2 g)",
        massPrecision ? 1 : 0
    ));

    return criteria;
}

function scoreGenericQuantitative(log, notes, q) {
    const criteria = [];

    const addCount = log.filter(a => a.action === "add_chemical").length;
    criteria.push(crit(
        addCount >= 2 ? "pass" : addCount === 1 ? "partial" : "fail",
        addCount >= 2 ? `✅ ${addCount} lần thêm hóa chất – thí nghiệm được thực hiện`
                     : addCount === 1 ? "⚠️ Chỉ thêm một hóa chất" : "❌ Không thêm hóa chất",
        addCount >= 2 ? 3 : addCount === 1 ? 1 : 0
    ));

    const hasWeigh = countAction(log, "weigh") > 0;
    const hasTemp = countAction(log, "measure_temp") > 0;
    const hasTable = log.some(a => a.action === "add_table");
    criteria.push(crit(
        hasWeigh || hasTemp || hasTable ? "pass" : "warn",
        hasWeigh || hasTemp || hasTable
            ? `✅ Dữ liệu định lượng được ghi (${[hasWeigh && "khối lượng", hasTemp && "nhiệt độ", hasTable && "bảng"].filter(Boolean).join(", ")})`
            : "⚠️ Không ghi phép đo định lượng",
        hasWeigh || hasTemp || hasTable ? 2 : 0
    ));

    const notesMath = notesMatch(notes, /\d+\.\d+/, /mol|kj|dm³|cm³/i, "calculation");
    criteria.push(crit(
        notesMath ? "pass" : "warn",
        notesMath ? "✅ Hiển thị tính toán số trong sổ trả lời" : "⚠️ Không có tính toán trong sổ trả lời",
        notesMath ? 2 : 0
    ));

    return criteria;
}

function scoreQ1(log, notes, q) {
    const title = q.title.toLowerCase();
    const ctx = (q.context || "").toLowerCase();
    let criteria;

    if (title.includes("rate") || title.includes("clock") || title.includes("thiosulfate")) {
        criteria = scoreRateClock(log, notes, q);
    } else if (title.includes("titration") || ctx.includes("burette") || ctx.includes("titre")) {
        criteria = scoreTitration(log, notes, q);
    } else if (title.includes("crystallis") || title.includes("alum") || title.includes("water of")) {
        criteria = scoreCrystallisation(log, notes, q);
    } else {
        criteria = scoreGenericQuantitative(log, notes, q);
    }

    return criteria;
}

// ─── Q2 Energetics Scoring ───────────────────────────────────────────────────

function scoreQ2(log, notes, q) {
    const criteria = [];

    // Mass measurement
    const weighCount = countAction(log, "weigh");
    criteria.push(crit(
        weighCount >= 1 ? "pass" : "fail",
        weighCount >= 1 ? `✅ Khối lượng được ghi (${weighCount} lần cân${weighCount > 1 ? "s" : ""})`
                        : "❌ Không đo khối lượng – cần để tính mol",
        weighCount >= 1 ? 2 : 0
    ));

    // Temperature measurement
    const tempCount = countAction(log, "measure_temp");
    criteria.push(crit(
        tempCount >= 2 ? "pass" : tempCount === 1 ? "partial" : "fail",
        tempCount >= 2 ? "✅ Nhiệt độ đo trước và sau phản ứng"
                       : tempCount === 1 ? "⚠️ Nhiệt độ đo chỉ một lần (cần ban đầu và tối đa)"
                       : "❌ Không đo nhiệt độ",
        tempCount >= 2 ? 2 : tempCount === 1 ? 1 : 0
    ));

    // Stirring
    const stirred = countAction(log, "stir") > 0;
    criteria.push(crit(
        stirred ? "pass" : "warn",
        stirred ? "✅ Hỗn hợp được khuấy" : "⚠️ Hỗn hợp không khuấy – có thể cho phân bố nhiệt độ không đều",
        stirred ? 1 : 0
    ));

    // Reagents mixed
    const mixed = log.filter(a => a.action === "add_chemical").length >= 2;
    criteria.push(crit(
        mixed ? "pass" : "fail",
        mixed ? "✅ Dung môi kết hợp cho thí nghiệm enthalpy" : "❌ Thêm dung môi không đủ",
        mixed ? 1 : 0
    ));

    // q = mcΔT in notes
    const notesQ = notesMatch(notes, /q\s*=\s*mc|mc.t|4\.18|4\.2|mass.*4/i, "mcΔT", "heat energy", "joule");
    criteria.push(crit(
        notesQ ? "pass" : "warn",
        notesQ ? "✅ Năng lượng nhiệt (q = mcΔT) tính toán trong sổ trả lời"
               : "⚠️ Không có tính toán q = mcΔT trong sổ trả lời",
        notesQ ? 2 : 0
    ));

    // ΔH in notes
    const notesDH = notesMatch(notes, /ΔH|delta H|kj.?mol|enthalpy/i, "kJ", "ΔH");
    criteria.push(crit(
        notesDH ? "pass" : "warn",
        notesDH ? "✅ ΔH / giá trị enthalpy tính toán trong sổ trả lời"
                : "⚠️ Không có tính toán ΔH trong sổ trả lời",
        notesDH ? 2 : 0
    ));

    // Precision: temperature to 0.5 °C and mass to 0.01 g
    const tempPrecision  = /\d+\.[05]\s*°?C/.test(notes);
    const massPrecision  = /\d+\.\d{2}\s*g/.test(notes);
    criteria.push(crit(
        tempPrecision && massPrecision ? "pass" : tempPrecision || massPrecision ? "partial" : "warn",
        tempPrecision && massPrecision
            ? "✅ Nhiệt độ đến 0.5 °C và khối lượng đến 0.01 g trong sổ trả lời"
            : !tempPrecision && !massPrecision
            ? "⚠️ Độ chính xác: ghi nhiệt độ đến 0.5 °C (vd: 23.5 °C) và khối lượng đến 0.01 g (vd: 1.23 g)"
            : tempPrecision
            ? "⚠️ Độ chính xác nhiệt độ tốt — cũng ghi khối lượng đến 0.01 g"
            : "⚠️ Độ chính xác khối lượng tốt — cũng ghi nhiệt độ đến 0.5 °C",
        tempPrecision && massPrecision ? 2 : tempPrecision || massPrecision ? 1 : 0
    ));

    return criteria;
}

// ─── Q3 Qualitative Scoring ──────────────────────────────────────────────────

function scoreQ3(log, notes, q) {
    const criteria = [];

    // NaOH test
    const usedNaOH = hasChemical(log, "NaOH");
    criteria.push(crit(
        usedNaOH ? "pass" : "warn",
        usedNaOH ? "✅ Test NaOH được thực hiện (xác định cation qua màu kết tủa)"
                 : "⚠️ Không sử dụng NaOH – dung môi chính để xác định cation",
        usedNaOH ? 1 : 0
    ));

    // BaCl₂ test
    const usedBaCl2 = hasChemical(log, "BaCl2");
    criteria.push(crit(
        usedBaCl2 ? "pass" : "warn",
        usedBaCl2 ? "✅ Test BaCl₂ được thực hiện (xác định SO₄²⁻ / SO₃²⁻)"
                  : "⚠️ Không sử dụng BaCl₂ – cần để xác định sulfat/sulfit",
        usedBaCl2 ? 1 : 0
    ));

    // AgNO₃ test
    const usedAgNO3 = hasChemical(log, "AgNO3");
    criteria.push(crit(
        usedAgNO3 ? "pass" : "warn",
        usedAgNO3 ? "✅ Test AgNO₃ được thực hiện (xác định ion halide)"
                  : "⚠️ Không sử dụng AgNO₃ – cần để xác định halide",
        usedAgNO3 ? 1 : 0
    ));

    // KMnO₄ test
    const usedKMnO4 = hasChemical(log, "KMnO4_acid");
    criteria.push(crit(
        usedKMnO4 ? "pass" : "warn",
        usedKMnO4 ? "✅ Sử dụng KMnO₄ axit hóa (xác định chất khử)"
                  : "⚠️ Không sử dụng KMnO₄ axit hóa – xác định anion khử",
        usedKMnO4 ? 1 : 0
    ));

    // Diversity of tests (≥3 different reagents used overall)
    const reagentsUsed = new Set(
        log.filter(a => a.action === "add_chemical").map(a => a.chemical)
    ).size;
    criteria.push(crit(
        reagentsUsed >= 4 ? "pass" : reagentsUsed >= 2 ? "partial" : "fail",
        reagentsUsed >= 4 ? `✅ ${reagentsUsed} dung môi khác nhau được sử dụng – kiểm tra hệ thống toàn diện`
                          : reagentsUsed >= 2 ? `⚠️ Chỉ ${reagentsUsed} dung môi được sử dụng – cần thêm test`
                          : "❌ Thực hiện rất ít test",
        reagentsUsed >= 4 ? 3 : reagentsUsed >= 2 ? 2 : reagentsUsed >= 1 ? 1 : 0
    ));

    // Gas tests
    const gasTest = log.some(a =>
        a.action === "test_gas_splint" || a.action === "test_gas_glowing" || a.action === "test_litmus"
    );
    criteria.push(crit(
        gasTest ? "pass" : "warn",
        gasTest ? "✅ Test khí được thực hiện (que gỗ / litmus)"
                : "⚠️ Không thực hiện test khí – hữu ích để xác định H₂ / O₂ / NH₃",
        gasTest ? 1 : 0
    ));

    // Quan sát được ghi trong log
    const hasObs = log.some(a => a.observation && a.observation.length > 10);
    criteria.push(crit(
        hasObs ? "pass" : "fail",
        hasObs ? "✅ Quan sát được ghi cho các test"
               : "❌ Không ghi quan sát test",
        hasObs ? 2 : 0
    ));

    // Ion identifications in notes
    const notesIons = notesMatch(notes,
        /Fe[23]\+|Cu²\+|NH₄|NH4|SO₄|SO4|S₂O₃|S2O3|SO₃|SO3|Cl⁻|Br⁻|I⁻/i,
        "identified", "ion", "cation", "anion"
    );
    criteria.push(crit(
        notesIons ? "pass" : "warn",
        notesIons ? "✅ Ion được xác định trong sổ trả lời"
                  : "⚠️ Không xác định ion trong sổ trả lời",
        notesIons ? 2 : 0
    ));

    // Ionic equations in notes
    const notesEqn = notesMatch(notes, /→|->|\(aq\)|\(s\)|\(g\)/, "ionic equation", "equation");
    criteria.push(crit(
        notesEqn ? "pass" : "warn",
        notesEqn ? "✅ Phương trình ion được viết trong sổ trả lời"
                 : "⚠️ Không có phương trình ion trong sổ trả lời",
        notesEqn ? 1 : 0
    ));

    return criteria;
}

// ─── Main export ─────────────────────────────────────────────────────────────

export function evaluateLog(actionLog, studentNotes = "", paper = null) {
    const notes = studentNotes || "";

    // Fallback paper structure if none provided
    const activePaper = paper || {
        marks: 40,
        questions: [
            { id: "Q1", type: "quantitative", title: "Question 1", marks: 17, context: "" },
            { id: "Q2", type: "energetics",   title: "Question 2", marks: 10, context: "" },
            { id: "Q3", type: "qualitative",  title: "Question 3", marks: 13, context: "" },
        ],
    };

    const sections = activePaper.questions.map(q => {
        let criteria;
        if (q.type === "energetics") {
            criteria = scoreQ2(actionLog, notes, q);
        } else if (q.type === "qualitative") {
            criteria = scoreQ3(actionLog, notes, q);
        } else {
            criteria = scoreQ1(actionLog, notes, q);
        }

        const raw = criteria.reduce((s, c) => s + c.marks, 0);
        const score = Math.min(raw, q.marks);
        return { label: q.title, score, max: q.marks, criteria };
    });

    const total = sections.reduce((s, sec) => s + sec.score, 0);
    const maxMarks = activePaper.marks;

    // Flat feedback list for backward compat
    const feedback = sections.flatMap(sec =>
        sec.criteria.map(c => c.text)
    );

    return {
        total,
        maxMarks,
        grade: gradeFromPct(total / maxMarks),
        sections,
        feedback,
        // Legacy fields
        Q1: sections[0]?.score ?? 0,
        Q2: sections[1]?.score ?? 0,
        Q3: sections[2]?.score ?? 0,
    };
}
