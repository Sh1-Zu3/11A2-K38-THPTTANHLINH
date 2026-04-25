// ── Translations ───────────────────────────────────────────────────────────────
// UI strings only. Cambridge exam content, chemical names, and reaction
// observations are intentionally kept in English (technical Cambridge content).
const vi = {
    // App header
    'app.title':    'Phòng Thí Nghiệm Hóa Học',
    'app.subtitle': 'HIỂU HÓA HỌC LÀ HIỂU CUỘC SỐNG',

    // Tabs
    'tab.paper':    '📋 Đề bài',
    'tab.lab':      '🧪 Phòng thí nghiệm',
    'tab.data':     '📈 Dữ liệu & Đồ thị',
    'tab.evaluate': '📊 Đánh giá',
    'tab.freelab':  '🔬 Phòng lab tự do',

    // Header buttons
    'btn.undo':            '↩ Hoàn tác',
    'btn.redo':            '↪ Làm lại',
    'btn.newSession':      '🔄 Phiên mới',
    'btn.submitEvaluate':  '🎓 Nộp & Đánh giá',

    // New-session confirm dialog
    'newSession.title': 'Bắt đầu phiên mới?',
    'newSession.body':
        'Điều này sẽ xóa:\n' +
        '• Tất cả dụng cụ trên bàn\n' +
        '• Tất cả câu trả lời\n' +
        '• Toàn bộ nhật ký thao tác\n' +
        '• Tất cả bảng dữ liệu và đồ thị\n\n' +
        'Đề bài đã chọn vẫn được giữ.\n\n' +
        'Không thể hoàn tác.',

    // Lab panel — left
    'lab.equipment':    'DỤNG CỤ',
    'lab.examMaterials':'VẬT LIỆU THI',
    'lab.unknowns':     'Chất chưa biết',
    'lab.knownReagents':'Hóa chất đã biết',
    'lab.unknownLabel': 'Chưa biết — xác định bằng thí nghiệm',
    'lab.chemicals':    'HÓA CHẤT',

    // Lab panel — bench
    'lab.bench':        '🧪 Bàn thí nghiệm',
    'lab.clearBench':   '🗑 Xóa bàn',
    'lab.selectEquip':  'Chọn dụng cụ từ bên trái',
    'lab.clickToAdd':   'Nhấp vào để thêm vào bàn',
    'lab.latestObs':    '🔬 Quan sát mới nhất',
    'lab.allObs':       '📋 Tất cả quan sát cho:',

    // Lab panel — right
    'lab.addToVessel':      'THÊM VÀO DỤNG CỤ',
    'lab.clickVesselFirst': '⚠ Chọn dụng cụ trước',
    'lab.selectedChem':     'Hóa chất đã chọn:',
    'lab.volume':           'Thể tích (cm³):',
    'lab.mass':             'Khối lượng (g):',
    'lab.addBtn':           '＋ Thêm',
    'lab.actions':          'HÀNH ĐỘNG',
    'lab.transfer':         'CHUYỂN CHẤT',
    'lab.from':             'Từ:',
    'lab.to':               'Đến:',
    'lab.selectVessel':     '— chọn dụng cụ —',
    'lab.transferBtn':      '↗ Chuyển',
    'lab.stopClock':        'ĐỒNG HỒ BẤM GIỜ',
    'lab.start':            '▶ Bắt đầu',
    'lab.stop':             '■ Dừng',
    'lab.reset':            '↺ Đặt lại',
    'lab.burette':          'ĐỌC BURET',
    'lab.recordReading':    '📌 Ghi lại',
    'lab.precision':        '📐 ĐỘ CHÍNH XÁC',

    // Equipment
    'equip.vessels':  'Dụng cụ chứa',
    'equip.measuring':'Đo lường',
    'equip.tools':    'Dụng cụ khác',

    // Chemical categories
    'cat.acid':      'Axit',
    'cat.reagent':   'Thuốc thử',
    'cat.indicator': 'Chỉ thị',
    'cat.titrant':   'Dung dịch chuẩn',
    'cat.solution':  'Dung dịch',
    'cat.solid':     'Chất rắn',

    // Lab actions
    'action.heat':             'Đun nóng',
    'action.stir':             'Khuấy',
    'action.filter':           'Lọc',
    'action.measure_temp':     'Đo nhiệt độ',
    'action.weigh':            'Cân',
    'action.test_gas_splint':  'Thử khí (que đóm)',
    'action.test_gas_glowing': 'Khí (đóm đỏ)',
    'action.test_litmus':      'Thử quỳ tím',

    // Paper tab
    'paper.selectPaper':  'Chọn đề',
    'paper.answerAll':    '📖 Trả lời tất cả câu hỏi',
    'paper.instructions': 'Hướng dẫn:',
    'paper.hint':         '💡 Gợi ý:',
    'paper.yourAnswer':   '✏️ Câu trả lời',
    'paper.placeholder':  'Nhập câu trả lời…',
    'paper.addTable':     '📋 + Bảng',
    'paper.addGraph':     '📉 + Đồ thị',
    'paper.addColumn':    '+ Cột',
    'paper.addRow':       '+ Hàng',
    'paper.addPoint':     'Thêm điểm:',
    'paper.bestFit':      'Đường best-fit',

    // Evaluate
    'eval.readyTitle':        'Sẵn sàng đánh giá',
    'eval.readyDesc':         'Nhấn "Nộp & Đánh giá"',
    'eval.submitNow':         '🎓 Nộp ngay',
    'eval.yourResult':        'Kết quả:',
    'eval.distinction':       'Xuất sắc',
    'eval.merit':             'Khá',
    'eval.needsImprovement':  'Cần cải thiện',
    'eval.actionLog':         '🗒 Nhật ký thao tác',
    'eval.actions':           'hành động',
    'eval.noActions':         'Chưa có thao tác nào',
    'eval.writtenAnswers':    '📝 Câu trả lời',
    'eval.studentAnswer':     '✏️ Trả lời',
    'eval.noAnswer':          'Chưa trả lời',
    'eval.inlineTable':       'bảng',
    'eval.inlineTables':      'các bảng',
    'eval.inlineGraph':       'đồ thị',
    'eval.inlineGraphs':      'các đồ thị',
    'eval.downloadPDF':       '📥 Tải PDF',
    'eval.backToPaper':       '← Quay lại',
    'eval.startFresh':        '🔄 Làm lại',
    'eval.marks':             'điểm',

    // Data
    'data.tables':       '📋 Bảng',
    'data.graphs':       '📉 Đồ thị',
    'data.resultsTables':'Bảng kết quả',
    'data.resultsGraphs':'Đồ thị',
    'data.newTable':     '+ Bảng mới',
    'data.newGraph':     '+ Đồ thị mới',
    'data.noTables':     'Chưa có bảng',
    'data.noGraphs':     'Chưa có đồ thị',
    'data.addColumn':    '+ Cột',
    'data.addRow':       '+ Hàng',
    'data.addPoint':     'Thêm điểm:',
    'data.bestFit':      'Đường best-fit',
    'data.delete':       '🗑 Xóa',

    // Free Lab
    'free.pageTitle':    'Thí nghiệm tự do',
    'free.pageDesc':     'Thực hiện bất kỳ thí nghiệm nào',
    'free.describeTitle':'Mô tả thí nghiệm',
    'free.expTitleLabel':'Tên thí nghiệm *',
    'free.categoryLabel':'Loại',
    'free.goalLabel':    'Mục tiêu?',
    'free.clearLog':     'Xóa log khi bắt đầu',
    'free.clearLogNote': '(khuyến nghị)',
    'free.startBtn':     '🧪 Bắt đầu →',
    'free.enterTitle':   'Nhập tên',
    'free.tryOneOf':     'Gợi ý',

    'free.inProgress':     '🔬 Đang làm',
    'free.change':         '✏️ Sửa',
    'free.goToLab':        '🧪 Tới lab',
    'free.goToData':       '📈 Tới dữ liệu',
    'free.progressSoFar':  'Tiến trình',
    'free.actionsLogged':  'Hành động',
    'free.chemicalsUsed':  'Hóa chất',
    'free.observations':   'Quan sát',
    'free.chemicals':      'Hóa chất:',
    'free.noLabActions':   'Chưa làm gì',
    'free.generateReport': '📋 Tạo báo cáo',
    'free.completeFirst':  'Làm thí nghiệm trước',
    'free.guidanceFor':    'Hướng dẫn',

    'free.newExperiment':          '🔄 Thí nghiệm mới',
    'free.regenerate':             '🔁 Tạo lại',
    'free.print':                  '🖨️ In',
    'free.report.labReport':       '📋 Báo cáo',
    'free.report.goal':            'Mục tiêu:',
    'free.report.summary':         '📝 Tóm tắt',
    'free.report.didWell':         '✅ Làm tốt',
    'free.report.noStrengths':     'Chưa có dữ liệu',
    'free.report.areasToImprove':  '⚠️ Cần cải thiện',
    'free.report.protocol':        '📋 Quy trình',
    'free.report.keyTips':         '💡 Mẹo',
    'free.report.actionsCount':    'hành động',
    'free.report.chemicalsCount':  'hóa chất',
};

export const TRANSLATIONS = {vi };

export const LANG_OPTIONS = [
    { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
];