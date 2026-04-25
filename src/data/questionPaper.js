// Mỗi bài thi theo cấu trúc Cambridge 9701/33: Q1 định lượng, Q2 nhiệt động học, Q3 định tính

export const QUESTION_PAPERS = [

// ─── Bài thi 1 ── Tháng 2 / Tháng 3 2024 (thực) ─────────────────────────────────
{
    id: "p1",
    title: "9701/33 Tháng 2/Tháng 3 2024",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "Na2S2O3",
        "FA 2": "HCl",
        "FA 3": "CuSO4",
        "FA 4": "Mg_powder",
        "FA 5": "Na2S2O3",
        "FA 6": "H2SO4",
        "FA 7": "Na2SO3",
        "FA 8": "Cu2O",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Tốc độ Phản ứng (Đồng hồ Thiosulfate)",
            marks: 17,
            context: `Phương trình ion cho phản ứng giữa natri thiosulfate và axit hydrochloric là:
S₂O₃²⁻(aq) + 2H⁺(aq) → S(s) + SO₂(aq) + H₂O(l)

Chất rắn lưu huỳnh tạo thành làm cho hỗn hợp phản ứng trở nên đục và mờ đục.
Bạn sẽ thực hiện thí nghiệm để nghiên cứu mối quan hệ giữa nồng độ natri thiosulfate và tốc độ phản ứng.

FA 1 = 0.10 mol dm⁻³ natri thiosulfate, Na₂S₂O₃
FA 2 = 2.00 mol dm⁻³ axit hydrochloric, HCl
Nước cất`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & Bảng Kết quả", marks: 8,
                  instruction: "Chuẩn bị bảng kết quả với các cột cho: thể tích FA 1, thể tích nước cất, thời gian phản ứng, và tốc độ tương đối (= 1000/thời gian). Thực hiện Thí nghiệm 1–5. Thí nghiệm 1: 25.00 cm³ FA 1 + 10.0 cm³ FA 2. Thí nghiệm 2: 12.50 cm³ FA 1 + 12.50 cm³ nước + 10.0 cm³ FA 2. Thí nghiệm 3–5: thay đổi thể tích FA 1 (không ít hơn 12.50 cm³), thêm nước để FA 1 + nước = 25.00 cm³.",
                  hint: "Điền burette với FA 1; sử dụng xi lanh 25 cm³ cho FA 2. Lau khô bình thủy tinh giữa các thí nghiệm." },
                { id: "Q1b", label: "(b) Đồ thị", marks: 4,
                  instruction: "Vẽ đồ thị tốc độ tương đối (trục y) theo thể tích FA 1 (trục x). Không bao gồm gốc tọa độ. Xác định điểm bất thường. Vẽ đường phù hợp nhất." },
                { id: "Q1c", label: "(c) Dự đoán", marks: 2,
                  instruction: "Sử dụng đồ thị để dự đoán thời gian phản ứng nếu sử dụng 23.50 cm³ FA 1 với nước cất. Hiển thị rõ ràng trên lưới cách bạn xác định tốc độ tương đối.",
                  calculationGuide: "thời gian phản ứng = 1000 / (tốc độ tương đối đọc từ đồ thị)" },
                { id: "Q1d", label: "(d) Tác động của không lau khô bình thủy tinh", marks: 1,
                  instruction: "Nêu tác động lên thời gian phản ứng của không lau khô bình thủy tinh trước mỗi Thí nghiệm 2–5. Giải thích câu trả lời.",
                  answerKey: "Thời gian sẽ dài hơn. Nước thừa pha loãng nồng độ natri thiosulfate (FA 1), giảm tốc độ phản ứng." },
                { id: "Q1e", label: "(e)(i) Bình thủy tinh lớn hơn", marks: 1,
                  instruction: "Một học sinh lặp lại Thí nghiệm 1 sử dụng bình thủy tinh 250 cm³ thay vì 100 cm³. Nêu liệu câu phát biểu này đúng và giải thích: 'Học sinh ghi nhận thời gian dài hơn vì bình thủy tinh 250 cm³ được sử dụng.'",
                  answerKey: "Đúng. Độ sâu dung dịch ít hơn trong bình thủy tinh rộng hơn, vì vậy nhiều lưu huỳnh hơn phải tích tụ trước khi dấu chéo bị che khuất." },
                { id: "Q1f", label: "(e)(ii) Tốc độ sản xuất lưu huỳnh", marks: 1,
                  instruction: "Nêu liệu điều này đúng và giải thích: 'Thời gian dài hơn được ghi nhận vì tốc độ sản xuất lưu huỳnh chậm hơn.'",
                  answerKey: "Không đúng. Nồng độ (và do đó tốc độ sản xuất lưu huỳnh) không thay đổi. Nhiều lưu huỳnh hơn được yêu cầu để che dấu chèn trong bình thủy tinh rộng hơn." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Câu hỏi 2 – Thay đổi Enthalpy (CuSO₄ + Mg)",
            marks: 10,
            context: `Xác định thay đổi enthalpy ΔH cho:
CuSO₄(aq) + Mg(s) → Cu(s) + MgSO₄(aq)

FA 3 = 1.0 mol dm⁻³ đồng(II) sulfate, CuSO₄
FA 4 = bột magie, Mg`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Sử dụng xi lanh 50 cm³ để chuyển 50.0 cm³ FA 3 vào ly polystyrene được hỗ trợ trong bình thủy tinh 250 cm³. Cân bình chứa FA 4. Ghi nhiệt độ ban đầu của FA 3. Thêm FA 4, khuấy liên tục. Ghi nhiệt độ tối đa. Cân lại bình. Tính khối lượng FA 4 sử dụng và thay đổi nhiệt độ." },
                { id: "Q2b", label: "(b)(i) Năng lượng nhiệt", marks: 1,
                  instruction: "Tính năng lượng nhiệt sản xuất trong phản ứng.",
                  calculationGuide: "q = 50 × 4.18 × ΔT (J)" },
                { id: "Q2c", label: "(b)(ii) Chất phản ứng giới hạn", marks: 1,
                  instruction: "Xác định chất phản ứng nào (FA 3 hoặc FA 4) dư. Hiển thị tính toán.",
                  answerKey: "Lượng FA 3 (CuSO₄) = 0.050 × 1.0 = 0.050 mol. Lượng FA 4 (Mg) = khối lượng/24.3. FA 3 thường dư." },
                { id: "Q2d", label: "(b)(iii) ΔH", marks: 2,
                  instruction: "Tính ΔH trong kJ mol⁻¹. Dấu phải âm (phóng nhiệt).",
                  calculationGuide: "ΔH = −q / (1000 × n(giới hạn)) kJ mol⁻¹" },
                { id: "Q2e", label: "(c) Cải thiện", marks: 3,
                  instruction: "Phản ứng chậm gây mất nhiệt, làm thay đổi nhiệt độ không chính xác. Mô tả cách thay đổi phương pháp và xử lý kết quả để cải thiện độ chính xác. Không thay đổi lượng.",
                  answerKey: "Ghi nhiệt độ ở khoảng thời gian đều đặn trước và sau khi thêm FA 4. Vẽ đồ thị nhiệt độ theo thời gian. Nội suy cả hai đường phù hợp nhất đến thời điểm thêm để tìm ΔT thực." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Anion Lưu huỳnh)",
            marks: 13,
            context: `FA 5, FA 6 và FA 7 mỗi cái chứa anion với lưu huỳnh. Không anion nào hiện diện trong nhiều hơn một hợp chất.

FA 8 là chất rắn.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 5, FA 6, FA 7", marks: 5,
                  instruction: "Sử dụng 1 cm chiều sâu của mỗi dung dịch. Thử nghiệm 1: thêm vài giọt KMnO₄ axit hóa, để 2 phút. Thử nghiệm 2: thêm mảnh dải Mg. Thử nghiệm 3: thêm barium chloride hoặc barium nitrate nước. Ghi TẤT CẢ quan sát trong bảng." },
                { id: "Q3b", label: "(b)(i) Xác định anion", marks: 2,
                  instruction: "Sử dụng quan sát để xác định công thức anion cho FA 5, FA 6, và FA 7.",
                  answerKey: "FA 5: S₂O₃²⁻ | FA 6: SO₄²⁻ | FA 7: SO₃²⁻" },
                { id: "Q3c", label: "(b)(ii) Cation trong FA 6", marks: 2,
                  instruction: "Đề xuất danh tính cation trong FA 6 và thực hiện thử nghiệm thêm để xác nhận. Ghi thử nghiệm và quan sát. Nêu danh tính cation.",
                  answerKey: "Cation là H⁺. Thử nghiệm: thêm Na₂CO₃ → sủi bọt (CO₂ làm nước vôi đục). Hoặc thêm chỉ thị litmus → chuyển đỏ." },
                { id: "Q3d", label: "(c) Phương trình ion", marks: 1,
                  instruction: "Viết phương trình ion với ký hiệu trạng thái cho một phản ứng từ Thử nghiệm 2 hoặc Thử nghiệm 3.",
                  answerKey: "Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g)  HOẶC  Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)  HOẶC  Ba²⁺(aq) + SO₃²⁻(aq) → BaSO₃(s)" },
                { id: "Q3e", label: "(d)(i) FA 8 trong FA 6", marks: 1,
                  instruction: "Hâm nóng nhẹ FA 6. Thêm FA 8. Lọc. Mô tả cặn và dung dịch lọc.",
                  answerKey: "Cặn: rắn nâu đỏ/nâu (Cu). Dung dịch lọc: dung dịch xanh nhạt (ion Cu²⁺ được tạo)." },
                { id: "Q3f", label: "(d)(ii) Dung dịch lọc + KI", marks: 1,
                  instruction: "Thêm thể tích bằng nhau dung dịch KI vào dung dịch lọc. Ghi quan sát.",
                  answerKey: "Dung dịch nâu/vàng nâu hoặc kết tủa (iodine được giải phóng: 2Cu²⁺ + 4I⁻ → 2CuI + I₂)." },
                { id: "Q3g", label: "(d)(iii) + NaOH", marks: 1,
                  instruction: "Thêm dung dịch NaOH vào dung dịch lọc từ (d)(ii). Ghi quan sát.",
                  answerKey: "Kết tủa xanh nhạt (Cu(OH)₂) hình thành, không tan trong NaOH dư." },
            ],
        },
    ],
},

// ─── Bài thi 2 ── Tháng 2 / Tháng 3 2025 (thực) ─────────────────────────────────
{
    id: "p2",
    title: "9701/33 Tháng 2/Tháng 3 2025",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "potassium_alum_hydrated",
        "FA 2": "Na2S2O3_titrant",
        "FA 3": "KMnO4_acid",
        "FA 4": "KI",
        "FA 5": "H2SO4",
        "FA 6": "starch",
        "FA 7": "fe3_aq",
    },
    unknownFAs: ["FA 7"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Nước Kết tinh (Potassium Alum)",
            marks: 11,
            context: `Potassium alum là muối hydrated chứa ion Al³⁺, K⁺ và SO₄²⁻.
1 mol potassium alum hydrated chứa 12 mol nước kết tinh.
Bạn sẽ xác định công thức của potassium alum bằng cách nung cho đến khi khan.

FA 1 = potassium alum hydrated`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & Kết quả", marks: 5,
                  instruction: "Cân chén nung + nắp. Thêm tất cả FA 1. Cân chén nung + nắp + FA 1. Nung nhẹ 2 phút (nắp trên), sau đó mạnh 5 phút (nắp mở). Làm mát ít nhất 5 phút. Cân lại. Nung mạnh thêm 2 phút. Làm mát 5 phút. Cân lại. Ghi tất cả khối lượng trong bảng với tiêu đề: (I) chén nung+nắp, (II) chén nung+nắp+FA 1, (III) sau lần nung đầu, (IV) sau lần nung thứ hai, (V) khối lượng FA 1, khối lượng cặn.",
                  hint: "Khối lượng không đổi xác nhận khan hoàn toàn. Cần 2 chu kỳ nung." },
                { id: "Q1b", label: "(b)(i) Lượng H₂O", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, nước kết tinh bị mất trong quá trình phân hủy nhiệt FA 1.",
                  calculationGuide: "n(H₂O) = (khối lượng FA 1 − khối lượng cặn) / 18.0" },
                { id: "Q1c", label: "(b)(ii) Lượng alum", marks: 1,
                  instruction: "Sử dụng thông tin và câu trả lời (b)(i) để xác định lượng, tính bằng mol, potassium alum được sử dụng.",
                  calculationGuide: "n(alum) = n(H₂O) / 12" },
                { id: "Q1d", label: "(b)(iii) Mr của anhydrous alum", marks: 1,
                  instruction: "Tính khối lượng phân tử tương đối, Mr, của potassium alum khan.",
                  calculationGuide: "Mr = khối lượng cặn / n(alum)" },
                { id: "Q1e", label: "(b)(iv) Công thức", marks: 1,
                  instruction: "Anhydrous potassium alum chứa Al³⁺, K⁺ và SO₄²⁻; 1 mol cũng chứa 1 mol Al³⁺. Sử dụng Mr để đề xuất công thức. Hiển thị tính toán.",
                  answerKey: "AlK(SO₄)₂  [Mr ≈ 258; từ 27+39+2×96 = 258]" },
                { id: "Q1f", label: "(c)(i) Phần trăm lỗi", marks: 1,
                  instruction: "Độ không chắc chắn của một lần đọc cân là 0.01 g. Tính phần trăm lỗi tối đa trong phép đo khối lượng cặn.",
                  calculationGuide: "% lỗi = (2 × 0.01) / khối lượng cặn × 100" },
                { id: "Q1g", label: "(c)(ii) Lý lẽ phân hủy", marks: 1,
                  instruction: "Một học sinh nhận được Mr cao hơn mong đợi và đề xuất một số anhydrous alum phân hủy thành Al₂O₃ và K₂O trong quá trình nung mạnh. Giải thích tại sao đề xuất này không đúng.",
                  answerKey: "Nếu alum phân hủy, mất khối lượng sẽ lớn hơn (cả nước và oxit mất), vì vậy mol cặn tính toán sẽ thấp hơn, cho Mr cao hơn – nhất quán với quan sát. Nhưng lý lẽ sai vì Al₂O₃ và K₂O sẽ vẫn còn trong chén nung, không giảm khối lượng cặn. Do đó mất khối lượng lớn hơn, n(nước) tăng, n(alum) tăng, và Mr giảm – mâu thuẫn với quan sát." },
            ],
        },
        {
            id: "Q2", type: "quantitative",
            title: "Câu hỏi 2 – Phép chuẩn độ Iodometric (Chất Oxy hóa)",
            marks: 16,
            context: `Nhiều chất oxy hóa có thể oxy hóa kali iodide axit hóa thành iodine.
I₂(aq) + 2Na₂S₂O₃(aq) → 2NaI(aq) + Na₂S₄O₆(aq)

FA 2 = natri thiosulfate (22.00 g Na₂S₂O₃·5H₂O mỗi dm³, Mr = 248.2)
FA 3 = 0.0175 mol dm⁻³ chất oxy hóa
FA 4 = 0.50 mol dm⁻³ kali iodide, KI
FA 5 = 1.00 mol dm⁻³ axit sulfuric, H₂SO₄
FA 6 = dung dịch tinh bột`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp chuẩn độ & kết quả", marks: 7,
                  instruction: "Điền burette với FA 2. Pipet 25.0 cm³ FA 3 vào bình nón. Thêm 10 cm³ FA 4 (dư, sử dụng xi lanh 10 cm³) và 20 cm³ FA 5 (dư, sử dụng xi lanh 25 cm³). Chuẩn độ với FA 2 cho đến vàng, sau đó thêm ~10 giọt FA 6. Tiếp tục đến điểm cuối (xanh đen → không màu). Ghi tất cả lần đọc burette và titre. Thực hiện nhiều chuẩn độ chính xác nhất có thể.",
                  hint: "Titre thô đầu tiên, sau đó 2–3 titre chính xác trong ±0.10 cm³." },
                { id: "Q2b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Từ kết quả chuẩn độ chính xác, tính giá trị trung bình phù hợp. Hiển thị cách tính trung bình.",
                  calculationGuide: "Trung bình = trung bình của titre nhất quán (trong ±0.10 cm³), làm tròn đến 0.01 cm³" },
                { id: "Q2c", label: "(c)(i) Số chữ số có nghĩa", marks: 1,
                  instruction: "Nêu số chữ số có nghĩa bạn sẽ sử dụng cho (c)(ii)–(c)(iv) và biện minh lựa chọn." },
                { id: "Q2d", label: "(c)(ii) n(Na₂S₂O₃)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, natri thiosulfate trong thể tích FA 2 được sử dụng.",
                  calculationGuide: "n(Na₂S₂O₃) = (22.00/248.2) × (titre/1000)" },
                { id: "Q2e", label: "(c)(iii) n(I₂)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, iodine phản ứng với lượng natri thiosulfate trong (c)(ii).",
                  calculationGuide: "n(I₂) = ½ × n(Na₂S₂O₃)" },
                { id: "Q2f", label: "(c)(iv) n(FA 3)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, FA 3 được sử dụng để sản xuất iodine trong (c)(iii).",
                  calculationGuide: "n(FA 3) = 0.0175 × 25.0/1000 = 4.375 × 10⁻⁴ mol" },
                { id: "Q2g", label: "(c)(v) I₂ mỗi mol FA 3", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, iodine sản xuất mỗi mol FA 3 phản ứng. Cho câu trả lời đến 1 chữ số thập phân.",
                  calculationGuide: "mol I₂ mỗi mol FA 3 = n(I₂) / n(FA 3)" },
                { id: "Q2h", label: "(c)(vi) Thay đổi trạng thái oxy hóa", marks: 2,
                  instruction: "Chất oxy hóa trong FA 3 là hợp chất của kim loại chuyển tiếp M. Phản ứng oxy hóa khử sản xuất ion M²⁺. Sử dụng (c)(v) để tính thay đổi trạng thái oxy hóa của M. Hiển thị tính toán.",
                  answerKey: "Mỗi mol I₂ sản xuất yêu cầu 2e⁻. Thay đổi OS = (c)(v) × 2 electron mỗi I₂. M thay đổi từ (2 + thay đổi) đến +2." },
                { id: "Q2i", label: "(d) Độ chính xác đo FA 5", marks: 1,
                  instruction: "Một học sinh đề xuất thí nghiệm sẽ chính xác hơn nếu FA 5 (axit sulfuric) được đo bằng pipet. Nêu liệu học sinh đúng và giải thích.",
                  answerKey: "Học sinh sai. FA 5 được sử dụng dư, vì vậy thể tích chính xác không ảnh hưởng kết quả. Sử dụng pipet không mang lại lợi ích." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Kim loại Chuyển tiếp & Ion)",
            marks: 13,
            context: `FA 3 = KMnO₄ axit hóa (dung dịch tím)
FA 7 là dung dịch nước không biết.

Sử dụng 1 cm chiều sâu cho mỗi thử nghiệm. Sử dụng ống đun sôi cho Thử nghiệm 1 trong phần (b); ống nghiệm ở nơi khác.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 3", marks: 4,
                  instruction: "Sử dụng 1 cm chiều sâu FA 3. Thử nghiệm 1: thêm thể tích bằng NaOH, sau đó thể tích bằng Na₂SO₃, lắc, sau đó thêm H₂SO₄. Thử nghiệm 2: thêm thể tích bằng H₂SO₄ sau đó spatula mảnh kẽm; để đứng. Thử nghiệm 3: thêm thể tích bằng H₂O₂. Cho Thử nghiệm 3, cho công thức khí hình thành.",
                  answerKey: "Thử nghiệm 1: NaOH – không thay đổi (tím). Na₂SO₃ – chuyển xanh sau đó kết tủa nâu. H₂SO₄ – chuyển không màu. Thử nghiệm 2: tím chuyển không màu; sủi bọt. Thử nghiệm 3: sủi bọt; rắn nâu; khí thắp sáng que mồi (O₂)." },
                { id: "Q3b", label: "(b)(i) Thử nghiệm trên FA 7", marks: 6,
                  instruction: "Thử nghiệm 1 (ống đun sôi): thêm 0.5 cm NaOH, hâm nóng cẩn thận, sau đó thêm nhôm lá. Thử nghiệm 2: thêm giọt KI (FA 4), sau đó tinh bột (FA 6). Thử nghiệm 3: thêm mảnh magie. Thử nghiệm 4: thêm giọt BaCl₂, sau đó thêm HCl. Thử nghiệm 5: thêm giọt AgNO₃, sau đó thêm NH₃(aq). Ghi tất cả quan sát." },
                { id: "Q3c", label: "(b)(ii) Xác định bốn ion", marks: 2,
                  instruction: "Cho công thức của mỗi bốn ion trong FA 7.",
                  answerKey: "H⁺, NH₄⁺, Fe³⁺, SO₄²⁻" },
                { id: "Q3d", label: "(b)(iii) Phương trình ion", marks: 1,
                  instruction: "Cho phương trình ion cho một phản ứng trong Thử nghiệm 1 hoặc Thử nghiệm 3 của (b)(i). Bao gồm ký hiệu trạng thái.",
                  answerKey: "Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s)  HOẶC  NH₄⁺(aq) + OH⁻(aq) → NH₃(g) + H₂O(l)  HOẶC  Mg(s) + 2H⁺(aq) → Mg²⁺(aq) + H₂(g)" },
            ],
        },
    ],
},

// ─── Bài thi 3 ── Luyện tập A ────────────────────────────────────────────────────
{
    id: "p3",
    title: "Bài thi Luyện tập A – Chuẩn độ Axit-Bazơ",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "NaOH",
        "FA 2": "HCl",
        "FA 3": "HCl",
        "FA 4": "Mg_ribbon",
        "FA 5": "NaCl",
        "FA 6": "KBr",
        "FA 7": "KI",
        "FA 8": "FeCl3",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Chuẩn độ Axit-Bazơ (NaOH + HCl)",
            marks: 17,
            context: `Bạn sẽ xác định nồng độ dung dịch axit hydrochloric bằng chuẩn độ chống lại dung dịch chuẩn natri hydroxide.

FA 1 = natri hydroxide, NaOH (chính xác 1.000 mol dm⁻³)
FA 2 = axit hydrochloric, HCl (nồng độ không biết)
Chỉ thị: methyl orange`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp chuẩn độ", marks: 7,
                  instruction: "Điền burette với FA 2. Pipet 25.0 cm³ FA 1 vào bình nón. Thêm 2–3 giọt chỉ thị methyl orange. Thực hiện chuẩn độ thô. Ghi lần đọc burette. Thực hiện ít nhất hai chuẩn độ chính xác. Ghi tất cả lần đọc đến 0.05 cm³ trong bảng phù hợp.",
                  hint: "Điểm cuối: vàng (kiềm) → đỏ/cam (axit). Rửa pipet với FA 1 trước khi sử dụng." },
                { id: "Q1b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Tính titre trung bình từ kết quả nhất quán chính xác. Hiển thị tính toán.",
                  calculationGuide: "Chọn titre trong ±0.10 cm³. Trung bình đến 0.01 cm³." },
                { id: "Q1c", label: "(c)(i) n(NaOH)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, NaOH trong 25.0 cm³ FA 1.",
                  calculationGuide: "n(NaOH) = 1.000 × 25.0/1000 = 0.0250 mol" },
                { id: "Q1d", label: "(c)(ii) n(HCl)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, HCl trong titre trung bình FA 2. (NaOH + HCl → NaCl + H₂O, tỷ lệ 1:1)",
                  calculationGuide: "n(HCl) = n(NaOH) = 0.0250 mol" },
                { id: "Q1e", label: "(c)(iii) Nồng độ FA 2", marks: 1,
                  instruction: "Tính nồng độ, tính bằng mol dm⁻³, FA 2.",
                  calculationGuide: "c(HCl) = n(HCl) / (titre trung bình / 1000)" },
                { id: "Q1f", label: "(d) Lỗi hệ thống", marks: 1,
                  instruction: "Nêu một nguồn lỗi hệ thống trong chuẩn độ này và giải thích cách nó ảnh hưởng nồng độ HCl tính toán của FA 2.",
                  answerKey: "ví dụ Pipet không rửa với FA 1 → pha loãng → ít mol NaOH hơn → nồng độ HCl thấp hơn rõ ràng." },
                { id: "Q1g", label: "(e) Lựa chọn chỉ thị", marks: 1,
                  instruction: "Đề xuất tại sao phenolphthalein ít phù hợp hơn methyl orange cho chuẩn độ này.",
                  answerKey: "Phenolphthalein có điểm cuối ở pH 8–10; methyl orange ở pH 3–4.4, gần điểm tương đương hơn của axit mạnh–bazơ mạnh. Cả hai chỉ thị hoạt động trong thực tế, nhưng điểm cuối phenolphthalein xảy ra hơi trước điểm tương đương." },
                { id: "Q1h", label: "(f) Điểm chính xác", marks: 4,
                  instruction: "Ghi tất cả lần đọc burette đến độ chính xác 0.05 cm³. Titre chính xác nên đồng ý trong 0.10 cm³." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Câu hỏi 2 – Enthalpy Phản ứng (Mg + HCl)",
            marks: 10,
            context: `Xác định thay đổi enthalpy ΔH cho:
Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)

FA 3 = 2.00 mol dm⁻³ axit hydrochloric, HCl
FA 4 = dải magie`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Đo 50.0 cm³ FA 3 vào ly polystyrene. Cân một mảnh dải magie (FA 4). Ghi nhiệt độ ban đầu FA 3. Thêm FA 4. Ghi nhiệt độ tối đa. Ghi nhiệt độ cho đến khi bắt đầu giảm. Tính ΔT." },
                { id: "Q2b", label: "(b)(i) Năng lượng nhiệt", marks: 1,
                  instruction: "Tính năng lượng nhiệt sản xuất. Giả sử nhiệt dung riêng c = 4.18 J g⁻¹ K⁻¹ và khối lượng dung dịch = 50 g.",
                  calculationGuide: "q = 50 × 4.18 × ΔT (J)" },
                { id: "Q2c", label: "(b)(ii) Amount of Mg", marks: 1,
                  instruction: "Calculate the amount, in mol, of Mg used. (Ar: Mg = 24.3)",
                  calculationGuide: "n(Mg) = mass / 24.3" },
                { id: "Q2d", label: "(b)(iii) ΔH", marks: 2,
                  instruction: "Calculate ΔH in kJ mol⁻¹. Sign must be negative (exothermic).",
                  calculationGuide: "ΔH = −q / (1000 × n(Mg))" },
                { id: "Q2e", label: "(c) Heat loss", marks: 3,
                  instruction: "Explain why heat loss to the surroundings means your value of ΔH is less negative than the true value. Describe how to correct for heat loss using a temperature–time graph.",
                  answerKey: "Record temperature vs time before and after addition. Extrapolate both lines to time of addition. Use extrapolated ΔT (higher) to correct for heat lost during the experiment." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Question 3 – Qualitative Analysis (Halide Ions)",
            marks: 13,
            context: `FA 5, FA 6 and FA 7 each contain a different halide ion.

FA 8 is an aqueous solution.`,
            parts: [
                { id: "Q3a", label: "(a) Tests on FA 5–7 with AgNO₃ and NH₃", marks: 5,
                  instruction: "To 1 cm depth of each FA, add a few drops of AgNO₃ solution, then add aqueous ammonia in excess. Record all observations in a table." },
                { id: "Q3b", label: "(b) Identify halide ions", marks: 2,
                  instruction: "Use your observations to identify the halide ion in FA 5, FA 6 and FA 7.",
                  answerKey: "FA 5: Cl⁻ (white ppt, soluble in NH₃). FA 6: Br⁻ (cream ppt, partially soluble). FA 7: I⁻ (pale yellow ppt, insoluble in NH₃)." },
                { id: "Q3c", label: "(c) Tests on FA 8", marks: 4,
                  instruction: "Use 1 cm depth FA 8. Test 1: add NaOH solution. Test 2: add NH₃(aq). Test 3: add Na₂SO₃ solution. Record all observations." },
                { id: "Q3d", label: "(d) Identify cation in FA 8", marks: 1,
                  instruction: "Identify the cation in FA 8 and write its formula.",
                  answerKey: "Fe³⁺. Red-brown precipitate with both NaOH and NH₃, insoluble in excess. Decolourisation of purple KMnO₄ absent." },
                { id: "Q3e", label: "(e) Ionic equation", marks: 1,
                  instruction: "Write an ionic equation with state symbols for the reaction of FA 8 with NaOH.",
                  answerKey: "Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s)" },
            ],
        },
    ],
},

// ─── Paper 4 ── Practice B ────────────────────────────────────────────────────
{
    id: "p4",
    title: "Practice Paper B – Temperature Effect on Rate",
    subtitle: "Paper 3 Advanced Practical Skills 1 – Practice",
    time: "2 hours",
    marks: 40,
    faMap: {
        "FA 1": "Na2S2O3",
        "FA 2": "HCl",
        "FA 3": "CuSO4",
        "FA 4": "Zn_powder",
        "FA 5": "CuSO4",
        "FA 6": "NH4Cl",
        "FA 7": "CaCl2",
        "FA 8": "NaOH",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Question 1 – Effect of Temperature on Rate",
            marks: 17,
            context: `You will investigate how temperature affects the rate of reaction between sodium thiosulfate and hydrochloric acid.

FA 1 = 0.10 mol dm⁻³ Na₂S₂O₃
FA 2 = 2.00 mol dm⁻³ HCl`,
            parts: [
                { id: "Q1a", label: "(a) Method & results table", marks: 8,
                  instruction: "Prepare a table including: temperature (°C), reaction time (s), relative rate (1000/time). Warm 25.0 cm³ FA 1 to each target temperature (20, 30, 40, 50, 60 °C) in a water bath. Add 10.0 cm³ FA 2 (pre-warmed to same temperature). Start clock. Stop when mixture becomes opaque. Record time.",
                  hint: "Warm FA 2 separately to prevent premature mixing. Record temperature at moment of mixing." },
                { id: "Q1b", label: "(b) Graph", marks: 4,
                  instruction: "Plot relative rate (y-axis) against temperature (x-axis). Draw a smooth curve of best fit through your points." },
                { id: "Q1c", label: "(c) Prediction", marks: 2,
                  instruction: "Use your graph to predict the relative rate at 35 °C. Hence calculate the reaction time at 35 °C.",
                  calculationGuide: "time = 1000 / relative rate" },
                { id: "Q1d", label: "(d) Rate doubling rule", marks: 1,
                  instruction: "State what happens to the rate of reaction when the temperature increases by 10 °C, and link this to the concept of activation energy.",
                  answerKey: "Rate approximately doubles for every 10 °C rise. Higher temperature → more particles have energy ≥ Eₐ → more successful collisions." },
                { id: "Q1e", label: "(e) Control variable", marks: 1,
                  instruction: "State one variable that must be kept constant during this investigation and explain why.",
                  answerKey: "e.g. Concentration of FA 1 and FA 2 must remain constant; otherwise changes in rate could be due to concentration rather than temperature." },
                { id: "Q1f", label: "(f) Anomalous result", marks: 1,
                  instruction: "Identify a potential source of anomalous results in this experiment and how to minimise it.",
                  answerKey: "Temperature may not be uniform when FA 2 is added; minimise by pre-warming FA 2 in the same water bath." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Question 2 – Enthalpy of Displacement (Zn + CuSO₄)",
            marks: 10,
            context: `Determine the enthalpy change ΔH for:
Zn(s) + CuSO₄(aq) → Cu(s) + ZnSO₄(aq)

FA 3 = 1.0 mol dm⁻³ CuSO₄
FA 4 = zinc powder`,
            parts: [
                { id: "Q2a", label: "(a) Method", marks: 3,
                  instruction: "Weigh out approximately 0.65 g zinc powder (FA 4). Measure 50.0 cm³ FA 3 into a polystyrene cup. Record initial temperature. Add FA 4 and stir continuously. Record maximum temperature reached." },
                { id: "Q2b", label: "(b)(i) q", marks: 1,
                  instruction: "Calculate heat energy produced, assuming density = 1 g cm⁻³.",
                  calculationGuide: "q = 50 × 4.18 × ΔT" },
                { id: "Q2c", label: "(b)(ii) Chất phản ứng giới hạn", marks: 1,
                  instruction: "Xác định chất phản ứng nào dư. (Ar: Zn = 65.4)",
                  answerKey: "n(CuSO₄) = 0.050 mol. n(Zn) = khối lượng/65.4. Zn thường giới hạn." },
                { id: "Q2d", label: "(b)(iii) ΔH", marks: 2,
                  instruction: "Tính ΔH trong kJ mol⁻¹.",
                  calculationGuide: "ΔH = −q / (1000 × n(Zn))" },
                { id: "Q2e", label: "(c) So sánh với Mg + CuSO₄", marks: 3,
                  instruction: "Thay đổi enthalpy cho Mg(s) + CuSO₄(aq) âm hơn so với Zn(s) + CuSO₄(aq). Giải thích điều này về điện thế điện cực.",
                  answerKey: "Mg có điện thế điện cực chuẩn âm hơn Zn, vì vậy Mg thay thế Cu mạnh hơn. Sự khác biệt lớn hơn trong E° → ΔH thay thế lớn hơn." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Xác định Cation)",
            marks: 13,
            context: `FA 5, FA 6 và FA 7 mỗi cái chứa cation khác nhau.
Sử dụng ghi chú Phân tích định tính để xác định mỗi cation.

FA 8 = dung dịch NaOH (cho thử nghiệm thêm)`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm với NaOH và NH₃", marks: 5,
                  instruction: "Sử dụng 1 cm chiều sâu FA 5, FA 6 và FA 7. Thử nghiệm 1: thêm NaOH giọt giọt sau đó dư. Thử nghiệm 2: thêm NH₃(aq) giọt giọt sau đó dư. Ghi màu kết tủa và độ tan trong dư cho mỗi." },
                { id: "Q3b", label: "(b) Xác định cation", marks: 3,
                  instruction: "Xác định cation trong mỗi FA 5, FA 6 và FA 7, đưa ra lý do từ quan sát." },
                { id: "Q3c", label: "(c) Thử nghiệm xác nhận thêm", marks: 2,
                  instruction: "Mô tả thử nghiệm xác nhận thêm cho một cation đã xác định, bao gồm quan sát mong đợi.",
                  answerKey: "ví dụ Cho Cu²⁺: NH₃ dư cho dung dịch xanh sâu (phức hợp tetraamminecopper(II)). Cho Fe³⁺: thêm KSCN → dung dịch đỏ máu." },
                { id: "Q3d", label: "(d) Phương trình ion", marks: 1,
                  instruction: "Viết phương trình ion (với ký hiệu trạng thái) cho phản ứng của một cation với NaOH.",
                  answerKey: "ví dụ Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s)  HOẶC  Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s)" },
                { id: "Q3e", label: "(e) Thử nghiệm anion", marks: 2,
                  instruction: "Chọn một dung dịch bạn xác định trong (b). Mô tả cách bạn sẽ thử nghiệm sự hiện diện anion sulfate và nêu quan sát mong đợi.",
                  answerKey: "Thêm dung dịch BaCl₂ (axit hóa với HCl loãng). Kết tủa trắng BaSO₄ hình thành, không tan trong HCl loãng dư." },
            ],
        },
    ],
},

// ─── Bài thi 5 ── Luyện tập C ────────────────────────────────────────────────────
{
    id: "p5",
    title: "Bài thi Luyện tập C – Nước Kết tinh",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "CuSO4",
        "FA 2": "KMnO4_acid",
        "FA 3": "FeSO4",
        "FA 4": "H2SO4",
        "FA 5": "Na2CO3",
        "FA 6": "KNO3",
        "FA 7": "NaCl",
        "FA 8": "CuSO4",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Nước Kết tinh (CuSO₄·xH₂O)",
            marks: 11,
            context: `Đồng(II) sulfate hydrated phân hủy khi nung, mất nước kết tinh:
CuSO₄·xH₂O(s) → CuSO₄(s) + xH₂O(g)

Bạn sẽ xác định giá trị x.
FA 1 = đồng(II) sulfate hydrated, CuSO₄·xH₂O (tinh thể xanh)`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & Kết quả", marks: 5,
                  instruction: "Cân đĩa bay hơi. Thêm tất cả FA 1. Cân đĩa + FA 1. Nung nhẹ trên lưới 5 phút cho đến khi màu chuyển trắng. Làm mát. Cân lại. Nung 2 phút nữa. Làm mát. Cân lại. Ghi khối lượng: (I) đĩa, (II) đĩa + FA 1, (III) sau lần nung đầu, (IV) sau lần nung thứ hai. Tính khối lượng FA 1 và khối lượng CuSO₄ khan.",
                  hint: "Tiếp tục nung và làm mát cho đến khi hai khối lượng liên tiếp đồng ý ±0.02 g." },
                { id: "Q1b", label: "(b)(i) Khối lượng nước", marks: 1,
                  instruction: "Tính khối lượng nước kết tinh bị mất.",
                  calculationGuide: "khối lượng H₂O = khối lượng FA 1 − khối lượng CuSO₄" },
                { id: "Q1c", label: "(b)(ii) n(H₂O) và n(CuSO₄)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, nước mất và CuSO₄ khan hình thành. (Mr: H₂O = 18.0; CuSO₄ = 159.6)",
                  calculationGuide: "n(H₂O) = khối lượng H₂O / 18.0; n(CuSO₄) = khối lượng CuSO₄ / 159.6" },
                { id: "Q1d", label: "(b)(iii) Giá trị x", marks: 1,
                  instruction: "Tính giá trị x trong CuSO₄·xH₂O. Cho câu trả lời đến số nguyên gần nhất.",
                  calculationGuide: "x = n(H₂O) / n(CuSO₄)" },
                { id: "Q1e", label: "(c)(i) Phần trăm không chắc chắn", marks: 1,
                  instruction: "Tính phần trăm không chắc chắn tối đa trong khối lượng CuSO₄ khan, với độ không chắc chắn cân 0.01 g.",
                  calculationGuide: "% không chắc chắn = (2 × 0.01 / khối lượng CuSO₄) × 100" },
                { id: "Q1f", label: "(c)(ii) Nguồn lỗi", marks: 1,
                  instruction: "Đề xuất tại sao giá trị x thu được có thể quá cao, ngay cả khi nung đủ.",
                  answerKey: "Nếu CuSO₄ không khan hoàn toàn (màu vẫn xanh nhạt), khối lượng CuSO₄ khan quá cao. Ngoài ra, nếu đĩa hấp thụ độ ẩm khi làm mát, khối lượng dường như cao hơn." },
                { id: "Q1g", label: "(c)(iii) An toàn", marks: 1,
                  instruction: "Nêu một biện pháp an toàn khi nung FA 1 và đưa ra lý do.",
                  answerKey: "Để chén nguội hoàn toàn trước khi cầm để tránh bỏng. Hoặc: nung nhẹ đầu tiên để tránh bắn tung tóe." },
            ],
        },
        {
            id: "Q2", type: "quantitative",
            title: "Câu hỏi 2 – Chuẩn độ Oxy hóa khử (KMnO₄ vs Fe²⁺)",
            marks: 16,
            context: `KMnO₄ oxy hóa Fe²⁺ trong dung dịch axit:
MnO₄⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l)

FA 2 = 0.0200 mol dm⁻³ KMnO₄
FA 3 = dung dịch FeSO₄ (nồng độ không biết)
FA 4 = 1.0 mol dm⁻³ H₂SO₄ (để axit hóa)`,
            parts: [
                { id: "Q2a", label: "(a) Chuẩn độ", marks: 7,
                  instruction: "Điền burette với FA 2. Pipet 25.0 cm³ FA 3 vào bình nón. Thêm 20 cm³ FA 4. Chuẩn độ với FA 2 cho đến khi màu hồng nhạt vĩnh viễn tồn tại. Thực hiện chuẩn độ thô và ít nhất hai chuẩn độ chính xác. Ghi tất cả lần đọc burette.",
                  hint: "KMnO₄ hoạt động như chỉ thị riêng. Điểm cuối: màu hồng nhạt đầu tiên kéo dài 30 giây." },
                { id: "Q2b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Tính trung bình phù hợp từ titre chính xác nhất quán.",
                  calculationGuide: "Trung bình của titre trong ±0.10 cm³" },
                { id: "Q2c", label: "(c)(i) n(KMnO₄)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, KMnO₄ trong titre trung bình.",
                  calculationGuide: "n(KMnO₄) = 0.0200 × titre/1000" },
                { id: "Q2d", label: "(c)(ii) n(Fe²⁺)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, Fe²⁺ trong 25.0 cm³ FA 3.",
                  calculationGuide: "n(Fe²⁺) = 5 × n(KMnO₄)" },
                { id: "Q2e", label: "(c)(iii) Nồng độ FA 3", marks: 1,
                  instruction: "Tính nồng độ, tính bằng mol dm⁻³, FeSO₄ trong FA 3.",
                  calculationGuide: "c(FeSO₄) = n(Fe²⁺) / 0.0250" },
                { id: "Q2f", label: "(d) Tại sao axit hóa?", marks: 1,
                  instruction: "Giải thích tại sao H₂SO₄ loãng được thêm vào bình nón trước khi chuẩn độ.",
                  answerKey: "Điều kiện axit được yêu cầu để ngăn kết tủa MnO₂ (chất rắn nâu). Trong axit, Mn được khử hoàn toàn thành Mn²⁺ (không màu). H₂SO₄ ưu tiên hơn HCl (HCl sẽ bị oxy hóa bởi KMnO₄)." },
                { id: "Q2g", label: "(e) Fe²⁺ trong không khí", marks: 1,
                  instruction: "Fe²⁺ dễ bị oxy hóa thành Fe³⁺ bởi không khí. Nêu cách điều này ảnh hưởng giá trị titre thu được.",
                  answerKey: "Titre sẽ nhỏ hơn (ít Fe²⁺ hiện diện). Nồng độ FeSO₄ tính toán sẽ dường như thấp hơn giá trị thực." },
                { id: "Q2h", label: "(f) SF và chữ số có nghĩa", marks: 3,
                  instruction: "Cho câu trả lời (c)(iii) đến số chữ số có nghĩa phù hợp. Biện minh số đã chọn." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Xác định Anion)",
            marks: 13,
            context: `FA 5, FA 6, FA 7 mỗi cái chứa anion khác nhau.
FA 8 là chất rắn thành phần không biết.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 5–7", marks: 5,
                  instruction: "Thử nghiệm 1: Thêm HCl loãng vào mỗi dung dịch. Thử nghiệm 2: Thử bất kỳ khí nào sản xuất với nước vôi. Thử nghiệm 3: Thêm dung dịch AgNO₃ vào mỗi, sau đó thêm NH₃(aq). Ghi tất cả quan sát trong bảng." },
                { id: "Q3b", label: "(b) Xác định anion", marks: 3,
                  instruction: "Sử dụng quan sát để xác định anion trong mỗi FA 5, FA 6 và FA 7.",
                  answerKey: "FA 5: CO₃²⁻ (sủi bọt với HCl; CO₂ làm nước vôi đục). FA 6: NO₃⁻ (không phản ứng với HCl hoặc AgNO₃; xác nhận bằng thử nghiệm vòng nâu với Fe²⁺/H₂SO₄). FA 7: Cl⁻ (kết tủa trắng với AgNO₃, tan trong NH₃)." },
                { id: "Q3c", label: "(c) Thử nghiệm trên FA 8 (chất rắn)", marks: 4,
                  instruction: "Thử nghiệm 1: Nung FA 8 trong ống nghiệm thủy tinh cứng. Thử nghiệm 2: Hòa tan trong HCl loãng, thử nghiệm dung dịch với NaOH. Thử nghiệm 3: Thử nghiệm dung dịch với dung dịch AgNO₃. Ghi tất cả quan sát." },
                { id: "Q3d", label: "(d) Danh tính FA 8", marks: 1,
                  instruction: "Đề xuất danh tính FA 8 từ quan sát. Biện minh câu trả lời." },
            ],
        },
    ],
},

// ─── Bài thi 6 ── Luyện tập D ────────────────────────────────────────────────────
{
    id: "p6",
    title: "Bài thi Luyện tập D – Chuẩn độ Iodometric",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "Na2S2O3_titrant",
        "FA 2": "H2O2",
        "FA 3": "KI",
        "FA 4": "H2SO4",
        "FA 5": "starch",
        "FA 6": "NaOH",
        "FA 7": "HCl",
        "FA 8": "CuSO4",
    },
    unknownFAs: ["FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Chuẩn độ Iodometric (H₂O₂ + KI)",
            marks: 16,
            context: `Hydrogen peroxide oxy hóa ion iodide trong dung dịch axit:
H₂O₂(aq) + 2KI(aq) + H₂SO₄(aq) → I₂(aq) + K₂SO₄(aq) + 2H₂O(l)
Iodine sản xuất được chuẩn độ với natri thiosulfate.

FA 1 = Na₂S₂O₃ (22.00 g Na₂S₂O₃·5H₂O mỗi dm³)
FA 2 = dung dịch H₂O₂ (nồng độ không biết)
FA 3 = 0.50 mol dm⁻³ KI
FA 4 = 1.00 mol dm⁻³ H₂SO₄
FA 5 = dung dịch tinh bột`,
            parts: [
                { id: "Q1a", label: "(a) Chuẩn độ", marks: 7,
                  instruction: "Điền burette với FA 1. Pipet 25.0 cm³ FA 2 vào bình nón. Thêm 10 cm³ FA 3 và 10 cm³ FA 4. Chuẩn độ FA 1 vào dung dịch nâu/vàng cho đến vàng nhạt, sau đó thêm 10 giọt FA 5. Tiếp tục đến điểm cuối (xanh → không màu). Ghi tất cả lần đọc. Thực hiện chuẩn độ thô và hai chuẩn độ chính xác." },
                { id: "Q1b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Xác định titre trung bình từ lần đọc nhất quán chính xác.", },
                { id: "Q1c", label: "(c)(i) n(Na₂S₂O₃)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, Na₂S₂O₃ trong titre trung bình.",
                  calculationGuide: "n(Na₂S₂O₃) = (22.00/248.2) × titre/1000" },
                { id: "Q1d", label: "(c)(ii) n(I₂)", marks: 1,
                  instruction: "Tính n(I₂) sản xuất.",
                  calculationGuide: "n(I₂) = ½ n(Na₂S₂O₃)" },
                { id: "Q1e", label: "(c)(iii) n(H₂O₂)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, H₂O₂ trong 25.0 cm³ FA 2.",
                  calculationGuide: "n(H₂O₂) = n(I₂) (tỷ lệ 1:1)" },
                { id: "Q1f", label: "(c)(iv) Nồng độ H₂O₂", marks: 1,
                  instruction: "Tính nồng độ, tính bằng mol dm⁻³, FA 2.",
                  calculationGuide: "c(H₂O₂) = n(H₂O₂) / 0.0250" },
                { id: "Q1g", label: "(d) Vai trò tinh bột", marks: 1,
                  instruction: "Giải thích tại sao tinh bột được thêm gần điểm cuối chứ không phải từ đầu.",
                  answerKey: "Ở [I₂] cao, tinh bột hình thành phức hợp xanh đen rất mạnh chậm mất màu, làm khó đạt điểm cuối sắc nét. Thêm gần điểm cuối, thay đổi màu sắc sắc nét và chính xác hơn." },
                { id: "Q1h", label: "(e) Độ chính xác", marks: 3,
                  instruction: "Ghi tất cả lần đọc burette. Titre chính xác nhất quán trong ±0.10 cm³." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Câu hỏi 2 – Enthalpy Trung hòa",
            marks: 11,
            context: `Xác định thay đổi enthalpy trung hòa cho:
NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l)

FA 6 = 2.00 mol dm⁻³ NaOH
FA 7 = 2.00 mol dm⁻³ HCl`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Đo 25.0 cm³ FA 6 vào ly polystyrene. Ghi nhiệt độ ban đầu. Đo 25.0 cm³ FA 7 trong xi lanh đo và ghi nhiệt độ. Tính nhiệt độ ban đầu trung bình. Thêm FA 7 vào FA 6, khuấy, ghi nhiệt độ tối đa. Tính ΔT." },
                { id: "Q2b", label: "(b)(i) Năng lượng nhiệt", marks: 1,
                  instruction: "Tính năng lượng nhiệt giải phóng. Giả sử khối lượng tổng = 50 g, c = 4.18 J g⁻¹ K⁻¹.",
                  calculationGuide: "q = 50 × 4.18 × ΔT (J)" },
                { id: "Q2c", label: "(b)(ii) n(NaOH) phản ứng", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, NaOH trong 25.0 cm³ FA 6.",
                  calculationGuide: "n(NaOH) = 2.00 × 25.0/1000 = 0.0500 mol" },
                { id: "Q2d", label: "(b)(iii) ΔH trung hòa", marks: 2,
                  instruction: "Tính ΔH trong kJ mol⁻¹ nước hình thành. Dấu phải âm.",
                  calculationGuide: "ΔH = −q / (1000 × 0.0500)" },
                { id: "Q2e", label: "(c) Giá trị tài liệu", marks: 2,
                  instruction: "Giá trị tài liệu cho enthalpy trung hòa là −57.1 kJ mol⁻¹. Giải thích tại sao giá trị thí nghiệm có thể ít âm hơn.",
                  answerKey: "Mất nhiệt vào môi trường và ly polystyrene có nghĩa không phải tất cả năng lượng giải phóng bởi trung hòa đi vào nâng nhiệt độ dung dịch. ΔT đo được nhỏ hơn giá trị thực." },
                { id: "Q2f", label: "(d) So sánh axit yếu", marks: 2,
                  instruction: "Dự đoán liệu enthalpy trung hòa axit yếu (ví dụ axit ethanoic) với NaOH sẽ âm hơn hay ít âm hơn −57.1 kJ mol⁻¹. Giải thích.",
                  answerKey: "Ít âm hơn. Một số năng lượng phải được sử dụng để phân ly axit yếu (phóng nhiệt). Enthalpy ròng giải phóng do đó nhỏ hơn." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Ion Hỗn hợp)",
            marks: 13,
            context: `FA 8 chứa hỗn hợp ion. Bạn sẽ xác định cation và anion hiện diện.
Không thử nghiệm thêm nào nên được thực hiện ngoài những liệt kê.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 8", marks: 6,
                  instruction: "Thử nghiệm 1: thêm NaOH(aq) giọt giọt sau đó dư. Thử nghiệm 2: thêm NH₃(aq) giọt giọt sau đó dư. Thử nghiệm 3: thêm dung dịch BaCl₂ sau đó thêm HCl loãng. Thử nghiệm 4: thêm dung dịch AgNO₃ sau đó thêm NH₃(aq). Ghi tất cả quan sát trong bảng." },
                { id: "Q3b", label: "(b) Xác định cation", marks: 2,
                  instruction: "Sử dụng quan sát từ Thử nghiệm 1 và Thử nghiệm 2 để xác định cation trong FA 8." },
                { id: "Q3c", label: "(c) Xác định anion", marks: 2,
                  instruction: "Sử dụng quan sát từ Thử nghiệm 3 và Thử nghiệm 4 để xác định anion trong FA 8." },
                { id: "Q3d", label: "(d) Phương trình ion", marks: 1,
                  instruction: "Viết phương trình ion với ký hiệu trạng thái cho phản ứng xác nhận danh tính anion.",
                  answerKey: "ví dụ cho SO₄²⁻: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s)  / cho Cl⁻: Ag⁺(aq) + Cl⁻(aq) → AgCl(s)" },
                { id: "Q3e", label: "(e) Công thức FA 8", marks: 2,
                  instruction: "Cho công thức hợp chất trong FA 8 và giải thích bất kỳ quan sát nào xác nhận xác định.",
                  answerKey: "Phụ thuộc ion xác định. ví dụ CuCl₂: kết tủa xanh nhạt với NaOH (Cu²⁺); kết tủa trắng với AgNO₃ tan trong NH₃ (Cl⁻)." },
            ],
        },
    ],
},

// ─── Bài thi 7 ── Luyện tập E ────────────────────────────────────────────────────
{
    id: "p7",
    title: "Bài thi Luyện tập E – Chuỗi Nồng độ Thiosulfate",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "Na2S2O3",
        "FA 2": "HCl",
        "FA 3": "CuSO4",
        "FA 5": "CuSO4",
        "FA 6": "NH4Cl",
        "FA 7": "CaCl2",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Tốc độ vs Nồng độ (6 Thí nghiệm)",
            marks: 17,
            context: `Nghiên cứu thể tích (và do đó nồng độ) FA 1 ảnh hưởng tốc độ phản ứng thiosulfate–axit như thế nào. Thể tích tổng FA 1 + nước cất = 50.00 cm³ trong mỗi thí nghiệm. Thêm 5.0 cm³ FA 2.

FA 1 = 0.10 mol dm⁻³ Na₂S₂O₃
FA 2 = 2.00 mol dm⁻³ HCl`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & bảng", marks: 8,
                  instruction: "Chuẩn bị bảng kết quả. Thực hiện 6 thí nghiệm với thể tích FA 1: 50.00, 40.00, 30.00, 20.00, 15.00, 10.00 cm³. Bổ sung đến 50.00 cm³ với nước cất mỗi lần. Thêm 5.0 cm³ FA 2. Ghi thời gian phản ứng và tốc độ tương đối (1000/t)." },
                { id: "Q1b", label: "(b) Đồ thị", marks: 4,
                  instruction: "Vẽ đồ thị tốc độ tương đối vs thể tích FA 1. Vẽ đường phù hợp nhất. Không bao gồm gốc." },
                { id: "Q1c", label: "(c) Luật tốc độ", marks: 2,
                  instruction: "Từ đồ thị, suy ra liệu tốc độ có tỷ lệ thuận trực tiếp với nồng độ Na₂S₂O₃ hay không. Giải thích lý lẽ.",
                  answerKey: "Nếu đồ thị tuyến tính qua gốc, tốc độ ∝ [Na₂S₂O₃], tức là bậc một đối với Na₂S₂O₃." },
                { id: "Q1d", label: "(d) Tác động thể tích HCl", marks: 1,
                  instruction: "Dự đoán điều gì sẽ xảy ra với thời gian phản ứng nếu thể tích FA 2 được nhân đôi, giữ thể tích FA 1 không đổi. Giải thích.",
                  answerKey: "Thời gian sẽ giảm (tốc độ tăng). [H⁺] cao hơn tăng tốc độ phản ứng." },
                { id: "Q1e", label: "(e) Độ chính xác", marks: 2,
                  instruction: "Mô tả cách bạn sẽ đảm bảo độ chính xác nhất quán trong đo thời gian qua 6 thí nghiệm.",
                  answerKey: "Sử dụng cùng phương pháp đánh giá độ đục (ví dụ cùng dấu chéo/chèn, cùng người quan sát). Bắt đầu đồng hồ ngay lập tức khi trộn. Chỉ một người nên dừng đồng hồ." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            marks: 10,
            context: `So sánh thay đổi enthalpy cho hai phản ứng thay thế:
(i) Mg(s) + CuSO₄(aq) → Cu(s) + MgSO₄(aq)
(ii) Zn(s) + CuSO₄(aq) → Cu(s) + ZnSO₄(aq)

FA 3 = 1.0 mol dm⁻³ CuSO₄
FA 4a = bột magnesium;  FA 4b = bột zinc`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Thực hiện cả hai thí nghiệm sử dụng 50.0 cm³ FA 3 và lượng tương đương mol FA 4a và FA 4b. Ghi nhiệt độ ban đầu và tối đa trong mỗi trường hợp." },
                { id: "Q2b", label: "(b) ΔH cho mỗi phản ứng", marks: 4,
                  instruction: "Tính ΔH (kJ mol⁻¹) cho mỗi phản ứng. Hiển thị tất cả tính toán.",
                  calculationGuide: "ΔH = −q / (1000 × n(metal))" },
                { id: "Q2c", label: "(c) So sánh", marks: 3,
                  instruction: "Nêu phản ứng nào giải phóng nhiều năng lượng hơn. Giải thích điều này về điện thế điện cực và tính phản ứng.",
                  answerKey: "Phản ứng Mg giải phóng nhiều năng lượng hơn. Mg có điện thế điện cực tiêu chuẩn âm hơn (E° = −2.37 V) so với Zn (E° = −0.76 V). Sự khác biệt lớn hơn trong E° với Cu (+0.34 V), nhiều năng lượng hơn được giải phóng." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Cation & Anion Hỗn hợp)",
            marks: 13,
            context: `FA 5, FA 6 và FA 7 là dung dịch nước mỗi cái chứa cation.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 5–7", marks: 6,
                  instruction: "Thử nghiệm 1: Thêm NaOH giọt giọt sau đó dư. Thử nghiệm 2: Thêm NH₃(aq) giọt giọt sau đó dư. Chỉ cho FA 6: Thử nghiệm 3: làm ấm với NaOH và thử khí với giấy litmus đỏ ẩm. Ghi tất cả quan sát." },
                { id: "Q3b", label: "(b) Xác định cation", marks: 3,
                  instruction: "Xác định cation trong mỗi FA 5, FA 6 và FA 7. Cho lý do.",
                  answerKey: "FA 6: NH₄⁺ (khí ammonia với NaOH làm litmus xanh). FA 7: Ca²⁺ hoặc Mg²⁺ (kết tủa trắng, không tan trong dư). FA 5: Cu²⁺ (kết tủa xanh nhạt, tan trong dư NH₃ cho xanh sâu)." },
                { id: "Q3c", label: "(c) Phương trình ion", marks: 2,
                  instruction: "Viết phương trình ion cho: (i) kết tủa cation trong FA 5 với NaOH. (ii) ion ammonium với NaOH, sản xuất khí.",
                  answerKey: "(i) Cu²⁺(aq) + 2OH⁻(aq) → Cu(OH)₂(s). (ii) NH₄⁺(aq) + OH⁻(aq) → NH₃(g) + H₂O(l)" },
                { id: "Q3d", label: "(d) Thử nghiệm anion trên FA 5", marks: 2,
                  instruction: "Mô tả thử nghiệm để xác nhận liệu FA 5 chứa Cl⁻, Br⁻ hoặc I⁻ và cho quan sát mong đợi.",
                  answerKey: "Thêm AgNO₃; nếu Cl⁻: kết tủa trắng tan trong NH₃. Nếu Br⁻: kết tủa kem, tan một phần. Nếu I⁻: kết tủa vàng, không tan trong NH₃." },
            ],
        },
    ],
},

// ─── Bài thi 8 ── Luyện tập F ────────────────────────────────────────────────────
{
    id: "p8",
    title: "Bài thi Luyện tập F – Tốc độ Marble Chips & Enthalpy",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "HCl",
        "FA 3": "Na2CO3",
        "FA 4": "KNO3",
        "FA 5": "NaNO2",
        "FA 6": "NH4Cl",
        "FA 7": "KMnO4_acid",
        "FA 8": "NaOH",
    },
    unknownFAs: ["FA 4", "FA 5", "FA 6"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Tốc độ Phản ứng (Marble + HCl)",
            marks: 17,
            context: `CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l)

Bạn sẽ nghiên cứu diện tích bề mặt marble chips ảnh hưởng tốc độ sản xuất khí như thế nào.
FA 1 = 1.00 mol dm⁻³ HCl
FA 2a = marble chips lớn; FA 2b = marble chips nhỏ; FA 2c = bột marble (cùng khối lượng tổng mỗi lần)`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & kết quả", marks: 8,
                  instruction: "Sử dụng 50 cm³ FA 1 và 5.0 g marble trong mỗi thí nghiệm. Đo thể tích CO₂ thu thập qua ống tiêm khí ở khoảng 30 giây trong 5 phút. Ghi kết quả trong bảng: thời gian (s), thể tích CO₂ (cm³) cho mỗi dạng marble." },
                { id: "Q1b", label: "(b) Đồ thị", marks: 4,
                  instruction: "Vẽ đồ thị thể tích CO₂ (trục y) vs thời gian (trục x) cho cả ba thí nghiệm trên cùng trục. Ghi nhãn mỗi đường rõ ràng. Vẽ đường mượt qua các điểm." },
                { id: "Q1c", label: "(c) Tốc độ ban đầu", marks: 2,
                  instruction: "Tính tốc độ ban đầu mỗi phản ứng từ độ dốc tiếp tuyến vẽ tại t = 0 trên đồ thị.",
                  calculationGuide: "Tốc độ ban đầu = độ dốc tiếp tuyến tại t = 0 (cm³ s⁻¹)" },
                { id: "Q1d", label: "(d) Tác động diện tích bề mặt", marks: 1,
                  instruction: "Nêu mối quan hệ giữa diện tích bề mặt và tốc độ ban đầu phản ứng. Giải thích sử dụng lý thuyết va chạm.",
                  answerKey: "Tăng diện tích bề mặt tăng tốc độ phản ứng. Diện tích bề mặt nhiều hơn tiếp xúc có nghĩa nhiều va chạm hạt–hạt mỗi đơn vị thời gian, tăng tần suất va chạm thành công." },
                { id: "Q1e", label: "(e) Thể tích cuối cùng giống nhau", marks: 1,
                  instruction: "Dự đoán liệu thể tích cuối cùng CO₂ thu thập sẽ giống nhau hay khác nhau cho ba thí nghiệm. Giải thích.",
                  answerKey: "Giống nhau. Tất cả sử dụng cùng khối lượng CaCO₃ và cùng lượng HCl (dư). Tổng mol CO₂ sản xuất phụ thuộc chỉ vào mol chất hạn chế, không phải diện tích bề mặt." },
                { id: "Q1f", label: "(f) Thí nghiệm thêm", marks: 1,
                  instruction: "Đề xuất thí nghiệm thêm để nghiên cứu một yếu tố khác ảnh hưởng tốc độ phản ứng này. Nêu biến số thay đổi và giữ không đổi.",
                  answerKey: "Thay đổi [HCl], giữ khối lượng và kích thước marble, nhiệt độ, và thể tích không đổi. HOẶC thay đổi nhiệt độ, giữ [HCl] và marble không đổi." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Câu hỏi 2 – Enthalpy Tan (NH₄NO₃)",
            marks: 10,
            context: `Xác định enthalpy tan ammonium nitrate:
NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)

FA 3 = ammonium nitrate, NH₄NO₃ (chất rắn, Mr = 80.0)`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Đo 100.0 cm³ nước cất vào ly polystyrene. Ghi nhiệt độ ban đầu. Cân khoảng 2.00 g FA 3. Thêm FA 3 vào nước và khuấy cho đến tan. Ghi nhiệt độ tối thiểu (phóng nhiệt)." },
                { id: "Q2b", label: "(b)(i) Năng lượng nhiệt", marks: 1,
                  instruction: "Tính năng lượng nhiệt hấp thụ. Giả sử khối lượng dung dịch = 102 g, c = 4.18 J g⁻¹ K⁻¹.",
                  calculationGuide: "q = 102 × 4.18 × |ΔT| (J, dương cho phóng nhiệt)" },
                { id: "Q2c", label: "(b)(ii) n(NH₄NO₃)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, NH₄NO₃ tan.",
                  calculationGuide: "n = khối lượng / 80.0" },
                { id: "Q2d", label: "(b)(iii) ΔH", marks: 2,
                  instruction: "Tính ΔH trong kJ mol⁻¹. Dấu phải dương (phóng nhiệt).",
                  calculationGuide: "ΔH = +q / (1000 × n)" },
                { id: "Q2e", label: "(c) Ứng dụng", marks: 3,
                  instruction: "Ammonium nitrate được sử dụng trong túi lạnh tức thì. Giải thích tại sao sử dụng thùng polystyrene thay vì bình thủy tinh cho giá trị ΔH chính xác hơn.",
                  answerKey: "Polystyrene là chất cách nhiệt tốt; ít nhiệt được hấp thụ bởi thùng, do đó nhiều trao đổi nhiệt hơn được đo qua thay đổi nhiệt độ dung dịch. Thủy tinh hấp thụ nhiều nhiệt hơn, giảm thay đổi nhiệt độ quan sát và làm ΔH ít chính xác hơn." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Hợp chất Nitrogen)",
            marks: 13,
            context: `FA 4, FA 5 và FA 6 mỗi cái chứa hợp chất nitrogen.

FA 7 = KMnO₄ axit hóa
FA 8 = NaOH nước`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 4–6", marks: 5,
                  instruction: "Thử nghiệm 1: Thêm NaOH (FA 8), làm ấm nhẹ; thử khí với giấy litmus đỏ ẩm. Thử nghiệm 2: Thêm KMnO₄ axit hóa (FA 7). Thử nghiệm 3: Thêm nhôm lá vào FA 8 + dung dịch trong ống đun sôi; làm ấm. Ghi tất cả quan sát." },
                { id: "Q3b", label: "(b) Xác định ion", marks: 3,
                  instruction: "Xác định ion chứa nitrogen trong mỗi FA 4, FA 5 và FA 6.",
                  answerKey: "NH₄⁺: litmus xanh khi làm ấm với NaOH. NO₂⁻: làm mất màu KMnO₄ axit hóa; NH₃ khi làm ấm với NaOH + nhôm lá. NO₃⁻: không phản ứng ngay; NH₃ chỉ với NaOH + nhôm lá + làm ấm." },
                { id: "Q3c", label: "(c) Thử nghiệm phân biệt NO₂⁻ từ NO₃⁻", marks: 2,
                  instruction: "Mô tả thử nghiệm phân biệt NO₂⁻ từ NO₃⁻ mà không sử dụng nhôm lá.",
                  answerKey: "Thêm KMnO₄ axit hóa. NO₂⁻ làm mất màu KMnO₄ tím (nó bị oxy hóa bởi MnO₄⁻). NO₃⁻ không làm mất màu KMnO₄." },
                { id: "Q3d", label: "(d) Phương trình ion", marks: 1,
                  instruction: "Viết phương trình ion cho phản ứng NO₂⁻ với KMnO₄ axit hóa.",
                  answerKey: "2MnO₄⁻(aq) + 5NO₂⁻(aq) + 6H⁺(aq) → 2Mn²⁺(aq) + 5NO₃⁻(aq) + 3H₂O(l)" },
                { id: "Q3e", label: "(e) Thử nghiệm khí", marks: 2,
                  instruction: "Mô tả thử nghiệm và kết quả cho khí ammonia.",
                  answerKey: "Giữ giấy litmus đỏ ẩm trong khí. Giấy chuyển xanh, xác nhận NH₃." },
            ],
        },
    ],
},

// ─── Bài thi 9–20: Bài thi Luyện tập Ngắn gọn ──────────────────────────────────

// Bài thi 9 – Luyện tập G
{
    id: "p9",
    title: "Bài thi Luyện tập G – Đồng hồ Thiosulfate & Gravimetry Khí",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
    time: "2 giờ", marks: 40,
    faMap: {
        "FA 1": "Na2S2O3",
        "FA 2": "HCl",
        "FA 3": "HCl",
        "FA 4": "CuSO4",
        "FA 5": "H2SO4",
        "FA 6": "Na2SO3",
        "FA 7": "Na2S2O3",
    },
    unknownFAs: ["FA 5", "FA 6", "FA 7"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Đồng hồ Thiosulfate (Biến [HCl])",
            marks: 17,
            context: `Nghiên cứu [HCl] ảnh hưởng tốc độ phản ứng với Na₂S₂O₃ như thế nào. Giữ [Na₂S₂O₃] không đổi tại 25.00 cm³ FA 1. Thay đổi thể tích FA 2 (5–25 cm³); thêm nước cất để giữ tổng axit + nước = 25 cm³.

FA 1 = 0.10 mol dm⁻³ Na₂S₂O₃
FA 2 = 2.00 mol dm⁻³ HCl`,
            parts: [
                { id: "Q1a", label: "(a) Bảng kết quả & 5 thí nghiệm", marks: 8,
                  instruction: "Ghi: thể tích FA 2, thể tích nước, thời gian, tốc độ tương đối. Thực hiện 5 thí nghiệm với thể tích FA 2 5.0, 10.0, 15.0, 20.0, 25.0 cm³." },
                { id: "Q1b", label: "(b) Đồ thị", marks: 4,
                  instruction: "Vẽ đồ thị tốc độ tương đối vs thể tích FA 2. Vẽ đường phù hợp nhất." },
                { id: "Q1c", label: "(c) Dự đoán tại thể tích FA 2 = 12.5 cm³", marks: 2,
                  instruction: "Sử dụng đồ thị để dự đoán tốc độ tương đối và do đó thời gian tại 12.5 cm³ FA 2.",
                  calculationGuide: "thời gian = 1000 / tốc độ tương đối" },
                { id: "Q1d", label: "(d) Bậc phản ứng HCl", marks: 1,
                  instruction: "Nêu bậc phản ứng đối với H⁺ đồ thị của bạn gợi ý. Biện minh.",
                  answerKey: "Bậc một nếu đồ thị tuyến tính qua gốc: tốc độ ∝ [H⁺]." },
                { id: "Q1e", label: "(e) Biến số kiểm soát", marks: 1,
                  instruction: "Nêu một biến số giữ không đổi và giải thích tầm quan trọng.",
                  answerKey: "Nhiệt độ giữ không đổi: nhiệt độ ảnh hưởng tốc độ phản ứng độc lập với nồng độ." },
                { id: "Q1f", label: "(f) Đánh giá", marks: 1,
                  instruction: "Mô tả một hạn chế sử dụng thời gian phản ứng như đo tốc độ.",
                  answerKey: "Điểm cuối (độ đục) chủ quan; người quan sát khác nhau có thể dừng đồng hồ tại điểm khác nhau. Điều này giới thiệu lỗi ngẫu nhiên." },
            ],
        },
        {
            id: "Q2", type: "quantitative",
            title: "Câu hỏi 2 – Phân tích Gravimetric (CO₂ từ CaCO₃ + HCl)",
            marks: 10,
            context: `CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + H₂(O(l) + CO₂(g)

FA 3 = dư 2.00 mol dm⁻³ HCl
FA 4 = mẫu calcium carbonate không tinh khiết`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Cân bình nón + nắp + FA 3. Thêm khối lượng biết (~2 g) FA 4. Phản ứng cho đến không sủi bọt thêm. Cân lại. Mất khối lượng = khối lượng CO₂." },
                { id: "Q2b", label: "(b)(i) n(CO₂)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, CO₂ sản xuất. (Mr CO₂ = 44.0)",
                  calculationGuide: "n(CO₂) = mất khối lượng / 44.0" },
                { id: "Q2c", label: "(b)(ii) n(CaCO₃)", marks: 1,
                  instruction: "Tính lượng CaCO₃ phản ứng. (tỷ lệ 1:1)",
                  calculationGuide: "n(CaCO₃) = n(CO₂)" },
                { id: "Q2d", label: "(b)(iii) % purity", marks: 2,
                  instruction: "Calculate the percentage purity of the CaCO₃ sample. (Mr CaCO₃ = 100.1)",
                  calculationGuide: "% purity = (n(CaCO₃) × 100.1 / mass FA 4) × 100" },
                { id: "Q2e", label: "(c) Uncertainty", marks: 3,
                  instruction: "Explain why weighing before and after may underestimate the CO₂ produced. Suggest how to minimise this error.",
                  answerKey: "CO₂ dissolved in the acid solution is not counted. Use a gas syringe to collect all gas. Alternatively, let reaction finish completely in a closed flask weighed before and after." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Question 3 – Qualitative Analysis (Sulfate, Sulfite, Thiosulfate)",
            marks: 13,
            context: `FA 5, FA 6, FA 7 each contain one of: SO₄²⁻, SO₃²⁻, S₂O₃²⁻.
Use reagents: BaCl₂, HCl, acidified KMnO₄, Mg ribbon, AgNO₃, NaOH.`,
            parts: [
                { id: "Q3a", label: "(a) Systematic tests", marks: 5,
                  instruction: "Design and carry out 3 tests that allow you to distinguish between SO₄²⁻, SO₃²⁻ and S₂O₃²⁻. Record all observations in a table." },
                { id: "Q3b", label: "(b) Identify anions", marks: 3,
                  instruction: "Identify the anion in each of FA 5, FA 6 and FA 7.",
                  answerKey: "SO₄²⁻: white ppt with BaCl₂, insoluble in HCl; no reaction with KMnO₄. SO₃²⁻: white ppt with BaCl₂, soluble in HCl; decolourises KMnO₄. S₂O₃²⁻: off-white/yellow ppt slowly with H⁺." },
                { id: "Q3c", label: "(c) Ionic equations for BaCl₂ tests", marks: 2,
                  instruction: "Write ionic equations for (i) SO₄²⁻ + Ba²⁺ and (ii) SO₃²⁻ + Ba²⁺.",
                  answerKey: "(i) Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s). (ii) Ba²⁺(aq) + SO₃²⁻(aq) → BaSO₃(s)." },
                { id: "Q3d", label: "(d) Further test for S₂O₃²⁻", marks: 1,
                  instruction: "Describe a test to confirm the presence of S₂O₃²⁻ and state the expected observation.",
                  answerKey: "Add dilute HCl; pale yellow/off-white precipitate of sulfur forms slowly. Characteristic clouding of the solution." },
                { id: "Q3e", label: "(e) Practical safety", marks: 2,
                  instruction: "State two safety precautions when working with concentrated HCl in the laboratory.",
                  answerKey: "Work in a fume cupboard; wear eye protection; avoid inhaling fumes; use gloves." },
            ],
        },
    ],
},

// Paper 10 – Practice H
{
    id: "p10",
    title: "Practice Paper H – Back-Titration & Enthalpy",
    subtitle: "Paper 3 Advanced Practical Skills 1 – Practice",
    time: "2 hours", marks: 40,
    faMap: {
        "FA 1": "HCl",
        "FA 2": "NaOH",
        "FA 3": "Na2CO3",
        "FA 4": "H2SO4",
        "FA 5": "Zn_powder",
        "FA 6": "FeSO4",
        "FA 7": "FeCl3",
        "FA 8": "CuSO4",
    },
    unknownFAs: ["FA 6", "FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Question 1 – Back-Titration (CaCO₃ content of limestone)",
            marks: 17,
            context: `Limestone contains CaCO₃. A known excess of HCl dissolves the CaCO₃; the remaining HCl is titrated with NaOH.
CaCO₃(s) + 2HCl(aq) → CaCl₂(aq) + CO₂(g) + H₂O(l)
HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)

FA 1 = 1.000 mol dm⁻³ HCl (exactly 50.0 cm³ used)
FA 2 = 0.500 mol dm⁻³ NaOH
FA 3 = limestone sample (impure CaCO₃)
Indicator: methyl orange`,
            parts: [
                { id: "Q1a", label: "(a) Preparation", marks: 2,
                  instruction: "Weigh approximately 2.50 g FA 3. Add to 50.0 cm³ FA 1 in a beaker. Heat gently until no further effervescence. Cool. Transfer quantitatively to 250 cm³ volumetric flask; make up to mark with distilled water. Stopper and mix." },
                { id: "Q1b", label: "(b) Titration", marks: 7,
                  instruction: "Pipette 25.0 cm³ aliquots from the flask into conical flasks. Add methyl orange indicator. Titrate each aliquot with FA 2 (burette). Record all burette readings for rough and accurate titrations." },
                { id: "Q1c", label: "(c) Mean titre", marks: 1,
                  instruction: "Calculate mean titre of FA 2.",
                  calculationGuide: "Average of consistent titres ±0.10 cm³" },
                { id: "Q1d", label: "(d)(i) n(NaOH)", marks: 1,
                  instruction: "Calculate n(NaOH) in the mean titre.",
                  calculationGuide: "n(NaOH) = 0.500 × titre/1000" },
                { id: "Q1e", label: "(d)(ii) n(HCl) excess in aliquot", marks: 1,
                  instruction: "Calculate n(HCl) unreacted in the 25.0 cm³ aliquot.",
                  calculationGuide: "n(HCl) excess = n(NaOH) (1:1)" },
                { id: "Q1f", label: "(d)(iii) n(HCl) reacted with CaCO₃", marks: 1,
                  instruction: "Calculate n(HCl) that reacted with CaCO₃ in the 250 cm³ flask.",
                  calculationGuide: "n(HCl) total = 1.000×0.0500 = 0.0500. n(HCl) excess in whole flask = n(aliquot excess)×10. n(HCl) reacted = total − excess." },
                { id: "Q1g", label: "(d)(iv) % CaCO₃", marks: 2,
                  instruction: "Calculate the percentage by mass of CaCO₃ in the limestone sample. (Mr CaCO₃ = 100.1)",
                  calculationGuide: "n(CaCO₃) = ½n(HCl reacted). mass CaCO₃ = n×100.1. % = mass/sample×100." },
                { id: "Q1h", label: "(e) Source of error", marks: 2,
                  instruction: "State one source of error in this experiment and explain how it would affect the calculated % CaCO₃.",
                  answerKey: "Not all solution transferred to volumetric flask → n(HCl) remaining appears higher → n(CaCO₃) calculated lower → % CaCO₃ appears lower." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Question 2 – Enthalpy of Reaction (Zn + H₂SO₄)",
            marks: 10,
            context: `Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g)

FA 4 = 1.00 mol dm⁻³ H₂SO₄
FA 5 = zinc powder`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp", marks: 3,
                  instruction: "Đo 50.0 cm³ FA 4 vào ly polystyrene. Cân ~0.65 g FA 5. Ghi nhiệt độ ban đầu. Thêm FA 5, khuấy liên tục. Ghi nhiệt độ tối đa." },
                { id: "Q2b", label: "(b)(i) q", marks: 1,
                  instruction: "Tính năng lượng nhiệt sản xuất.",
                  calculationGuide: "q = 50 × 4.18 × ΔT" },
                { id: "Q2c", label: "(b)(ii) Chất hạn chế", marks: 1,
                  instruction: "Xác định chất phản ứng nào hạn chế. (Ar Zn = 65.4; n(H₂SO₄) = 0.050 mol)",
                  answerKey: "n(Zn) = khối lượng/65.4 ≈ 0.010 mol. Zn hạn chế." },
                { id: "Q2d", label: "(b)(iii) ΔH", marks: 2,
                  instruction: "Tính ΔH trong kJ mol⁻¹.",
                  calculationGuide: "ΔH = −q / (1000 × n(Zn))" },
                { id: "Q2e", label: "(c) Luật Hess", marks: 3,
                  instruction: "Enthalpy tiêu chuẩn hình thành ZnSO₄(aq) có thể xác định qua Luật Hess. Mô tả thí nghiệm thêm cần và chu trình tính toán.",
                  answerKey: "Đo ΔH cho: (i) Zn+H₂SO₄(aq)→ZnSO₄(aq)+H₂. (ii) H₂+½O₂→H₂O. (iii) Zn+½O₂→ZnO. Áp dụng Luật Hess với dữ liệu enthalpy tiêu chuẩn cho." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Cation: Fe²⁺, Fe³⁺, Cu²⁺)",
            marks: 13,
            context: `FA 6, FA 7 và FA 8 mỗi cái chứa cation: Fe²⁺, Fe³⁺ hoặc Cu²⁺.
Thực hiện thử nghiệm sử dụng NaOH, NH₃(aq) và KMnO₄ axit hóa.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm", marks: 6,
                  instruction: "Thử nghiệm 1: thêm NaOH(aq) giọt giọt sau đó dư. Thử nghiệm 2: thêm NH₃(aq) giọt giọt sau đó dư. Thử nghiệm 3: thêm KMnO₄ axit hóa. Ghi tất cả quan sát trong bảng cho mỗi FA." },
                { id: "Q3b", label: "(b) Xác định cation", marks: 3,
                  instruction: "Sử dụng quan sát để xác định cation trong FA 6, FA 7 và FA 8.",
                  answerKey: "Fe²⁺: kết tủa xanh (NaOH/NH₃), chuyển nâu trong không khí; làm mất màu KMnO₄. Fe³⁺: kết tủa đỏ-nâu (cả hai); không phản ứng với KMnO₄. Cu²⁺: kết tủa xanh nhạt (NaOH), tan trong dư NH₃ (xanh sâu)." },
                { id: "Q3c", label: "(c) Oxy hóa Fe²⁺", marks: 2,
                  instruction: "Viết phương trình ion cho oxy hóa Fe²⁺ thành Fe³⁺ bởi KMnO₄ axit hóa.",
                  answerKey: "MnO₄⁻(aq) + 5Fe²⁺(aq) + 8H⁺(aq) → Mn²⁺(aq) + 5Fe³⁺(aq) + 4H₂O(l)" },
                { id: "Q3d", label: "(d) Thử nghiệm xác nhận cho Cu²⁺", marks: 2,
                  instruction: "Mô tả thử nghiệm để xác nhận Cu²⁺ hiện diện, ngoài thử nghiệm NaOH. Nêu quan sát mong đợi.",
                  answerKey: "Thêm dư NH₃(aq). Kết tủa xanh nhạt tan cho dung dịch xanh sâu (phức hợp tetraamminecopper(II), [Cu(NH₃)₄]²⁺)." },
            ],
        },
    ],
},

// Bài thi 11–20: Bài thi luyện tập thêm ngắn gọn
...[
    {
        id: "p11", title: "Bài thi Luyện tập I – Công thức Alum & Thử nghiệm Ion",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "potassium_alum_hydrated", "FA 2": "Na2CO3", "FA 3": "HCl", "FA 4": "FeCl3" },
        unknownFAs: ["FA 4"],
        q1title: "Câu hỏi 1 – Nước Tinh thể (Iron(II) Sulfate)",
        q1context: "Mẫu iron(II) sulfate hydrated mất nước khi nung. Xác định giá trị x trong FeSO₄·xH₂O.\nFA 1 là chất rắn tinh thể hydrated.",
        q1marks: 11,
        q2title: "Câu hỏi 2 – Chuẩn độ Axit–Bazơ (Na₂CO₃ + HCl)",
        q2context: "Na₂CO₃(aq) + 2HCl(aq) → 2NaCl(aq) + CO₂(g) + H₂O(l)\nFA 2 = dung dịch sodium carbonate 0.100 mol dm⁻³; FA 3 = axit hydrochloric (nồng độ không biết); chỉ thị: methyl orange",
        q2marks: 16,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Xác định Ion Hỗn hợp)",
        q3context: "FA 4 là dung dịch nước không biết có thể chứa nhiều ion.\nThực hiện thử nghiệm hệ thống để xác định tất cả cation và anion hiện diện.",
        q3marks: 13,
    },
    {
        id: "p12", title: "Bài thi Luyện tập J – Tốc độ vs Nhiệt độ & Enthalpy",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "Na2S2O3", "FA 2": "HCl", "FA 3": "HCl", "FA 4": "NaOH", "FA 5": "KBr", "FA 6": "Na2SO3" },
        unknownFAs: ["FA 5", "FA 6"],
        q1title: "Câu hỏi 1 – Đồng hồ Thiosulfate (Thay đổi Nhiệt độ, 5 điểm)",
        q1context: "Giữ [Na₂S₂O₃] và [HCl] không đổi. Thay đổi nhiệt độ từ 15–55 °C theo bước 10 °C.\nFA 1 = dung dịch thiosulfate 0.10 mol dm⁻³; FA 2 = dung dịch axit 2.00 mol dm⁻³",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Trung hòa (Axit Yếu)",
        q2context: "CH₃COOH(aq) + NaOH(aq) → CH₃COONa(aq) + H₂O(l)\nFA 3 = dung dịch axit yếu 2.00 mol dm⁻³; FA 4 = dung dịch kiềm 2.00 mol dm⁻³",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Halide + Anion Lưu huỳnh)",
        q3context: "FA 5 và FA 6 là dung dịch nước mỗi cái chứa anion.\nFA 5 chứa anion halide; FA 6 chứa anion chứa lưu huỳnh.\nSử dụng thuốc thử phù hợp để xác định mỗi anion.",
        q3marks: 13,
    },
    {
        id: "p13", title: "Bài thi Luyện tập K – Chuẩn độ Iodometric (Xem lại)",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "Na2S2O3_titrant", "FA 2": "KI", "FA 3": "KI", "FA 4": "H2SO4", "FA 5": "starch", "FA 6": "CuSO4", "FA 7": "Zn", "FA 8": "CuSO4", "FA 9": "FeSO4", "FA 10": "FeCl3" },
        unknownFAs: ["FA 8", "FA 9", "FA 10"],
        q1title: "Câu hỏi 1 – Chuẩn độ Iodometric (Xác định tinh khiết KIO₃)",
        q1context: "KIO₃ oxy hóa I⁻ trong axit: IO₃⁻ + 5I⁻ + 6H⁺ → 3I₂ + 3H₂O. Iodine được chuẩn độ với sodium thiosulfate.\nFA 1 = dung dịch sodium thiosulfate; FA 2 = mẫu potassium iodate không tinh khiết; FA 3 = dung dịch potassium iodide; FA 4 = axit sulfuric loãng; FA 5 = dung dịch chỉ thị",
        q1marks: 16,
        q2title: "Câu hỏi 2 – Enthalpy Thay thế (Fe + CuSO₄)",
        q2context: "Fe(s) + CuSO₄(aq) → Cu(s) + FeSO₄(aq)\nFA 6 = dung dịch muối kim loại chuyển tiếp; FA 7 = bột kim loại",
        q2marks: 11,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Ion Kim loại Chuyển tiếp)",
        q3context: "FA 8, FA 9 và FA 10 là dung dịch nước mỗi cái chứa cation kim loại chuyển tiếp.\nCation trong mỗi là một: Cu²⁺, Fe²⁺, Fe³⁺, Mn²⁺, Cr³⁺.\nThực hiện thử nghiệm hệ thống để xác định cation trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p14", title: "Bài thi Luyện tập L – Gravimetric & Enthalpy Đốt cháy",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "CuSO4", "FA 2": "BaCl2", "FA 3": "HCl", "FA 4": "Na2CO3", "FA 5": "KNO3", "FA 6": "NaCl" },
        unknownFAs: ["FA 4", "FA 5", "FA 6"],
        q1title: "Câu hỏi 1 – Phân tích Gravimetric (Kết tủa BaSO₄)",
        q1context: "SO₄²⁻(aq) + Ba²⁺(aq) → BaSO₄(s)\nFA 1 = dung dịch chứa sulfate (nồng độ không biết); FA 2 = dung dịch thuốc thử kết tủa",
        q1marks: 11,
        q2title: "Câu hỏi 2 – Enthalpy Đốt cháy (Ethanol)",
        q2context: "CH₃CH₂OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l)\nFA 3 = nhiên liệu lỏng; sử dụng đèn spirit và calorimeter (lon đồng + 200 cm³ nước)",
        q2marks: 16,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Carbonate, Nitrate, Sulfate, Chloride)",
        q3context: "FA 4, FA 5 và FA 6 là dung dịch nước.\nMỗi dung dịch chứa một hoặc hai anion từ những anion sau: CO₃²⁻, NO₃⁻, SO₄²⁻, Cl⁻.\nThực hiện thử nghiệm hệ thống để xác định tất cả anion hiện diện trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p15", title: "Bài thi Luyện tập M – Nghiên cứu Tốc độ Toàn diện",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "Na2S2O3", "FA 2": "HCl", "FA 3": "KNO3", "FA 4": "CaCl2", "FA 5": "BaCl2", "FA 6": "CaCl2" },
        unknownFAs: ["FA 4", "FA 5", "FA 6"],
        q1title: "Câu hỏi 1 – Đồng hồ Thiosulfate (Ma trận Nồng độ + Nhiệt độ)",
        q1context: "Bộ đầu tiên: thay đổi [Na₂S₂O₃] tại 25 °C. Bộ thứ hai: thay đổi nhiệt độ tại [Na₂S₂O₃] cố định.\nFA 1 = dung dịch thiosulfate; FA 2 = dung dịch axit",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Tan",
        q2context: "Chất rắn ion tan phóng nhiệt: chất rắn → cation(aq) + anion(aq), ΔH = +ve\nFA 3 là chất rắn ion. Xác định ΔH tan.",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Cation Nhóm 2)",
        q3context: "FA 4, FA 5 và FA 6 mỗi cái chứa cation Nhóm 2: Ca²⁺, Sr²⁺ hoặc Ba²⁺.\nSử dụng NaOH(aq), NH₃(aq), H₂SO₄ loãng và thử nghiệm ngọn lửa để xác định cation trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p16", title: "Bài thi Luyện tập N – Chuẩn độ KMnO₄ & Định tính",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "KMnO4_acid", "FA 2": "oxalic_acid", "FA 3": "H2SO4", "FA 4": "H2SO4", "FA 5": "Mg_ribbon", "FA 6": "CuSO4", "FA 7": "FeCl3", "FA 8": "Zn" },
        unknownFAs: ["FA 6", "FA 7", "FA 8"],
        q1title: "Câu hỏi 1 – Chuẩn độ KMnO₄ vs Axit Oxalic",
        q1context: "2KMnO₄(aq) + 5H₂C₂O₄(aq) + 3H₂SO₄(aq) → 2MnSO₄(aq) + K₂SO₄(aq) + 10CO₂(g) + 8H₂O(l)\nFA 1 = dung dịch potassium manganate(VII); FA 2 = dung dịch axit dicarboxylic (nồng độ không biết); FA 3 = axit sulfuric loãng\nLàm ấm bình đến ~60 °C trước khi chuẩn độ (phản ứng chậm ở nhiệt độ phòng).",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Phản ứng (Mg + H₂SO₄)",
        q2context: "Mg(s) + H₂SO₄(aq) → MgSO₄(aq) + H₂(g)\nFA 4 = dung dịch axit; FA 5 = kim loại dạng dải",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Kim loại Chuyển tiếp + Anion)",
        q3context: "FA 6, FA 7 và FA 8 là dung dịch nước mỗi cái chứa cation kim loại chuyển tiếp và anion.\nThực hiện thử nghiệm hệ thống để xác định cation và anion trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p17", title: "Bài thi Luyện tập O – Chuẩn độ Na₂CO₃ & QA Halide",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "Na2CO3", "FA 2": "HCl", "FA 3": "CuSO4", "FA 4": "Mg_powder", "FA 5": "NaCl", "FA 6": "KBr", "FA 7": "KI" },
        unknownFAs: ["FA 5", "FA 6", "FA 7"],
        q1title: "Câu hỏi 1 – Chuẩn độ Axit-Bazơ (Na₂CO₃ vs HCl, hai giai đoạn)",
        q1context: "Điểm cuối đầu tiên (phenolphthalein): Na₂CO₃ + HCl → NaHCO₃ + NaCl\nĐiểm cuối thứ hai (methyl orange): NaHCO₃ + HCl → NaCl + CO₂ + H₂O\nFA 1 = dung dịch carbonate; FA 2 = dung dịch axit (nồng độ không biết)",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Thay thế (Mg + CuSO₄, mở rộng)",
        q2context: "Mg(s) + CuSO₄(aq) → Cu(s) + MgSO₄(aq)\nLặp lại thí nghiệm 3 lần với khối lượng Mg khác nhau. Vẽ đồ thị ΔT vs khối lượng Mg.\nFA 3 = dung dịch muối kim loại chuyển tiếp; FA 4 = bột kim loại phản ứng",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Cặp Halide + Anion Lưu huỳnh)",
        q3context: "FA 5, FA 6 và FA 7 là dung dịch nước. Mỗi dung dịch chứa anion halide và anion chứa lưu huỳnh.\nThiết kế và thực hiện thử nghiệm để xác định cả hai anion trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p18", title: "Bài thi Luyện tập P – Alum Xem lại & QA Toàn diện",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "potassium_alum_hydrated", "FA 2": "Na2S2O3_titrant", "FA 3": "H2O2", "FA 4": "KI", "FA 5": "starch", "FA 6": "CaCl2", "FA 7": "CuSO4", "FA 8": "NaCl", "FA 9": "NH4Cl" },
        unknownFAs: ["FA 6", "FA 7", "FA 8", "FA 9"],
        q1title: "Câu hỏi 1 – Nước Tinh thể",
        q1context: "Muối hydrated mất nước khi nung: muối·nH₂O(s) → muối khan(s) + nH₂O(g)\nFA 1 là chất rắn tinh thể hydrated trắng. Xác định giá trị n.",
        q1marks: 11,
        q2title: "Câu hỏi 2 – Chuẩn độ Iodometric",
        q2context: "Tác nhân oxy hóa phản ứng với KI để giải phóng I₂, được chuẩn độ với Na₂S₂O₃.\nFA 2 = dung dịch sodium thiosulfate; FA 3 = dung dịch tác nhân oxy hóa (không biết); FA 4 = dung dịch potassium iodide; FA 5 = dung dịch chỉ thị",
        q2marks: 16,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Cation s-block và p-block)",
        q3context: "FA 6, FA 7, FA 8 và FA 9 là dung dịch nước mỗi cái chứa cation.\nCation trong mỗi là một: Al³⁺, Zn²⁺, Mg²⁺, Ca²⁺, NH₄⁺, Cu²⁺.\nSử dụng thử nghiệm hệ thống với NaOH(aq) và NH₃(aq) để xác định cation trong mỗi dung dịch.",
        q3marks: 13,
    },
    {
        id: "p19", title: "Bài thi Luyện tập Q – Định lượng Hỗn hợp & QA",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "Na2S2O3", "FA 2": "HCl", "FA 3": "CuSO4", "FA 4": "Mg_powder", "FA 5": "CuSO4" },
        unknownFAs: ["FA 5"],
        q1title: "Câu hỏi 1 – Đồng hồ Thiosulfate (Chuỗi Nồng độ 6 Điểm)",
        q1context: "Nghiên cứu toàn diện: thay đổi thể tích thiosulfate từ 5.00 đến 30.00 cm³, giữ thể tích tổng = 35 cm³ (thêm nước cất). Sử dụng 5.0 cm³ axit mỗi lần.\nFA 1 = dung dịch thiosulfate; FA 2 = dung dịch axit",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Thay thế (calorimeter polystyrene)",
        q2context: "Nghiên cứu định lượng toàn diện ΔH sử dụng kỹ thuật cải tiến với đồ thị nhiệt độ-thời gian.\nFA 3 = dung dịch muối kim loại; FA 4 = bột kim loại phản ứng hơn",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Xác định Ion Hỗn hợp)",
        q3context: "FA 5 là dung dịch nước không biết chứa ba hoặc nhiều ion.\nIon hiện diện từ nhóm sau: NH₄⁺, Fe²⁺, Cu²⁺, Cl⁻, Br⁻, SO₄²⁻.\nThực hiện thử nghiệm để xác định tất cả ion hiện diện.",
        q3marks: 13,
    },
    {
        id: "p20", title: "Bài thi Luyện tập R – Chuẩn độ Redox & Toàn diện",
        subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1 – Luyện tập",
        time: "2 giờ", marks: 40,
        faMap: { "FA 1": "KMnO4_acid", "FA 2": "FeSO4", "FA 3": "NaOH", "FA 4": "HCl", "FA 5": "CuSO4" },
        unknownFAs: ["FA 5"],
        q1title: "Câu hỏi 1 – Chuẩn độ Redox (KMnO₄ vs Fe²⁺, xác định tinh khiết)",
        q1context: "MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O\nFA 1 = dung dịch potassium manganate(VII); FA 2 = muối iron(II) hydrated không tinh khiết tan trong axit loãng",
        q1marks: 17,
        q2title: "Câu hỏi 2 – Enthalpy Trung hòa",
        q2context: "Kiềm mạnh + axit mạnh → muối + nước\nFA 3 = dung dịch kiềm; FA 4 = dung dịch axit",
        q2marks: 10,
        q3title: "Câu hỏi 3 – Phân tích Định tính (Không biết Hoàn toàn)",
        q3context: "FA 5 là dung dịch nước không biết có thể chứa đến bốn ion.\nBạn có quyền truy cập: NaOH(aq), NH₃(aq), BaCl₂(aq), AgNO₃(aq), HCl loãng, KMnO₄ axit hóa.\nThực hiện thử nghiệm hệ thống để xác định tất cả cation và anion hiện diện.",
        q3marks: 13,
    },
].map(p => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    time: p.time,
    marks: p.marks,
    faMap: p.faMap ?? {},
    unknownFAs: p.unknownFAs ?? [],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: p.q1title, marks: p.q1marks,
            context: p.q1context,
            parts: [
                { id: "Q1a", label: "(a) Method & Results table", marks: Math.ceil(p.q1marks * 0.47),
                  instruction: "Read through the whole method. Prepare a suitable results table. Carry out the experiment as described. Record all raw data with appropriate precision and units.",
                  hint: "Show precision of apparatus in recorded data (e.g. burette to 0.05 cm³, balance to 0.01 g, thermometer to 0.5 °C)." },
                { id: "Q1b", label: "(b) Calculations", marks: Math.floor(p.q1marks * 0.30),
                  instruction: "Show all working. Give answers to an appropriate number of significant figures with correct units.",
                  calculationGuide: "Check each step: mol = conc × vol/1000; Mr calculations; percentage calculations as required." },
                { id: "Q1c", label: "(c) Evaluation & error analysis", marks: Math.floor(p.q1marks * 0.23),
                  instruction: "Calculate the percentage uncertainty in the key measurement. Identify one source of systematic error and explain how it affects the result.",
                  answerKey: "% uncertainty = (absolute uncertainty / measured value) × 100. Systematic error: consider incomplete reaction, heat loss, indicator error, or apparatus precision." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: p.q2title, marks: p.q2marks,
            context: p.q2context,
            parts: [
                { id: "Q2a", label: "(a) Method & Results", marks: 3,
                  instruction: "Carry out the experiment. Record all masses and temperatures with appropriate precision. Show the precision of the apparatus used.",
                  hint: "Temperature to nearest 0.5 °C; balance to 2 d.p." },
                { id: "Q2b", label: "(b) Calculations: q and ΔH", marks: 4,
                  instruction: "Calculate q = mcΔT (J). Identify the limiting reagent. Calculate ΔH in kJ mol⁻¹ with correct sign.",
                  calculationGuide: "q = mass × 4.18 × ΔT; ΔH = ±q/(1000 × n(limiting reactant))" },
                { id: "Q2c", label: "(c) Accuracy & improvement", marks: 3,
                  instruction: "Explain why your value may differ from the true value of ΔH. Describe a method improvement to reduce heat loss error.",
                  answerKey: "Heat losses to surroundings and calorimeter reduce ΔT below true value. Plot temperature vs time, extrapolate to time of mixing to obtain true ΔT_max." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: p.q3title, marks: p.q3marks,
            context: p.q3context,
            parts: [
                { id: "Q3a", label: "(a) Systematic tests", marks: 6,
                  instruction: "Carry out appropriate tests using the reagents available. Record ALL observations (colour changes, precipitate formation, gas evolution) in a clearly organised table. Where no change is observed, write 'no change'." },
                { id: "Q3b", label: "(b) Identify ions", marks: 4,
                  instruction: "Sử dụng quan sát để xác định ion hiện diện trong mỗi dung dịch. Cho công thức mỗi ion xác định và biện minh từ quan sát.",
                  answerKey: "Tham khảo ghi chú Phân tích Định tính. Khớp quan sát với kết quả mong đợi: màu kết tủa + tan trong dư NaOH/NH₃ xác định cation; thử nghiệm BaCl₂, AgNO₃ xác định anion." },
                { id: "Q3c", label: "(c) Phương trình ion", marks: 2,
                  instruction: "Viết phương trình ion (với ký hiệu trạng thái) cho hai phản ứng bạn quan sát.",
                  answerKey: "Chọn hai quan sát rõ ràng và viết phương trình ion cân bằng với ký hiệu trạng thái (aq), (s), (g), (l)." },
                { id: "Q3d", label: "(d) Thử nghiệm thêm", marks: 1,
                  instruction: "Đề xuất một thử nghiệm thêm để xác nhận danh tính một ion. Nêu quan sát mong đợi.",
                  answerKey: "Chọn bất kỳ ion nào xác định và đề xuất thử nghiệm xác nhận chưa thực hiện. ví dụ thử nghiệm ngọn lửa cho cation Nhóm 1/2; KSCN cho Fe³⁺; dư NH₃ cho Cu²⁺." },
            ],
        },
    ],
})),

// ─── Bài thi p_m21 ── February / March 2021 (thực) ─────────────────────────────
{
    id: "p_m21",
    title: "9701/33 February/March 2021",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "H2SO4",
        "FA 2": "NaHCO3",
        "FA 3": "NaHCO3_aq",
        "FA 4": "NaHCO3",
        "FA 5": "Na2CO3",
        "FA 6": "NH4Cl_solid",
        "FA 7": "NH4I",
        "FA 8": "BaCl2",
    },
    unknownFAs: ["FA 2", "FA 3", "FA 4", "FA 6", "FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Chuẩn độ để Xác định Kim loại Nhóm 1",
            marks: 16,
            context: `Kim loại Nhóm 1 M hình thành muối hydrogencarbonate MHCO₃. Bạn sẽ xác định khối lượng công thức tương đối, Mr, của MHCO₃ và do đó xác định M.

FA 1 = 0.0550 mol dm⁻³ axit sulfuric, H₂SO₄
FA 2 = chất rắn MHCO₃ (hydrogencarbonate kim loại Nhóm 1; không biết)
FA 3 = dung dịch chuẩn bị bằng cách hòa tan FA 2 trong nước cất và bổ sung đến 250 cm³
Chỉ thị: bromophenol blue

Phản ứng: 2MHCO₃(aq) + H₂SO₄(aq) → M₂SO₄(aq) + 2H₂O(l) + 2CO₂(g)`,
            parts: [
                { id: "Q1a", label: "(a)(i) Phương pháp & Bảng Kết quả", marks: 7,
                  instruction: "Cân ~2.0 g FA 2. Hòa tan hoàn toàn trong nước cất, chuyển đến bình định mức 250 cm³, bổ sung đến dấu với nước cất → FA 3. Điền burette với FA 1 (H₂SO₄). Pipet 25.0 cm³ FA 3 vào bình nón; thêm 2–3 giọt bromophenol blue. Thực hiện chuẩn độ thô sau đó ít nhất hai chuẩn độ chính xác. Ghi tất cả lần đọc burette đến 0.05 cm³ trong bảng phù hợp.",
                  hint: "Điểm cuối: xanh/xanh lục (MHCO₃ kiềm) → vàng (axit dư). Rửa và điền burette cẩn thận." },
                { id: "Q1b", label: "(a)(ii) Titre trung bình", marks: 1,
                  instruction: "Tính titre trung bình phù hợp từ kết quả chính xác nhất quán. Hiển thị tính toán.",
                  calculationGuide: "Chọn titre trong ±0.10 cm³. Trung bình đến 0.01 cm³." },
                { id: "Q1c", label: "(b)(i) n(H₂SO₄)", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, H₂SO₄ trong thể tích titre trung bình FA 1.",
                  calculationGuide: "n(H₂SO₄) = 0.0550 × (titre trung bình / 1000)" },
                { id: "Q1d", label: "(b)(ii) n(MHCO₃) trong 25.0 cm³", marks: 1,
                  instruction: "Sử dụng phương trình để tìm lượng, tính bằng mol, MHCO₃ phản ứng với H₂SO₄ trong (b)(i). (2MHCO₃ : 1H₂SO₄)",
                  calculationGuide: "n(MHCO₃) = 2 × n(H₂SO₄)" },
                { id: "Q1e", label: "(b)(iii) n(MHCO₃) trong 250 cm³", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, MHCO₃ trong dung dịch 250 cm³ đầy đủ.",
                  calculationGuide: "n(MHCO₃) trong 250 cm³ = n(MHCO₃) trong 25 cm³ × 10" },
                { id: "Q1f", label: "(b)(iv) Mr của MHCO₃", marks: 1,
                  instruction: "Tính khối lượng công thức tương đối, Mr, của MHCO₃. (Sử dụng khối lượng FA 2 ghi lại.)",
                  calculationGuide: "Mr = khối lượng FA 2 / n(MHCO₃) trong 250 cm³" },
                { id: "Q1g", label: "(b)(v) Xác định M và MHCO₃", marks: 1,
                  instruction: "Sử dụng Mr để xác định M (kim loại Nhóm 1) và nêu công thức MHCO₃. Hiển thị lý lẽ. Khối lượng nguyên tử tương đối: Li=6.9, Na=23.0, K=39.1, Rb=85.5, Cs=132.9. (Mr MHCO₃ = Ar(M) + 1 + 12 + 48 = Ar(M) + 61)",
                  answerKey: "MHCO₃ có Mr = Ar(M) + 61. Nếu M = Na: Mr = 23+61 = 84. Nếu M = K: Mr = 39.1+61 = 100.1. Xác định M từ Mr tính toán." },
                { id: "Q1h", label: "(c)(i) Phần trăm lỗi trong khối lượng", marks: 1,
                  instruction: "Không chắc chắn trong lần đọc cân đơn là ±0.01 g. Tính phần trăm lỗi tối đa trong khối lượng FA 2 sử dụng.",
                  calculationGuide: "% lỗi = (2 × 0.01) / khối lượng FA 2 × 100" },
                { id: "Q1i", label: "(c)(ii) Độ chính xác burette vs pipette", marks: 2,
                  instruction: "Học sinh đề xuất giá trị Mr chính xác hơn thu được nếu cả FA 1 (H₂SO₄) và FA 3 (dung dịch MHCO₃) được đo sử dụng pipette. Nêu liệu điều này cải thiện độ chính xác và giải thích tại sao.",
                  answerKey: "Một phần đúng. Đo FA 3 với pipette sẽ chính xác (pipette chính xác hơn burette cho thể tích cố định). Tuy nhiên FA 1 (H₂SO₄) phải từ burette vì thể tích biến được thêm để tìm điểm cuối. Burette phù hợp cho chất chuẩn độ (FA 1); pipette phù hợp cho phần mẫu (FA 3)." },
            ],
        },
        {
            id: "Q2", type: "energetics",
            title: "Câu hỏi 2 – Phân hủy Nhiệt MHCO₃",
            marks: 12,
            context: `Hydrogencarbonate FA 4 (cùng hợp chất như FA 2) trải qua phân hủy nhiệt:
2MHCO₃(s) → M₂CO₃(s) + CO₂(g) + H₂O(g)

Chất dư sau nung là FA 5 (carbonate M₂CO₃).

FA 4 = chất rắn MHCO₃ (cùng như FA 2)
FA 5 = chất dư (carbonate kim loại M₂CO₃) sau nung FA 4`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp & Bảng Kết quả", marks: 4,
                  instruction: "Cân bình nung sạch khô với nắp. Thêm khoảng 2.0 g FA 4. Cân lại bình nung + nắp + FA 4. Nung mạnh 5 phút (nắp trên). Làm mát hoàn toàn (ít nhất 5 phút). Cân lại. Nung lại 3 phút. Làm mát. Cân lại. Ghi khối lượng: (I) bình nung+nắp, (II) bình nung+nắp+FA 4, (III) sau nung 1, (IV) sau nung 2.",
                  hint: "Hai chu kỳ nung đảm bảo khối lượng không đổi. Khối lượng(IV)−Khối lượng(I) = chất dư. Khối lượng(II)−Khối lượng(IV) = mất khối lượng." },
                { id: "Q2b", label: "(b)(i) Khối lượng FA 4 và mất khối lượng", marks: 1,
                  instruction: "Tính khối lượng FA 4 sử dụng và mất khối lượng tổng khi nung.",
                  calculationGuide: "khối lượng FA 4 = (II) − (I); mất khối lượng = (II) − (IV)" },
                { id: "Q2c", label: "(b)(ii) n(CO₂) và n(H₂O) tiến triển", marks: 1,
                  instruction: "Từ tỷ lệ 2MHCO₃ → M₂CO₃ + CO₂ + H₂O, mất khối lượng = khối lượng CO₂ + khối lượng H₂O mỗi 2 mol MHCO₃. Sử dụng mất khối lượng để tính n(MHCO₃). (Mr CO₂ = 44.0; Mr H₂O = 18.0; kết hợp = 62.0 mỗi 2 mol MHCO₃).",
                  calculationGuide: "n(MHCO₃) = (2 × mất khối lượng) / 62.0" },
                { id: "Q2d", label: "(b)(iii) Mr MHCO₃ từ phương pháp nhiệt", marks: 1,
                  instruction: "Tính Mr MHCO₃ sử dụng dữ liệu phân hủy nhiệt.",
                  calculationGuide: "Mr = khối lượng FA 4 / n(MHCO₃)" },
                { id: "Q2e", label: "(c) Thử nghiệm trên FA 5 với HCl loãng", marks: 2,
                  instruction: "Thêm lượng nhỏ FA 5 (chất dư M₂CO₃) vào ống thử. Thêm HCl loãng (độ sâu 1 cm). Ghi quan sát.",
                  answerKey: "Sủi bọt mạnh. Khí không màu, không mùi tiến triển. Làm nước vôi đục — xác nhận CO₂. M₂CO₃(s) + 2HCl(aq) → 2MCl(aq) + H₂O(l) + CO₂(g). Xác nhận anion carbonate CO₃²⁻ trong chất dư." },
                { id: "Q2f", label: "(d) Xác định M từ cả hai phương pháp", marks: 1,
                  instruction: "So sánh giá trị Mr từ Q1 (phương pháp chuẩn độ) và Q2 (phương pháp nhiệt). Xác định M và nêu liệu hai giá trị nhất quán.",
                  answerKey: "Cả hai giá trị Mr nên xác định kim loại Nhóm 1 giống nhau (ví dụ Mr ≈ 84 → M = Na; Mr ≈ 100 → M = K). Bình luận về thỏa thuận/không thỏa thuận và nguồn lỗi trong mỗi phương pháp." },
                { id: "Q2g", label: "(e) Đánh giá phương pháp", marks: 2,
                  instruction: "Đề xuất phương pháp nào (chuẩn độ trong Q1 hoặc phân hủy nhiệt trong Q2) cho giá trị Mr chính xác hơn. Cho lý do dựa trên nguồn lỗi trong mỗi phương pháp.",
                  answerKey: "Phương pháp chuẩn độ: lỗi chính là cân (% lỗi trong khối lượng). Phương pháp nhiệt: lỗi chính là phân hủy không hoàn toàn hoặc chất dư hút ẩm. Chuẩn độ có thể chính xác hơn nếu lần đọc burette chính xác. Chấp nhận bất kỳ so sánh hợp lý nào." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Muối Ammonium và BaCl₂)",
            marks: 12,
            context: `FA 6 là chất rắn. FA 7 và FA 8 là dung dịch nước.

Thuốc thử có sẵn: KMnO₄ axit hóa, dung dịch tinh bột, AgNO₃, NH₃(aq), NaOH(aq), nhôm lá, H₂SO₄ loãng, nước cất, chỉ thị bromophenol blue, nước vôi.

Sử dụng độ sâu 1 cm dung dịch cho mỗi thử nghiệm trừ khi nêu khác.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm trên FA 6 (chất rắn, nung)", marks: 3,
                  instruction: "Đặt spatula nhỏ FA 6 trong ống thử khô. Nung nhẹ, sau đó mạnh. Giữ giấy litmus đỏ ẩm trong hơi trên. Ghi tất cả quan sát (màu, thay đổi vật lý, thử nghiệm khí).",
                  answerKey: "Chất rắn trắng bay hơi hoàn toàn khi nung — không chất dư màu. Vòng khói trắng/hơi nhìn thấy gần đỉnh ống. Khói trắng có mùi cay. Giấy litmus đỏ ẩm chuyển xanh (hơi NH₃ gần đỉnh), sau đó litmus xanh chuyển đỏ (hơi HCl trên). Xác nhận NH₄Cl: bay hơi với NH₃+HCl. FA 6 = NH₄Cl." },
                { id: "Q3b", label: "(b) Thử nghiệm trên FA 7 và FA 8", marks: 7,
                  instruction: "Thực hiện thử nghiệm sau. Ghi TẤT CẢ quan sát trong bảng kết quả với cột cho Thử nghiệm, FA 7, FA 8.\n\nThử nghiệm 1: Thêm 2–3 giọt KMnO₄ axit hóa, sau đó thêm 2–3 giọt dung dịch tinh bột.\nThử nghiệm 2: Thêm 2–3 giọt AgNO₃, sau đó thêm NH₃(aq) giọt giọt; ghi nếu kết tủa tan.\nThử nghiệm 3: Thêm NaOH(aq) giọt giọt ở nhiệt độ phòng (lạnh); ghi kết tủa.\nThử nghiệm 4: Thêm NaOH(aq), làm ấm nhẹ; giữ giấy litmus đỏ ẩm trong hơi.\nThử nghiệm 5: Thêm 2–3 giọt H₂SO₄ loãng; ghi quan sát.",
                  hint: "Cho Thử nghiệm 1, kết hợp KMnO₄ (oxy hóa) + tinh bột được sử dụng cùng để phát hiện I⁻. Cho Thử nghiệm 2, kết tủa vàng nhạt không tan trong NH₃ xác nhận I⁻ (AgI)." },
                { id: "Q3c", label: "(c) Xác định anion trong FA 7 và FA 8", marks: 2,
                  instruction: "Sử dụng quan sát từ (b) để xác định anion trong FA 7 và FA 8. Cho công thức mỗi anion và biện minh từ quan sát.",
                  answerKey: "FA 7 = NH₄I:\n• Thử nghiệm 1: KMnO₄ mất màu (I⁻ khử MnO₄⁻ → I₂ hình thành), tinh bột chuyển xanh đen (I₂). Anion = I⁻.\n• Thử nghiệm 2: Kết tủa vàng nhạt (AgI) không tan trong NH₃. Xác nhận I⁻.\n• Thử nghiệm 4: NH₃ tiến triển khi làm ấm (NH₄⁺). Cation = NH₄⁺.\n• Thử nghiệm 5: Không thay đổi nhìn thấy (I⁻ không bị oxy hóa bởi H₂SO₄ loãng).\n\nFA 8 = BaCl₂:\n• Thử nghiệm 2: Kết tủa trắng/curdy (AgCl) tan một phần trong NH₃ loãng. Anion = Cl⁻.\n• Thử nghiệm 3: Kết tủa trắng (Ba(OH)₂) không tan trong dư NaOH. Cation = Ba²⁺.\n• Thử nghiệm 5: Kết tủa trắng (BaSO₄) không tan trong axit. SO₄²⁻ từ H₂SO₄ kết tủa Ba²⁺." },
            ],
        },
    ],
},

// ─── Bài thi p_m22 ── February / March 2022 (thực) ─────────────────────────────
{
    id: "p_m22",
    title: "9701/33 February/March 2022",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "NaOH",
        "FA 2": "H2SO4",
        "FA 3": "Na2SO3",
        "FA 4": "I2_solution",
        "FA 5": "Na2S2O3_std",
        "FA 6": "starch",
        "FA 7": "Na2S2O3",
        "FA 8": "AlNH4SO4_aq",
    },
    unknownFAs: ["FA 7", "FA 8"],
    questions: [
        {
            id: "Q1", type: "energetics",
            title: "Câu hỏi 1 – Chuẩn độ Nhiệt (NaOH + H₂SO₄)",
            marks: 12,
            context: `Chuẩn độ nhiệt đo thay đổi nhiệt độ khi axit được thêm vào kiềm. Đồ thị nhiệt độ vs thể tích cho điểm tương đương bằng giao điểm của hai đường phù hợp nhất.

FA 1 = 1.90 mol dm⁻³ natri hydroxide, NaOH (đo 25.0 cm³ vào cốc polystyrene)
FA 2 = axit sulfuric loãng, H₂SO₄ (nồng độ không biết; trong burette)

Phản ứng: 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)   ΔH = −57.6 kJ mol⁻¹ (lý thuyết)`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & Bảng Kết quả", marks: 5,
                  instruction: "Đo chính xác 25.0 cm³ FA 1 vào cốc polystyrene trong bình 250 cm³. Ghi nhiệt độ ban đầu (T₀) đến 0.1°C. Điền burette với FA 2. Thêm 5.0 cm³ FA 2, khuấy nhẹ, ghi nhiệt độ. Lặp lại, thêm 5.0 cm³ phần đến 45.0 cm³ tổng. Ghi kết quả trong bảng: Thể tích FA 2 thêm (cm³) | Nhiệt độ (°C).",
                  hint: "Khuấy nhẹ và nhất quán giữa lần đọc. Ghi nhiệt độ ~30 s sau mỗi thêm. Giữ cốc polystyrene yên để giảm thiểu mất nhiệt." },
                { id: "Q1b", label: "(b) Đồ thị và điểm tương đương", marks: 3,
                  instruction: "Vẽ nhiệt độ (trục y) chống lại thể tích FA 2 thêm (trục x). Vẽ hai đường thẳng phù hợp nhất — một cho phần tăng (trước tương đương) và một cho phần giảm/cấp (sau tương đương). Nội suy cả hai đường và đọc thể tích FA 2 tại giao điểm — đây là thể tích tương đương, V_eq.",
                  calculationGuide: "V_eq từ đồ thị: thể tích FA 2 trung hòa chính xác 25.0 cm³ FA 1." },
                { id: "Q1c", label: "(c)(i) Nồng độ FA 2", marks: 2,
                  instruction: "Tính nồng độ FA 2 (H₂SO₄). Sử dụng: n(NaOH) = 1.90 × 25.0/1000; n(H₂SO₄) = ½ × n(NaOH); c(H₂SO₄) = n(H₂SO₄) / (V_eq/1000).",
                  calculationGuide: "c(H₂SO₄) = (1.90 × 25.0 × 10⁻³ × 0.5) / (V_eq × 10⁻³)" },
                { id: "Q1d", label: "(c)(ii) ΔH trung hòa", marks: 1,
                  instruction: "Sử dụng tăng nhiệt độ tối đa ΔT từ đồ thị để tính ΔH (kJ mol⁻¹). Giả sử khối lượng tổng = thể tích tổng × 1.00 g/cm³; nhiệt dung riêng = 4.18 J g⁻¹ K⁻¹.",
                  calculationGuide: "q = m × 4.18 × ΔT (J); n(H₂O) = n(NaOH) = 0.0475 mol; ΔH = −q / (1000 × n(H₂O)) kJ mol⁻¹" },
                { id: "Q1e", label: "(d) % lỗi và giải thích", marks: 1,
                  instruction: "Tính phần trăm khác biệt giữa ΔH và giá trị lý thuyết (−57.6 kJ mol⁻¹). Đề xuất một lý do tại sao giá trị thực nghiệm ít âm hơn lý thuyết.",
                  answerKey: "% khác biệt = |ΔH_exp − (−57.6)| / 57.6 × 100. Lý do ít âm hơn: mất nhiệt đến môi trường/cốc polystyrene; nhiệt hấp thụ bởi nhiệt kế; không tính nhiệt dung của cốc/nhiệt kế; nội suy không chính xác." },
            ],
        },
        {
            id: "Q2", type: "quantitative",
            title: "Câu hỏi 2 – Nước Tinh thể (Na₂SO₃·xH₂O qua Iodometry)",
            marks: 15,
            context: `Natri sulfite có thể tinh thể hóa như Na₂SO₃·xH₂O. Phản ứng với iốt là:
Na₂SO₃(aq) + I₂(aq) + H₂O(l) → Na₂SO₄(aq) + 2HI(aq)

Dư I₂ được chuẩn độ ngược với Na₂S₂O₃:
I₂(aq) + 2Na₂S₂O₃(aq) → 2NaI(aq) + Na₂S₄O₆(aq)

FA 3 = dung dịch Na₂SO₃·xH₂O (31.50 g dm⁻³; làm từ muối hydrat)
FA 4 = 0.100 mol dm⁻³ dung dịch iốt, I₂(aq)
FA 5 = 0.100 mol dm⁻³ natri thiosulfate, Na₂S₂O₃
FA 6 = dung dịch tinh bột (chỉ thị)`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp chuẩn độ & kết quả", marks: 6,
                  instruction: "Điền burette với FA 5 (Na₂S₂O₃). Pipet 25.0 cm³ FA 3 vào bình nón. Thêm 25.0 cm³ FA 4 (dung dịch I₂) từ xi lanh đo — dư I₂. Chuẩn độ ngay lập tức với FA 5. Khi dung dịch chuyển vàng nhạt, thêm ~10 giọt FA 6 (tinh bột) — xanh đen xuất hiện. Tiếp tục giọt giọt cho đến xanh đen VỪA biến mất vĩnh viễn (điểm cuối). Ghi tất cả lần đọc burette. Thực hiện ít nhất 2 chuẩn độ chính xác.",
                  hint: "I₂ oxy hóa SO₃²⁻ ngay lập tức. Chuẩn độ dư I₂ với Na₂S₂O₃. Thêm tinh bột gần điểm cuối chỉ (khi vàng nhạt) cho thay đổi màu sắc sắc nét." },
                { id: "Q2b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Tính titre trung bình phù hợp từ kết quả chính xác nhất quán. Hiển thị tính toán.",
                  calculationGuide: "Chọn titre trong ±0.10 cm³. Trung bình đến 0.01 cm³." },
                { id: "Q2c", label: "(c)(i) n(Na₂S₂O₃) trong titre trung bình", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, Na₂S₂O₃ trong thể tích titre trung bình.",
                  calculationGuide: "n(Na₂S₂O₃) = 0.100 × (titre trung bình / 1000)" },
                { id: "Q2d", label: "(c)(ii) n(I₂) tiêu thụ bởi Na₂S₂O₃", marks: 1,
                  instruction: "Tính lượng dư I₂ phản ứng với Na₂S₂O₃ trong (c)(i). (1 mol I₂ phản ứng với 2 mol Na₂S₂O₃)",
                  calculationGuide: "n(I₂) dư = ½ × n(Na₂S₂O₃)" },
                { id: "Q2e", label: "(c)(iii) n(I₂) phản ứng với Na₂SO₃", marks: 1,
                  instruction: "Tính n(I₂) phản ứng với Na₂SO₃ trong 25.0 cm³ phần mẫu. Tổng I₂ thêm = 25.0 × 0.100/1000 mol.",
                  calculationGuide: "n(I₂) phản ứng = (0.100 × 25.0/1000) − n(I₂) dư" },
                { id: "Q2f", label: "(c)(iv) n(Na₂SO₃) và khối lượng mol", marks: 2,
                  instruction: "Tính n(Na₂SO₃) trong 25.0 cm³ FA 3. (1 mol Na₂SO₃ phản ứng với 1 mol I₂). Sau đó tính khối lượng mol Na₂SO₃·xH₂O từ nồng độ (31.50 g dm⁻³) và n(Na₂SO₃) mỗi dm³.",
                  calculationGuide: "n(Na₂SO₃) = n(I₂ phản ứng); n mỗi dm³ = n mỗi 25cm³ × 40; Mr = 31.50 / n mỗi dm³" },
                { id: "Q2g", label: "(c)(v) Giá trị x", marks: 2,
                  instruction: "Tính x trong Na₂SO₃·xH₂O. (Mr Na₂SO₃ = 126.0; Mr H₂O = 18.0)",
                  calculationGuide: "x = (Mr tính toán − 126.0) / 18.0; làm tròn x đến số nguyên gần nhất" },
                { id: "Q2h", label: "(d) Vai trò Na₂CO₃", marks: 1,
                  instruction: "Học sinh đề xuất thêm Na₂CO₃ vào bình trước thêm I₂ sẽ làm chuẩn độ chính xác hơn. Giải thích tại sao Na₂CO₃ được thêm.",
                  answerKey: "Na₂CO₃ (kiềm) trung hòa HI sản xuất trong phản ứng. HI trong điều kiện axit có thể phản ứng ngược với sản phẩm Na₂SO₄ hoặc xúc tác phản ứng bên. Buffer dung dịch ở pH ~8 đảm bảo phản ứng hoàn toàn, tiến và ngăn oxy hóa SO₃²⁻ bởi O₂ hòa tan." },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Câu hỏi 3 – Phân tích Định tính (Na₂S₂O₃ và Alum)",
            marks: 13,
            context: `FA 7 và FA 8 là dung dịch nước. Mỗi chứa bộ ion khác nhau.

Thuốc thử có sẵn: HCl loãng, BaCl₂(aq), KMnO₄(aq) (axit hóa), FeCl₃(aq), NaOH(aq), NH₃(aq), AgNO₃(aq), tinh bột.

Sử dụng độ sâu 1 cm mỗi dung dịch cho mỗi thử nghiệm.`,
            parts: [
                { id: "Q3a", label: "(a) Thử nghiệm anion — FA 7 và FA 8", marks: 5,
                  instruction: "Thực hiện thử nghiệm sau trên cả FA 7 và FA 8. Ghi TẤT CẢ quan sát trong bảng kết quả.\n\nThử nghiệm 1 (anion): Thêm HCl loãng, sau đó dung dịch BaCl₂. Ghi màu kết tủa và ghi nếu tan trong HCl.\nThử nghiệm 2 (anion khử): Thêm vài giọt KMnO₄ axit hóa.\nThử nghiệm 3 (thiosulfate vs khác): Thêm vài giọt dung dịch FeCl₃. Ghi thay đổi màu.",
                  hint: "Thử nghiệm 1: BaSO₄ (trắng, không tan trong HCl) xác nhận SO₄²⁻; kết tủa vàng nhạt (BaS₂O₃) với S₂O₃²⁻ không tan trong HCl. Thử nghiệm 2: KMnO₄ mất màu bởi S₂O₃²⁻ hoặc SO₃²⁻; giữ tím cho SO₄²⁻. Thử nghiệm 3: FeCl₃ mất màu bởi S₂O₃²⁻; không thay đổi với SO₄²⁻." },
                { id: "Q3b", label: "(b)(i) Xác định anion", marks: 2,
                  instruction: "Sử dụng quan sát để xác định anion trong FA 7 và trong FA 8. Cho công thức ion và biện minh mỗi.",
                  answerKey: "FA 7 = Na₂S₂O₃: Thử nghiệm 1 → kết tủa vàng nhạt với BaCl₂/HCl (BaS₂O₃); Thử nghiệm 2 → mất màu KMnO₄ (S₂O₃²⁻ khử); Thử nghiệm 3 → mất màu FeCl₃ (xác nhận S₂O₃²⁻). Anion = S₂O₃²⁻.\n\nFA 8 = AlNH₄(SO₄)₂ (alum): Thử nghiệm 1 → kết tủa trắng BaSO₄ không tan trong HCl; Thử nghiệm 2 → KMnO₄ giữ tím (SO₄²⁻ không khử); Thử nghiệm 3 → FeCl₃ không thay đổi. Anion = SO₄²⁻." },
                { id: "Q3c", label: "(b)(ii) Thử nghiệm cation trên FA 8", marks: 4,
                  instruction: "Thực hiện thử nghiệm cation sau trên FA 8 chỉ. Ghi quan sát.\n\nThử nghiệm 4: Thêm NaOH giọt giọt vào 1 cm FA 8; ghi kết tủa. Tiếp tục thêm dư NaOH — ghi nếu kết tủa tan. Làm ấm ống và giữ giấy litmus đỏ ẩm trong hơi.\nThử nghiệm 5: Thêm NH₃(aq) giọt giọt vào 1 cm FA 8 mới; ghi kết tủa. Tiếp tục thêm dư NH₃ — ghi nếu kết tủa tan.",
                  answerKey: "Thử nghiệm 4 (NaOH): Kết tủa trắng gelatinous hình thành (Al(OH)₃). Tan trong dư NaOH → không màu [Al(OH)₄]⁻ (amphoteric). Khi làm ấm: NH₃ cay tiến triển, giấy litmus đỏ ẩm chuyển xanh (xác nhận NH₄⁺). Cation: Al³⁺ + NH₄⁺.\nThử nghiệm 5 (NH₃): Kết tủa trắng gelatinous hình thành (Al(OH)₃). Không tan trong dư NH₃. Xác nhận Al³⁺ (đối chiếu Cu²⁺ cho xanh sâu với dư NH₃)." },
                { id: "Q3d", label: "(c) Phương trình ion", marks: 2,
                  instruction: "Viết phương trình ion với ký hiệu trạng thái cho:\n(i) Al³⁺ tan trong dư NaOH.\n(ii) NH₄⁺ phản ứng với NaOH khi làm ấm.",
                  answerKey: "(i) Al(OH)₃(s) + OH⁻(aq) → [Al(OH)₄]⁻(aq)\n(ii) NH₄⁺(aq) + OH⁻(aq) → NH₃(g) + H₂O(l)" },
            ],
        },
    ],
},

// ─── Bài thi p_m23 ── February / March 2023 (thực) ─────────────────────────────
{
    id: "p_m23",
    title: "9701/33 February/March 2023",
    subtitle: "Bài thi 3 Kỹ năng Thực hành Nâng cao 1",
    time: "2 giờ",
    marks: 40,
    faMap: {
        "FA 1": "basic_zinc_carbonate",
        "FA 2": "HCl",
        "FA 3": "NaOH",
        "FA 4": "bromophenol_blue",
        "FA 5": "CuCO3",
        "FA 6": "HCl",
    },
    unknownFAs: ["FA 1", "FA 5"],
    questions: [
        {
            id: "Q1", type: "quantitative",
            title: "Câu hỏi 1 – Phân hủy Nhiệt Carbonate Kẽm Cơ bản",
            marks: 10,
            context: `Carbonate kẽm cơ bản có công thức ZnCO₃·2Zn(OH)₂·xH₂O, nơi x được xác định.

Phân hủy nhiệt: ZnCO₃·2Zn(OH)₂·xH₂O(s) → 3ZnO(s) + CO₂(g) + (x+2)H₂O(g)

FA 1 = carbonate kẽm cơ bản (chất rắn; x không biết)
Mr(ZnO) = 81.4; Mr(ZnCO₃·2Zn(OH)₂) = 324.2`,
            parts: [
                { id: "Q1a", label: "(a) Phương pháp & Bảng Kết quả", marks: 5,
                  instruction: "Cân bình nung sạch khô. Thêm khoảng 3.0 g FA 1. Cân lại. Nung mạnh 5 phút (nắp trên 2 phút đầu, sau đó tắt). Làm mát hoàn toàn (ít nhất 5 phút). Cân lại. Nung lại 3 phút, làm mát, cân lại. Ghi: (I) khối lượng bình nung, (II) bình nung + FA 1, (III) sau nung 1, (IV) sau nung 2.",
                  hint: "Nung đến khối lượng không đổi đảm bảo phân hủy hoàn toàn. ZnO trắng khi mát nhưng vàng khi nóng — điều này bình thường." },
                { id: "Q1b", label: "(b)(i) n(ZnO) trong chất dư", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, ZnO trong chất dư sau nung đến khối lượng không đổi.",
                  calculationGuide: "khối lượng chất dư = (IV) − (I); n(ZnO) = khối lượng chất dư / 81.4" },
                { id: "Q1c", label: "(b)(ii) n(ZnCO₃·2Zn(OH)₂·xH₂O)", marks: 1,
                  instruction: "Sử dụng tỷ lệ (1 mol hợp chất → 3 mol ZnO) để tìm n(hợp chất).",
                  calculationGuide: "n(hợp chất) = n(ZnO) / 3" },
                { id: "Q1d", label: "(b)(iii) Mr hợp chất", marks: 1,
                  instruction: "Tính khối lượng công thức tương đối, Mr, của ZnCO₃·2Zn(OH)₂·xH₂O.",
                  calculationGuide: "Mr = khối lượng FA 1 / n(hợp chất)" },
                { id: "Q1e", label: "(b)(iv) Giá trị x", marks: 2,
                  instruction: "Tính x. (Mr(ZnCO₃·2Zn(OH)₂) = 324.2; Mr(H₂O) = 18.0)",
                  calculationGuide: "x = (Mr − 324.2) / 18.0; làm tròn đến số nguyên gần nhất" },
            ],
        },
        {
            id: "Q2", type: "quantitative",
            title: "Câu hỏi 2 – Chuẩn độ Ngược để Xác định Mr Carbonate Kẽm Cơ bản",
            marks: 17,
            context: `3.52 g FA 1 được hòa tan trong 100 cm³ 2.00 mol dm⁻³ HCl (dư). Điều này được pha loãng đến chính xác 1.00 dm³ → dung dịch FA 2.

Phản ứng: ZnCO₃·2Zn(OH)₂·xH₂O + 6HCl → 3ZnCl₂ + CO₂ + (x+5)H₂O

FA 2 = dung dịch dư HCl (pha loãng đến 1.00 dm³) — trong bình nón (25.0 cm³ phần mẫu)
FA 3 = 0.150 mol dm⁻³ NaOH — trong burette
FA 4 = chỉ thị bromophenol blue`,
            parts: [
                { id: "Q2a", label: "(a) Phương pháp chuẩn độ & kết quả", marks: 7,
                  instruction: "Điền burette với FA 3 (NaOH). Pipet 25.0 cm³ FA 2 vào bình nón; thêm 2–3 giọt FA 4 (bromophenol blue). Thực hiện chuẩn độ thô (axit trong bình → vàng; thêm kiềm cho đến xanh lục). Sau đó thực hiện ít nhất hai chuẩn độ chính xác. Ghi tất cả lần đọc burette đến 0.05 cm³ trong bảng phù hợp.",
                  hint: "FA 2 axit (dư HCl). Chỉ thị bắt đầu vàng; điểm cuối = xanh lục (pH ≈ 4.5). Không vượt quá xanh (chuẩn độ quá). Rửa bình nón (không pipette) với nước cất giữa chuẩn độ." },
                { id: "Q2b", label: "(b) Titre trung bình", marks: 1,
                  instruction: "Tính titre trung bình phù hợp. Hiển thị tính toán.",
                  calculationGuide: "Chọn titre nhất quán trong ±0.10 cm³. Trung bình đến 0.01 cm³." },
                { id: "Q2c", label: "(c)(i) n(NaOH) trong titre trung bình", marks: 1,
                  instruction: "Tính lượng, tính bằng mol, NaOH trong titre trung bình.",
                  calculationGuide: "n(NaOH) = 0.150 × (titre trung bình / 1000)" },
                { id: "Q2d", label: "(c)(ii) n(HCl) trong 25.0 cm³ FA 2", marks: 1,
                  instruction: "Tính lượng HCl trong 25.0 cm³ FA 2. (NaOH + HCl → NaCl + H₂O, 1:1)",
                  calculationGuide: "n(HCl) trong 25 cm³ = n(NaOH)" },
                { id: "Q2e", label: "(c)(iii) n(HCl) trong 1.00 dm³ FA 2", marks: 1,
                  instruction: "Tính lượng HCl trong dung dịch 1.00 dm³ FA 2 đầy đủ.",
                  calculationGuide: "n(HCl) trong 1 dm³ = n(HCl) trong 25 cm³ × 40" },
                { id: "Q2f", label: "(c)(iv) n(HCl) phản ứng với FA 1", marks: 1,
                  instruction: "Tính lượng HCl phản ứng với FA 1. Tổng HCl = 2.00 × 0.100 = 0.200 mol.",
                  calculationGuide: "n(HCl) phản ứng = 0.200 − n(HCl) trong 1 dm³ FA 2" },
                { id: "Q2g", label: "(c)(v) n(hợp chất FA 1) và Mr", marks: 2,
                  instruction: "Sử dụng tỷ lệ (1 mol hợp chất phản ứng với 6 mol HCl) để tìm n(FA 1). Sau đó tính Mr.",
                  calculationGuide: "n(hợp chất) = n(HCl phản ứng) / 6; Mr = 3.52 / n(hợp chất)" },
                { id: "Q2h", label: "(d) Hiệu ứng nồng độ NaOH cao hơn", marks: 2,
                  instruction: "Học sinh lặp lại chuẩn độ ngược sử dụng FA 3 nồng độ cao hơn. Nêu và giải thích hiệu ứng trên Mr tính toán.",
                  answerKey: "Nồng độ cao hơn [NaOH]: cần nhiều NaOH hơn mỗi cm³ → titre nhỏ hơn để trung hòa lượng HCl giống nhau. n(NaOH) mỗi titre = c × V (c lớn hơn cho nhiều n cho V giống nhau) → n(HCl) rõ ràng trong FA 2 lớn hơn → n(HCl) phản ứng rõ ràng nhỏ hơn → n(hợp chất) rõ ràng nhỏ hơn → Mr tính toán = 3.52/n(hợp chất) lớn hơn. Hiệu ứng: Mr sẽ được tính toán lớn hơn (ước lượng quá)." },
                { id: "Q2i", label: "(e) Phần trăm lỗi trong titre", marks: 1,
                  instruction: "Không chắc chắn trong lần đọc burette là ±0.05 cm³. Titre là khác biệt của hai lần đọc. Tính phần trăm lỗi tối đa trong titre trung bình nếu titre trung bình là 18.50 cm³.",
                  calculationGuide: "% lỗi = (2 × 0.05) / 18.50 × 100 = 0.54%" },
            ],
        },
        {
            id: "Q3", type: "qualitative",
            title: "Question 3 – Qualitative Analysis (CuCO₃ and HCl)",
            marks: 13,
            context: `FA 5 is a solid. FA 6 is an aqueous solution.

Reagents available: limewater, Mg ribbon, NaOH(aq), NH₃(aq), AgNO₃(aq), Al foil, distilled water.

Use 1 cm depth of solutions for each test.`,
            parts: [
                { id: "Q3a", label: "(a) Test on FA 5 (heating)", marks: 3,
                  instruction: "Place a small spatula of FA 5 in a dry boiling tube. Connect delivery tube dipping into limewater. Heat strongly. Record all observations — note changes to the solid, limewater, and any water condensation.",
                  answerKey: "Green solid turns black on heating. Water condensation on cooler parts of tube. Limewater turns milky (CO₂ evolved). Confirms: green CuCO₃ → black CuO + CO₂ + (if water of crystallisation: water). Equation: CuCO₃(s) → CuO(s) + CO₂(g). Colour change: green → black; limewater milky." },
                { id: "Q3b", label: "(b)(i) FA 6 + Mg ribbon", marks: 2,
                  instruction: "Add 2 cm depth FA 6 to a test-tube. Add a small piece of Mg ribbon. Record observations including any gas test.",
                  answerKey: "Vigorous effervescence. Mg ribbon dissolves. Colourless gas evolved — pops with lighted splint (H₂). Confirms FA 6 contains H⁺ (acid). FA 6 is HCl. Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)." },
                { id: "Q3c", label: "(b)(ii) FA 5 + FA 6, sau đó thử nghiệm cation", marks: 5,
                  instruction: "Thêm độ sâu 2 cm FA 6 vào ống thử. Thêm spatula nhỏ FA 5. Ghi quan sát (gọi dung dịch này FA 7). Sau đó thực hiện thử nghiệm trên FA 7:\n(A) Thêm NaOH giọt giọt. Ghi kết tủa. Thêm dư NaOH.\n(B) Thêm NH₃(aq) giọt giọt. Ghi kết tủa. Thêm dư NH₃.",
                  answerKey: "FA 5 + FA 6: Chất rắn xanh tan với sủi bọt (CO₂ — nước vôi đục). Dung dịch xanh lam/thủy ngọc hình thành (CuCl₂). CuCO₃ + 2HCl → CuCl₂ + H₂O + CO₂.\n\nThử nghiệm A (NaOH): Kết tủa xanh nhạt Cu(OH)₂ hình thành. Không tan trong dư NaOH. Xác nhận Cu²⁺.\nThử nghiệm B (NH₃): Kết tủa xanh nhạt hình thành. Tan trong dư NH₃ → xanh sâu [Cu(NH₃)₄]²⁺ phức. Xác nhận Cu²⁺." },
                { id: "Q3d", label: "(c)(i) Anion trong FA 6 (thử nghiệm AgNO₃)", marks: 2,
                  instruction: "Thêm vài giọt AgNO₃ vào 1 cm FA 6. Ghi kết tủa. Sau đó thêm NH₃(aq). Ghi liệu kết tủa tan.",
                  answerKey: "Kết tủa trắng curdy hình thành (AgCl). Tan dễ dàng trong NH₃ loãng để cho [Ag(NH₃)₂]⁺ không màu. Xác nhận anion Cl⁻ trong FA 6. FA 6 là HCl." },
                { id: "Q3e", label: "(c)(ii) Phương trình ion cho Cu²⁺ + NH₃", marks: 1,
                  instruction: "Viết phương trình ion (với ký hiệu trạng thái) cho phản ứng Cu²⁺ với dư NH₃(aq) để hình thành phức tetraamine.",
                  answerKey: "Cu²⁺(aq) + 4NH₃(aq) → [Cu(NH₃)₄]²⁺(aq)" },
            ],
        },
    ],
},

];

// Backward compatibility: keep QUESTION_PAPER pointing to the 2024 paper
export const QUESTION_PAPER = QUESTION_PAPERS[0];
