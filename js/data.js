// English Every Day — data.js v4.0
// Lộ trình 12 tuần: Từ cơ bản (lớp 6) → Giao tiếp tự tin (B2)
// Song ngữ Anh-Việt · Grammar · Vocabulary · Phrases · Quizzes · Rewards

'use strict';

// ══════════════════════════════════════════════════════════
//  ROADMAP — Lộ trình 12 tuần (3 tháng)
// ══════════════════════════════════════════════════════════

const ROADMAP = [
  {
    week: 1,
    title: "Nền tảng: Chào hỏi & Giới thiệu",
    title_en: "Foundation: Greetings & Introductions",
    goals: ["Chào hỏi cơ bản", "Giới thiệu bản thân", "Hỏi thông tin cá nhân"],
    grammar: ["gc_be", "gc_pronouns"],
    vocab_sets: ["greetings", "personal-info"],
    quiz_tag: "w1",
    xp_target: 100
  },
  {
    week: 2,
    title: "Thì hiện tại đơn & Thói quen",
    title_en: "Simple Present & Daily Routines",
    goals: ["Nói về thói quen hàng ngày", "Dùng thì hiện tại đơn", "Trạng từ tần suất"],
    grammar: ["gc_present_simple", "gc_adverbs_freq"],
    vocab_sets: ["daily-routines", "time-expressions"],
    quiz_tag: "w2",
    xp_target: 120
  },
  {
    week: 3,
    title: "Thì hiện tại tiếp diễn & Mô tả",
    title_en: "Present Continuous & Descriptions",
    goals: ["Nói việc đang xảy ra", "Mô tả hành động", "Phân biệt Present Simple vs Continuous"],
    grammar: ["gc_present_cont", "gc_simple_vs_cont"],
    vocab_sets: ["actions", "descriptions"],
    quiz_tag: "w3",
    xp_target: 140
  },
  {
    week: 4,
    title: "Quá khứ đơn & Kể chuyện",
    title_en: "Simple Past & Storytelling",
    goals: ["Kể chuyện đã xảy ra", "Động từ bất quy tắc", "Từ nối thời gian"],
    grammar: ["gc_past_simple", "gc_irregular_verbs"],
    vocab_sets: ["past-time", "storytelling"],
    quiz_tag: "w4",
    xp_target: 160
  },
  {
    week: 5,
    title: "Tương lai & Kế hoạch",
    title_en: "Future Tenses & Plans",
    goals: ["Will vs Going to", "Nói về dự định", "Lên kế hoạch"],
    grammar: ["gc_future", "gc_will_vs_going"],
    vocab_sets: ["plans-goals", "workplace-core"],
    quiz_tag: "w5",
    xp_target: 180
  },
  {
    week: 6,
    title: "Hiện tại hoàn thành & Kinh nghiệm",
    title_en: "Present Perfect & Experiences",
    goals: ["Nói về kinh nghiệm", "Present Perfect vs Past Simple", "Since/For"],
    grammar: ["gc_present_perfect", "gc_perf_vs_past"],
    vocab_sets: ["experience", "email-vocab"],
    quiz_tag: "w6",
    xp_target: 200
  },
  {
    week: 7,
    title: "Câu điều kiện & Giả định",
    title_en: "Conditionals & Hypotheticals",
    goals: ["If-clauses Type 0, 1, 2", "Lời khuyên/đề nghị", "Lịch sự trong business"],
    grammar: ["gc_cond_01", "gc_cond_2"],
    vocab_sets: ["meeting-vocab", "suggestions"],
    quiz_tag: "w7",
    xp_target: 220
  },
  {
    week: 8,
    title: "Câu bị động & Viết formal",
    title_en: "Passive Voice & Formal Writing",
    goals: ["Passive voice", "Email formal", "Báo cáo công việc"],
    grammar: ["gc_passive", "gc_formal_register"],
    vocab_sets: ["formal-writing", "email-phrases"],
    quiz_tag: "w8",
    xp_target: 240
  },
  {
    week: 9,
    title: "Modal Verbs & Giao tiếp công sở",
    title_en: "Modal Verbs & Office Communication",
    goals: ["Can/Could/Should/Must/May", "Yêu cầu lịch sự", "Đưa ý kiến"],
    grammar: ["gc_modals", "gc_polite_requests"],
    vocab_sets: ["office-comm", "presentation-vocab"],
    quiz_tag: "w9",
    xp_target: 260
  },
  {
    week: 10,
    title: "Mệnh đề quan hệ & Mô tả chi tiết",
    title_en: "Relative Clauses & Detailed Descriptions",
    goals: ["Who/Which/That/Where", "Mô tả người, đồ vật, nơi chốn", "Nói câu dài tự nhiên"],
    grammar: ["gc_relative", "gc_defining_vs_non"],
    vocab_sets: ["detailed-desc", "phrasal-verbs"],
    quiz_tag: "w10",
    xp_target: 280
  },
  {
    week: 11,
    title: "Reported Speech & Họp nhóm",
    title_en: "Reported Speech & Team Meetings",
    goals: ["Thuật lại lời người khác", "Tóm tắt cuộc họp", "Taking notes"],
    grammar: ["gc_reported", "gc_reporting_verbs"],
    vocab_sets: ["meetings-adv", "reporting"],
    quiz_tag: "w11",
    xp_target: 300
  },
  {
    week: 12,
    title: "Tổng hợp & Giao tiếp tự tin",
    title_en: "Integration & Confident Communication",
    goals: ["Phỏng vấn xin việc", "Thuyết trình 3 phút", "Small talk tự nhiên"],
    grammar: ["gc_review_all", "gc_linking_words"],
    vocab_sets: ["interview", "small-talk"],
    quiz_tag: "w12",
    xp_target: 350
  }
];

// ══════════════════════════════════════════════════════════
//  GRAMMAR CARDS — Bài ngữ pháp song ngữ
// ══════════════════════════════════════════════════════════

const GRAMMAR = {

  gc_be: {
    id: "gc_be",
    title: "Động từ TO BE",
    title_en: "Verb TO BE",
    level: "A1",
    summary: "I am / You are / He is — nền tảng quan trọng nhất.",
    formula: "I am (I'm) · You/We/They are (You're) · He/She/It is (He's)",
    negative: "am not · are not (aren't) · is not (isn't)",
    question: "Am I...? · Are you...? · Is he/she...?",
    examples: [
      { en: "I am a content writer.", vi: "Tôi là một người viết nội dung." },
      { en: "She is from Ho Chi Minh City.", vi: "Cô ấy đến từ TP Hồ Chí Minh." },
      { en: "They are my colleagues.", vi: "Họ là đồng nghiệp của tôi." },
      { en: "Are you busy right now?", vi: "Bạn có đang bận không?" },
      { en: "He isn't in the office today.", vi: "Anh ấy không ở văn phòng hôm nay." }
    ],
    tips: [
      "Nhớ rút gọn trong nói: I'm, You're, He's, She's, It's, We're, They're",
      "Trong email formal: dùng dạng đầy đủ 'I am' thay vì 'I'm'"
    ],
    common_mistakes: [
      { wrong: "I am agree with you.", correct: "I agree with you.", note: "Không dùng 'am' trước động từ thường" },
      { wrong: "She is have a meeting.", correct: "She has a meeting.", note: "'Have' là động từ thường, không cần 'is'" }
    ]
  },

  gc_pronouns: {
    id: "gc_pronouns",
    title: "Đại từ nhân xưng & Tính từ sở hữu",
    title_en: "Personal Pronouns & Possessives",
    level: "A1",
    summary: "I/me/my · you/you/your · he/him/his · she/her/her · they/them/their",
    formula: "Subject: I, you, he, she, it, we, they\nObject: me, you, him, her, it, us, them\nPossessive adj: my, your, his, her, its, our, their",
    examples: [
      { en: "I sent him my report.", vi: "Tôi đã gửi cho anh ấy báo cáo của tôi." },
      { en: "She gave us her feedback.", vi: "Cô ấy đã cho chúng tôi phản hồi của cô ấy." },
      { en: "They invited me to their meeting.", vi: "Họ đã mời tôi đến cuộc họp của họ." }
    ],
    tips: [
      "'Its' (không có dấu ') = sở hữu. 'It's' = It is.",
      "Trong tiếng Anh, luôn phải có chủ ngữ: 'It is raining' (không thể bỏ 'It')"
    ],
    common_mistakes: [
      { wrong: "Me and John went to the meeting.", correct: "John and I went to the meeting.", note: "Chủ ngữ dùng 'I', không phải 'me'" },
      { wrong: "It's deadline is Friday.", correct: "Its deadline is Friday.", note: "'Its' (sở hữu) ≠ 'It's' (It is)" }
    ]
  },

  gc_present_simple: {
    id: "gc_present_simple",
    title: "Thì Hiện Tại Đơn",
    title_en: "Simple Present Tense",
    level: "A1",
    summary: "Nói về thói quen, sự thật, lịch trình cố định.",
    formula: "I/You/We/They + V(base)\nHe/She/It + V-s/es\nNeg: don't / doesn't + V\nQ: Do/Does + S + V?",
    examples: [
      { en: "I work from 8 AM to 5 PM.", vi: "Tôi làm việc từ 8 giờ sáng đến 5 giờ chiều." },
      { en: "She checks her email every morning.", vi: "Cô ấy kiểm tra email mỗi sáng." },
      { en: "We don't have meetings on Friday.", vi: "Chúng tôi không có cuộc họp vào thứ Sáu." },
      { en: "Does he speak English?", vi: "Anh ấy có nói tiếng Anh không?" },
      { en: "The meeting starts at 9 AM.", vi: "Cuộc họp bắt đầu lúc 9 giờ sáng." }
    ],
    tips: [
      "He/She/It → thêm -s: works, reads, writes",
      "Kết thúc bằng -ch, -sh, -ss, -x, -o → thêm -es: watches, finishes, goes",
      "Kết thúc bằng phụ âm + y → đổi y thành -ies: studies, carries"
    ],
    common_mistakes: [
      { wrong: "She work here.", correct: "She works here.", note: "He/She/It phải thêm -s" },
      { wrong: "Does she works?", correct: "Does she work?", note: "Sau does, động từ về nguyên mẫu" },
      { wrong: "I am work every day.", correct: "I work every day.", note: "Không dùng 'am' với động từ thường" }
    ]
  },

  gc_adverbs_freq: {
    id: "gc_adverbs_freq",
    title: "Trạng từ tần suất",
    title_en: "Adverbs of Frequency",
    level: "A1",
    summary: "always (100%) → usually (80%) → often (60%) → sometimes (40%) → rarely (10%) → never (0%)",
    formula: "S + adverb + V: I always check email first.\nS + BE + adverb: She is usually on time.\nNgoại lệ: Sometimes/Often có thể đứng đầu câu.",
    examples: [
      { en: "I always start my day with coffee.", vi: "Tôi luôn bắt đầu ngày với cà phê." },
      { en: "She usually arrives before 8.", vi: "Cô ấy thường đến trước 8 giờ." },
      { en: "We sometimes work from home.", vi: "Chúng tôi đôi khi làm việc từ nhà." },
      { en: "He is never late for meetings.", vi: "Anh ấy không bao giờ trễ cuộc họp." },
      { en: "They rarely eat out for lunch.", vi: "Họ hiếm khi ăn ngoài buổi trưa." }
    ],
    tips: [
      "Trạng từ đứng TRƯỚC động từ thường: I always work.",
      "Trạng từ đứng SAU be: He is always busy.",
      "Sometimes/Usually/Often có thể đứng đầu câu: Sometimes I work late."
    ],
    common_mistakes: [
      { wrong: "I go always to work by bus.", correct: "I always go to work by bus.", note: "Trạng từ đứng trước động từ thường" },
      { wrong: "She always is happy.", correct: "She is always happy.", note: "Trạng từ đứng sau be" }
    ]
  },

  gc_present_cont: {
    id: "gc_present_cont",
    title: "Thì Hiện Tại Tiếp Diễn",
    title_en: "Present Continuous Tense",
    level: "A2",
    summary: "Hành động đang xảy ra NGAY BÂY GIỜ hoặc tạm thời.",
    formula: "S + am/is/are + V-ing\nNeg: S + am/is/are + not + V-ing\nQ: Am/Is/Are + S + V-ing?",
    examples: [
      { en: "I'm working on the report right now.", vi: "Tôi đang làm báo cáo ngay bây giờ." },
      { en: "She is attending a conference this week.", vi: "Cô ấy đang tham dự hội nghị tuần này." },
      { en: "Are you using the meeting room?", vi: "Bạn đang dùng phòng họp không?" },
      { en: "We're not accepting new orders today.", vi: "Chúng tôi không nhận đơn hàng mới hôm nay." }
    ],
    tips: [
      "Dấu hiệu: now, right now, at the moment, currently, this week",
      "Cũng dùng cho kế hoạch tương lai gần: I'm meeting the client tomorrow.",
      "Một số động từ KHÔNG dùng tiếp diễn: know, want, like, love, believe, understand, need"
    ],
    common_mistakes: [
      { wrong: "I am knowing the answer.", correct: "I know the answer.", note: "'Know' là stative verb, không dùng -ing" },
      { wrong: "She working now.", correct: "She is working now.", note: "Phải có am/is/are trước V-ing" }
    ]
  },

  gc_simple_vs_cont: {
    id: "gc_simple_vs_cont",
    title: "So sánh: Present Simple vs Continuous",
    title_en: "Present Simple vs Continuous",
    level: "A2",
    summary: "Simple = thói quen/sự thật. Continuous = đang xảy ra/tạm thời.",
    formula: "Simple: I work here. (thói quen)\nContinuous: I'm working late today. (hôm nay cụ thể)",
    examples: [
      { en: "I work in marketing. (job = permanent)", vi: "Tôi làm trong lĩnh vực marketing. (công việc cố định)" },
      { en: "I'm working on a special project. (temporary)", vi: "Tôi đang làm một dự án đặc biệt. (tạm thời)" },
      { en: "He usually drives to work. (habit)", vi: "Anh ấy thường lái xe đi làm. (thói quen)" },
      { en: "He's taking the bus this week. (temporary change)", vi: "Tuần này anh ấy đi xe buýt. (thay đổi tạm thời)" }
    ],
    tips: [
      "Nếu có 'every day/week' → Simple",
      "Nếu có 'right now/at the moment/this week' → Continuous",
      "Stative verbs (know, want, need, believe) → luôn Simple"
    ],
    common_mistakes: [
      { wrong: "I'm usually eating lunch at 12.", correct: "I usually eat lunch at 12.", note: "Thói quen → Simple, không phải Continuous" }
    ]
  },

  gc_past_simple: {
    id: "gc_past_simple",
    title: "Thì Quá Khứ Đơn",
    title_en: "Simple Past Tense",
    level: "A2",
    summary: "Hành động đã xảy ra và kết thúc trong quá khứ.",
    formula: "Regular: V + -ed (worked, finished)\nIrregular: V2 (went, had, made)\nNeg: didn't + V\nQ: Did + S + V?",
    examples: [
      { en: "I finished the project last Friday.", vi: "Tôi đã hoàn thành dự án thứ Sáu tuần trước." },
      { en: "She didn't attend the meeting yesterday.", vi: "Cô ấy không tham dự cuộc họp hôm qua." },
      { en: "Did you send the email?", vi: "Bạn đã gửi email chưa?" },
      { en: "We had a great meeting with the client.", vi: "Chúng tôi đã có một cuộc họp tuyệt vời với khách hàng." },
      { en: "They went to the trade show in Bangkok.", vi: "Họ đã đi triển lãm thương mại ở Bangkok." }
    ],
    tips: [
      "Dấu hiệu: yesterday, last week/month/year, ago, in 2023, when I was...",
      "Regular: thêm -ed. Ended in -e: thêm -d. Ended in consonant+y: đổi y→ied.",
      "Irregular verbs phải học thuộc: go→went, have→had, make→made, see→saw"
    ],
    common_mistakes: [
      { wrong: "I didn't went.", correct: "I didn't go.", note: "Sau 'didn't', dùng nguyên mẫu" },
      { wrong: "Did you finished?", correct: "Did you finish?", note: "Sau 'did', dùng nguyên mẫu" }
    ]
  },

  gc_irregular_verbs: {
    id: "gc_irregular_verbs",
    title: "50 Động Từ Bất Quy Tắc Thường Gặp",
    title_en: "50 Common Irregular Verbs",
    level: "A2",
    summary: "Học theo nhóm để nhớ dễ hơn.",
    formula: "V1 (base) → V2 (past) → V3 (past participle)",
    examples: [
      { en: "go → went → gone", vi: "đi" },
      { en: "have → had → had", vi: "có" },
      { en: "make → made → made", vi: "làm, tạo" },
      { en: "get → got → got/gotten", vi: "nhận, lấy" },
      { en: "take → took → taken", vi: "lấy, đưa" },
      { en: "see → saw → seen", vi: "nhìn, thấy" },
      { en: "come → came → come", vi: "đến" },
      { en: "give → gave → given", vi: "cho" },
      { en: "find → found → found", vi: "tìm thấy" },
      { en: "think → thought → thought", vi: "nghĩ" },
      { en: "tell → told → told", vi: "nói, kể" },
      { en: "write → wrote → written", vi: "viết" },
      { en: "read → read → read", vi: "đọc (phát âm /red/)" },
      { en: "send → sent → sent", vi: "gửi" },
      { en: "begin → began → begun", vi: "bắt đầu" },
      { en: "run → ran → run", vi: "chạy" },
      { en: "choose → chose → chosen", vi: "chọn" },
      { en: "speak → spoke → spoken", vi: "nói" },
      { en: "meet → met → met", vi: "gặp" },
      { en: "lead → led → led", vi: "dẫn dắt" },
      { en: "buy → bought → bought", vi: "mua" },
      { en: "sell → sold → sold", vi: "bán" },
      { en: "build → built → built", vi: "xây dựng" },
      { en: "spend → spent → spent", vi: "tiêu (tiền), dành (thời gian)" },
      { en: "set → set → set", vi: "đặt, thiết lập" },
      { en: "put → put → put", vi: "đặt, để" },
      { en: "cut → cut → cut", vi: "cắt" },
      { en: "keep → kept → kept", vi: "giữ" },
      { en: "lose → lost → lost", vi: "mất" },
      { en: "pay → paid → paid", vi: "trả tiền" },
      { en: "break → broke → broken", vi: "phá vỡ" },
      { en: "grow → grew → grown", vi: "tăng trưởng" },
      { en: "hold → held → held", vi: "giữ, tổ chức" },
      { en: "stand → stood → stood", vi: "đứng" },
      { en: "understand → understood → understood", vi: "hiểu" },
      { en: "catch → caught → caught", vi: "bắt, đón" },
      { en: "bring → brought → brought", vi: "mang đến" },
      { en: "teach → taught → taught", vi: "dạy" },
      { en: "learn → learned/learnt → learned/learnt", vi: "học" },
      { en: "feel → felt → felt", vi: "cảm thấy" },
      { en: "leave → left → left", vi: "rời đi" },
      { en: "mean → meant → meant", vi: "nghĩa là" },
      { en: "show → showed → shown", vi: "trình bày" },
      { en: "hear → heard → heard", vi: "nghe" },
      { en: "draw → drew → drawn", vi: "vẽ" },
      { en: "drive → drove → driven", vi: "lái xe" },
      { en: "eat → ate → eaten", vi: "ăn" },
      { en: "fall → fell → fallen", vi: "ngã, giảm" },
      { en: "fly → flew → flown", vi: "bay" },
      { en: "wear → wore → worn", vi: "mặc" }
    ],
    tips: [
      "Nhóm AAA (không đổi): cut-cut-cut, put-put-put, set-set-set",
      "Nhóm ABB (V2=V3): make-made-made, send-sent-sent, buy-bought-bought",
      "Nhóm ABC (đổi hết): go-went-gone, write-wrote-written, see-saw-seen"
    ],
    common_mistakes: []
  },

  gc_future: {
    id: "gc_future",
    title: "Thì Tương Lai: Will & Going to",
    title_en: "Future: Will & Going to",
    level: "A2",
    summary: "Will = quyết định tại chỗ/dự đoán. Going to = kế hoạch đã có.",
    formula: "Will: S + will + V (I'll help you.)\nGoing to: S + am/is/are + going to + V (I'm going to study tonight.)",
    examples: [
      { en: "I'll send you the file right away.", vi: "Tôi sẽ gửi file cho bạn ngay." },
      { en: "We're going to launch the product next month.", vi: "Chúng tôi sẽ ra mắt sản phẩm tháng tới." },
      { en: "It will rain tomorrow. (prediction)", vi: "Ngày mai trời sẽ mưa. (dự đoán)" },
      { en: "I'm going to take a vacation in January. (plan)", vi: "Tôi sẽ đi nghỉ vào tháng 1. (kế hoạch)" }
    ],
    tips: [
      "Will → quyết định ngay lúc nói: 'The phone is ringing.' — 'I'll get it.'",
      "Going to → kế hoạch đã lên từ trước: 'I'm going to visit the client tomorrow.' (đã lên lịch)",
      "Cả hai đều dùng để dự đoán, nhưng 'going to' khi có bằng chứng hiện tại: 'Look at those clouds — it's going to rain.'"
    ],
    common_mistakes: [
      { wrong: "I will going to study.", correct: "I'm going to study. / I will study.", note: "Chọn MỘT trong hai, không trộn lẫn" }
    ]
  },

  gc_will_vs_going: {
    id: "gc_will_vs_going",
    title: "Phân biệt Will vs Going to (chi tiết)",
    title_en: "Will vs Going to (detailed)",
    level: "B1",
    summary: "Will = spontaneous/promise/prediction. Going to = plan/evidence-based prediction.",
    formula: "WILL → tự nguyện, hứa, dự đoán chung\nGOING TO → kế hoạch, dự đoán có bằng chứng",
    examples: [
      { en: "\"We're out of paper.\" — \"I'll order some.\" (spontaneous)", vi: "\"Hết giấy rồi.\" — \"Để tôi đặt mua.\" (quyết định tại chỗ)" },
      { en: "I promise I will finish it today. (promise)", vi: "Tôi hứa sẽ hoàn thành hôm nay. (lời hứa)" },
      { en: "I'm going to present at the conference. (plan)", vi: "Tôi sẽ thuyết trình tại hội nghị. (đã lên kế hoạch)" },
      { en: "Look — the server is overloaded. It's going to crash. (evidence)", vi: "Nhìn kìa — server quá tải. Nó sắp sập. (có bằng chứng)" }
    ],
    tips: [
      "Khi ai đó yêu cầu giúp đỡ → Will: 'Sure, I'll help you.'",
      "Khi kể về kế hoạch tương lai → Going to: 'We're going to hire 3 people next quarter.'"
    ],
    common_mistakes: []
  },

  gc_present_perfect: {
    id: "gc_present_perfect",
    title: "Thì Hiện Tại Hoàn Thành",
    title_en: "Present Perfect Tense",
    level: "B1",
    summary: "Hành động bắt đầu trong quá khứ, liên quan đến hiện tại.",
    formula: "S + have/has + V3 (past participle)\nNeg: haven't / hasn't + V3\nQ: Have/Has + S + V3?",
    examples: [
      { en: "I have worked here for 3 years.", vi: "Tôi đã làm việc ở đây 3 năm rồi." },
      { en: "She has just finished the report.", vi: "Cô ấy vừa mới hoàn thành báo cáo." },
      { en: "Have you ever been to Singapore?", vi: "Bạn đã bao giờ đến Singapore chưa?" },
      { en: "We haven't received your payment yet.", vi: "Chúng tôi chưa nhận được thanh toán của bạn." },
      { en: "He has already sent the proposal.", vi: "Anh ấy đã gửi đề xuất rồi." }
    ],
    tips: [
      "Dấu hiệu: already, yet, just, ever, never, since, for, recently, so far",
      "FOR + khoảng thời gian: for 3 years, for a long time",
      "SINCE + mốc thời gian: since 2020, since Monday, since I was 20"
    ],
    common_mistakes: [
      { wrong: "I have finished it yesterday.", correct: "I finished it yesterday.", note: "'Yesterday' = thời gian cụ thể → Past Simple" },
      { wrong: "She has went home.", correct: "She has gone home.", note: "V3 của 'go' là 'gone', không phải 'went'" }
    ]
  },

  gc_perf_vs_past: {
    id: "gc_perf_vs_past",
    title: "Present Perfect vs Past Simple",
    title_en: "Present Perfect vs Past Simple",
    level: "B1",
    summary: "Perfect = kết quả liên quan hiện tại. Past = sự kiện đã kết thúc.",
    formula: "PP: I have lost my keys. (vẫn chưa tìm được → liên quan hiện tại)\nPS: I lost my keys yesterday. (thời gian cụ thể trong quá khứ)",
    examples: [
      { en: "I have visited Japan. (kinh nghiệm, không nói khi nào)", vi: "Tôi đã từng đến Nhật. (kinh nghiệm)" },
      { en: "I visited Japan in 2019. (thời gian cụ thể)", vi: "Tôi đã đến Nhật năm 2019." },
      { en: "She has worked here since 2020. (vẫn đang làm)", vi: "Cô ấy đã làm ở đây từ 2020. (vẫn tiếp tục)" },
      { en: "She worked there from 2018 to 2020. (đã kết thúc)", vi: "Cô ấy đã làm ở đó từ 2018 đến 2020. (đã xong)" }
    ],
    tips: [
      "Nếu câu có 'yesterday, last week, in 2020, ago' → Past Simple",
      "Nếu câu có 'already, yet, ever, never, since, for' → Present Perfect",
      "Nếu kết quả quan trọng NGAY LÚC NÀY → Present Perfect: 'I've finished!' (nó xong rồi!)"
    ],
    common_mistakes: [
      { wrong: "I have been there last year.", correct: "I was there last year.", note: "'Last year' → thời gian cụ thể → Past Simple" }
    ]
  },

  gc_cond_01: {
    id: "gc_cond_01",
    title: "Câu điều kiện loại 0 & 1",
    title_en: "Zero & First Conditional",
    level: "B1",
    summary: "Type 0 = sự thật luôn đúng. Type 1 = có thể xảy ra trong tương lai.",
    formula: "Type 0: If + Present → Present (If you heat water, it boils.)\nType 1: If + Present → will + V (If we finish early, we'll go out.)",
    examples: [
      { en: "If you press this button, the machine starts. (Type 0 — always true)", vi: "Nếu bạn nhấn nút này, máy sẽ khởi động. (luôn đúng)" },
      { en: "If it rains, we will cancel the outdoor event. (Type 1 — possible)", vi: "Nếu trời mưa, chúng tôi sẽ hủy sự kiện ngoài trời. (có thể)" },
      { en: "If you don't submit by Friday, you will miss the deadline.", vi: "Nếu bạn không nộp trước thứ Sáu, bạn sẽ trễ deadline." }
    ],
    tips: [
      "Type 0 = quy luật tự nhiên, quy tắc công ty",
      "Type 1 = tình huống thực tế, có thể xảy ra",
      "Mệnh đề IF dùng Present, KHÔNG dùng 'will'"
    ],
    common_mistakes: [
      { wrong: "If I will finish early, I'll call you.", correct: "If I finish early, I'll call you.", note: "Mệnh đề if KHÔNG dùng 'will'" }
    ]
  },

  gc_cond_2: {
    id: "gc_cond_2",
    title: "Câu điều kiện loại 2",
    title_en: "Second Conditional",
    level: "B1",
    summary: "Giả định không có thật ở hiện tại hoặc khó xảy ra.",
    formula: "If + Past Simple → would + V\nIf I had more time, I would learn Python.",
    examples: [
      { en: "If I were the manager, I would change the policy.", vi: "Nếu tôi là quản lý, tôi sẽ thay đổi chính sách." },
      { en: "If we had a bigger budget, we would hire more people.", vi: "Nếu có ngân sách lớn hơn, chúng tôi sẽ tuyển thêm người." },
      { en: "If I spoke Japanese, I would apply for that position.", vi: "Nếu tôi nói được tiếng Nhật, tôi sẽ ứng tuyển vị trí đó." },
      { en: "What would you do if you won the lottery?", vi: "Bạn sẽ làm gì nếu trúng xổ số?" }
    ],
    tips: [
      "Dùng 'were' cho TẤT CẢ ngôi (formal): If I were..., If she were...",
      "Would = sẽ (trong giả định). Có thể thay bằng could/might.",
      "Type 2 không phải quá khứ — nó nói về hiện tại/tương lai giả định!"
    ],
    common_mistakes: [
      { wrong: "If I would have more time...", correct: "If I had more time, I would...", note: "Mệnh đề if dùng Past Simple, KHÔNG dùng 'would'" }
    ]
  },

  gc_passive: {
    id: "gc_passive",
    title: "Câu bị động",
    title_en: "Passive Voice",
    level: "B1",
    summary: "Nhấn mạnh hành động/kết quả, không nhấn mạnh người thực hiện.",
    formula: "S + be + V3 (+ by agent)\nPresent: is/are + V3\nPast: was/were + V3\nPerfect: has/have been + V3\nFuture: will be + V3",
    examples: [
      { en: "The report was submitted on time.", vi: "Báo cáo đã được nộp đúng hạn." },
      { en: "Emails are sent automatically.", vi: "Email được gửi tự động." },
      { en: "The meeting has been rescheduled.", vi: "Cuộc họp đã được dời lịch." },
      { en: "New features will be released next quarter.", vi: "Tính năng mới sẽ được phát hành quý tới." },
      { en: "Mistakes were made. (avoid blame)", vi: "Đã có sai sót xảy ra. (tránh đổ lỗi)" }
    ],
    tips: [
      "Dùng bị động khi: không biết/không quan trọng ai làm, muốn formal, tránh đổ lỗi",
      "Email business thường dùng bị động: 'Your request has been received.'",
      "Intransitive verbs (happen, occur, arrive) KHÔNG có bị động"
    ],
    common_mistakes: [
      { wrong: "The meeting was happened.", correct: "The meeting happened.", note: "'Happen' là intransitive, không có passive" },
      { wrong: "It was sent by I.", correct: "It was sent by me.", note: "Sau 'by' dùng tân ngữ: me, him, her, us, them" }
    ]
  },

  gc_formal_register: {
    id: "gc_formal_register",
    title: "Ngôn ngữ Formal vs Informal",
    title_en: "Formal vs Informal Register",
    level: "B1",
    summary: "Khi nào dùng formal, khi nào informal — và cách chuyển đổi.",
    formula: "Informal → Formal:\nget → obtain/receive\nask for → request\nbig → significant/substantial\nbut → however\nalso → furthermore/additionally",
    examples: [
      { en: "Informal: Can you send me the info?\nFormal: Could you please provide the information?", vi: "Thân mật → Formal" },
      { en: "Informal: Thanks for getting back to me.\nFormal: Thank you for your prompt response.", vi: "Cảm ơn phản hồi" },
      { en: "Informal: Sorry about the mistake.\nFormal: I apologize for the error.", vi: "Xin lỗi" },
      { en: "Informal: Let me know if you need anything.\nFormal: Please do not hesitate to contact me.", vi: "Liên hệ nếu cần" }
    ],
    tips: [
      "Email nội bộ → informal OK: Hi team, Just a quick update...",
      "Email khách hàng/đối tác → formal: Dear Mr. Nguyen, I am writing to...",
      "Quy tắc: càng không quen → càng formal"
    ],
    common_mistakes: []
  },

  gc_modals: {
    id: "gc_modals",
    title: "Modal Verbs: Can/Could/Should/Must/May",
    title_en: "Modal Verbs",
    level: "B1",
    summary: "Diễn tả khả năng, lời khuyên, sự cần thiết, xin phép.",
    formula: "S + modal + V (base form)\nKhông thêm -s, -ed, -ing sau modal\nKhông dùng 'to' sau modal (trừ 'ought to')",
    examples: [
      { en: "Can you help me with this? (ability/request)", vi: "Bạn có thể giúp tôi việc này không?" },
      { en: "Could you send me the report? (polite request)", vi: "Bạn có thể gửi cho tôi báo cáo không? (lịch sự)" },
      { en: "You should double-check the numbers. (advice)", vi: "Bạn nên kiểm tra lại các con số." },
      { en: "We must submit by Friday. (obligation)", vi: "Chúng ta phải nộp trước thứ Sáu." },
      { en: "May I leave early today? (permission)", vi: "Tôi có thể về sớm hôm nay không? (xin phép)" }
    ],
    tips: [
      "Mức độ lịch sự: Can < Could < May < Would you mind...?",
      "Should = lời khuyên nhẹ. Must = bắt buộc.",
      "Might/May = có thể (không chắc chắn): 'He might be late.'"
    ],
    common_mistakes: [
      { wrong: "She can to speak English.", correct: "She can speak English.", note: "Không dùng 'to' sau modal" },
      { wrong: "He musts go.", correct: "He must go.", note: "Modal không thêm -s cho ngôi thứ 3" }
    ]
  },

  gc_polite_requests: {
    id: "gc_polite_requests",
    title: "Yêu cầu lịch sự trong Business",
    title_en: "Polite Requests in Business",
    level: "B2",
    summary: "Từ trực tiếp đến rất lịch sự — chọn theo tình huống.",
    formula: "Trực tiếp → Lịch sự:\nSend me... → Could you send me...? → Would you mind sending me...? → I was wondering if you could send me...",
    examples: [
      { en: "Could you please send me the latest figures?", vi: "Bạn vui lòng gửi cho tôi số liệu mới nhất?" },
      { en: "Would you mind reviewing this document?", vi: "Bạn có phiền xem lại tài liệu này không?" },
      { en: "I was wondering if you could spare 15 minutes.", vi: "Không biết bạn có thể dành 15 phút không?" },
      { en: "I would appreciate it if you could respond by EOD.", vi: "Tôi sẽ rất cảm ơn nếu bạn phản hồi trước cuối ngày." }
    ],
    tips: [
      "Càng dài = càng lịch sự (tiếng Anh ngược với tiếng Việt)",
      "'Would you mind + V-ing?' — trả lời 'No' = đồng ý! (No, I don't mind = OK)",
      "Với sếp/khách hàng: dùng 'I would appreciate...' hoặc 'I was wondering...'"
    ],
    common_mistakes: [
      { wrong: "Would you mind to send?", correct: "Would you mind sending?", note: "Sau 'mind' dùng V-ing" }
    ]
  },

  gc_relative: {
    id: "gc_relative",
    title: "Mệnh đề quan hệ",
    title_en: "Relative Clauses",
    level: "B1",
    summary: "Who (người), Which (vật), That (cả hai), Where (nơi), Whose (sở hữu).",
    formula: "The person WHO/THAT called is our client.\nThe report WHICH/THAT I wrote needs editing.\nThe office WHERE we work is downtown.",
    examples: [
      { en: "The manager who leads our team is very supportive.", vi: "Quản lý người dẫn dắt nhóm chúng tôi rất hỗ trợ." },
      { en: "The project that we started last month is on track.", vi: "Dự án mà chúng ta bắt đầu tháng trước đang đúng tiến độ." },
      { en: "The office where I work has a great view.", vi: "Văn phòng nơi tôi làm việc có view đẹp." },
      { en: "The client whose order was delayed called to complain.", vi: "Khách hàng mà đơn hàng bị chậm đã gọi để khiếu nại." }
    ],
    tips: [
      "WHO = cho người, WHICH = cho vật, THAT = cho cả hai",
      "Có thể lược bỏ who/which/that khi nó là TÂN NGỮ: 'The report (that) I wrote'",
      "Không lược bỏ khi nó là CHỦ NGỮ: 'The person who called' (không thể bỏ 'who')"
    ],
    common_mistakes: [
      { wrong: "The person which called me.", correct: "The person who called me.", note: "'Who' cho người, 'which' cho vật" }
    ]
  },

  gc_defining_vs_non: {
    id: "gc_defining_vs_non",
    title: "Defining vs Non-defining Relative Clauses",
    title_en: "Defining vs Non-defining",
    level: "B2",
    summary: "Defining = cần thiết (không dấu phẩy). Non-defining = thêm thông tin (có dấu phẩy).",
    formula: "Defining: The person who called is here. (cần biết người nào)\nNon-defining: John, who is our CEO, will attend. (thêm info về John)",
    examples: [
      { en: "The employee who won the award works in marketing. (defining)", vi: "Nhân viên được giải đang làm ở marketing. (xác định ai)" },
      { en: "Our CEO, who has 20 years of experience, will give the keynote. (non-defining)", vi: "CEO chúng tôi, người có 20 năm kinh nghiệm, sẽ phát biểu. (thêm info)" }
    ],
    tips: [
      "Non-defining luôn có dấu phẩy, và KHÔNG dùng 'that' (chỉ dùng who/which)",
      "Nếu bỏ mệnh đề mà câu vẫn rõ nghĩa → non-defining",
      "Nếu bỏ mệnh đề mà không biết nói về ai/cái gì → defining"
    ],
    common_mistakes: [
      { wrong: "My boss, that is 45, lives nearby.", correct: "My boss, who is 45, lives nearby.", note: "Non-defining không dùng 'that'" }
    ]
  },

  gc_reported: {
    id: "gc_reported",
    title: "Câu tường thuật (Reported Speech)",
    title_en: "Reported Speech",
    level: "B2",
    summary: "Thuật lại lời người khác — lùi thì, đổi đại từ.",
    formula: "Direct: She said, \"I will finish it.\"\nReported: She said (that) she would finish it.\n\nPresent → Past · Past → Past Perfect · Will → Would · Can → Could",
    examples: [
      { en: "\"I'm working on it.\" → He said he was working on it.", vi: "\"Tôi đang làm.\" → Anh ấy nói anh ấy đang làm." },
      { en: "\"We finished the report.\" → They said they had finished the report.", vi: "\"Bọn tôi làm xong báo cáo.\" → Họ nói đã làm xong." },
      { en: "\"I'll call you tomorrow.\" → She said she would call me the next day.", vi: "\"Tôi sẽ gọi cho bạn mai.\" → Cô ấy nói sẽ gọi ngày hôm sau." }
    ],
    tips: [
      "Lùi thì: am/is → was, are → were, will → would, can → could",
      "Đổi thời gian: today→that day, tomorrow→the next day, yesterday→the day before",
      "Nếu sự thật vẫn đúng, có thể KHÔNG lùi thì: He said the Earth IS round."
    ],
    common_mistakes: [
      { wrong: "She said that she will come.", correct: "She said that she would come.", note: "Will → Would khi tường thuật" }
    ]
  },

  gc_reporting_verbs: {
    id: "gc_reporting_verbs",
    title: "Reporting Verbs trong Meeting",
    title_en: "Reporting Verbs for Meetings",
    level: "B2",
    summary: "Thay 'said' bằng các động từ chính xác hơn khi tóm tắt cuộc họp.",
    formula: "suggest + V-ing: She suggested postponing the launch.\nagree + to V: He agreed to review the budget.\npromise + to V: They promised to deliver by Friday.\nrecommend + V-ing: I recommend hiring a consultant.",
    examples: [
      { en: "She suggested postponing the launch by two weeks.", vi: "Cô ấy đề xuất hoãn ra mắt hai tuần." },
      { en: "He agreed to take responsibility for the testing phase.", vi: "Anh ấy đồng ý chịu trách nhiệm giai đoạn testing." },
      { en: "The team decided to go with Option B.", vi: "Nhóm quyết định chọn Phương án B." },
      { en: "She warned that the deadline was unrealistic.", vi: "Cô ấy cảnh báo rằng deadline không thực tế." },
      { en: "He admitted that the initial estimate was too low.", vi: "Anh ấy thừa nhận ước tính ban đầu quá thấp." }
    ],
    tips: [
      "suggest/recommend + V-ing (không phải 'to'): suggest doing ✅ suggest to do ❌",
      "agree/promise/decide/offer + to V: agreed to help ✅",
      "admit/deny/mention + V-ing hoặc + that: admitted making a mistake ✅"
    ],
    common_mistakes: [
      { wrong: "She suggested to postpone.", correct: "She suggested postponing.", note: "Suggest + V-ing, không phải 'to'" }
    ]
  },

  gc_review_all: {
    id: "gc_review_all",
    title: "Tổng ôn 12 thì tiếng Anh",
    title_en: "Review: All 12 Tenses",
    level: "B2",
    summary: "Bảng tổng hợp 12 thì — khi nào dùng thì nào.",
    formula: "PRESENT: Simple | Continuous | Perfect | Perfect Continuous\nPAST: Simple | Continuous | Perfect | Perfect Continuous\nFUTURE: Simple | Continuous | Perfect | Perfect Continuous",
    examples: [
      { en: "I work (PS) · I'm working (PC) · I've worked (PP) · I've been working (PPC)", vi: "Hiện tại đơn · Hiện tại tiếp diễn · Hiện tại hoàn thành · HT hoàn thành tiếp diễn" },
      { en: "I worked (PastS) · I was working (PastC) · I had worked (PastP)", vi: "Quá khứ đơn · QK tiếp diễn · QK hoàn thành" },
      { en: "I will work (FS) · I will be working (FC) · I will have worked (FP)", vi: "Tương lai đơn · TL tiếp diễn · TL hoàn thành" }
    ],
    tips: [
      "Thường dùng nhất: Present Simple, Past Simple, Present Perfect, Future (will/going to)",
      "Ít gặp: Past Perfect Continuous, Future Perfect Continuous — chỉ cần hiểu, không cần dùng thành thạo",
      "Mẹo: đọc nhiều tiếng Anh → 'cảm' được thì nào đúng mà không cần phân tích"
    ],
    common_mistakes: []
  },

  gc_linking_words: {
    id: "gc_linking_words",
    title: "Từ nối & Liên kết câu",
    title_en: "Linking Words & Connectors",
    level: "B2",
    summary: "Nói/viết mạch lạc hơn với từ nối phù hợp.",
    formula: "Thêm: also, furthermore, moreover, in addition\nĐối lập: however, although, despite, on the other hand\nKết quả: therefore, as a result, consequently\nVí dụ: for example, for instance, such as\nKết luận: in conclusion, to sum up, overall",
    examples: [
      { en: "Sales increased by 20%. However, costs also rose significantly.", vi: "Doanh thu tăng 20%. Tuy nhiên, chi phí cũng tăng đáng kể." },
      { en: "We need to cut costs. Therefore, we're reducing travel budgets.", vi: "Chúng ta cần giảm chi phí. Do đó, chúng ta sẽ giảm ngân sách đi lại." },
      { en: "Despite the challenges, the team delivered on time.", vi: "Bất chấp khó khăn, nhóm đã hoàn thành đúng hạn." },
      { en: "In addition, we plan to hire two more engineers.", vi: "Ngoài ra, chúng tôi dự định tuyển thêm hai kỹ sư." }
    ],
    tips: [
      "However = nhưng (formal). Dùng SAU dấu chấm hoặc chấm phẩy: '...costs rose. However, ...'",
      "Although = mặc dù. Dùng ĐẦU mệnh đề: 'Although it rained, we continued.'",
      "Despite + N/V-ing: 'Despite the rain...' 'Despite being tired...'"
    ],
    common_mistakes: [
      { wrong: "Although it rained, but we continued.", correct: "Although it rained, we continued.", note: "'Although' và 'but' không dùng cùng nhau" }
    ]
  }
};

// ══════════════════════════════════════════════════════════
//  VOCABULARY — Từ vựng theo chủ đề & tuần
// ══════════════════════════════════════════════════════════

const WORD_SETS = {
  "greetings":        { name: "👋 Chào hỏi",         level: "A1", week: 1 },
  "personal-info":    { name: "👤 Thông tin cá nhân", level: "A1", week: 1 },
  "daily-routines":   { name: "🌅 Thói quen",        level: "A1", week: 2 },
  "time-expressions": { name: "⏰ Thời gian",         level: "A1", week: 2 },
  "actions":          { name: "🏃 Hành động",         level: "A2", week: 3 },
  "descriptions":     { name: "🎨 Mô tả",            level: "A2", week: 3 },
  "past-time":        { name: "📅 Quá khứ",           level: "A2", week: 4 },
  "storytelling":     { name: "📖 Kể chuyện",         level: "A2", week: 4 },
  "plans-goals":      { name: "🎯 Mục tiêu",         level: "A2", week: 5 },
  "workplace-core":   { name: "🏢 Công sở",           level: "B1", week: 5 },
  "experience":       { name: "🌟 Kinh nghiệm",      level: "B1", week: 6 },
  "email-vocab":      { name: "✉️ Email",              level: "B1", week: 6 },
  "meeting-vocab":    { name: "🎙️ Họp",               level: "B1", week: 7 },
  "suggestions":      { name: "💡 Đề xuất",           level: "B1", week: 7 },
  "formal-writing":   { name: "📝 Viết formal",       level: "B1", week: 8 },
  "email-phrases":    { name: "📧 Mẫu câu email",     level: "B1", week: 8 },
  "office-comm":      { name: "🗣️ Giao tiếp VP",      level: "B2", week: 9 },
  "presentation-vocab":{ name: "📊 Thuyết trình",     level: "B2", week: 9 },
  "detailed-desc":    { name: "🔍 Mô tả chi tiết",    level: "B2", week: 10 },
  "phrasal-verbs":    { name: "🔗 Phrasal Verbs",     level: "B2", week: 10 },
  "meetings-adv":     { name: "🏛️ Họp nâng cao",      level: "B2", week: 11 },
  "reporting":        { name: "📋 Báo cáo",           level: "B2", week: 11 },
  "interview":        { name: "💼 Phỏng vấn",         level: "B2", week: 12 },
  "small-talk":       { name: "☕ Small Talk",         level: "B2", week: 12 }
};

const WORDS = [
  // ─── Week 1: Greetings ─────────────────────
  { id:"w001", set:"greetings", word:"introduce", phonetic:"/ˌɪn.trəˈdjuːs/", vn:"giới thiệu", example:"Let me introduce myself — I'm Duc.", context:"Chào hỏi lần đầu", level:"A1" },
  { id:"w002", set:"greetings", word:"nice to meet you", phonetic:"", vn:"rất vui được gặp bạn", example:"Nice to meet you. I've heard great things about your team.", context:"Gặp lần đầu", level:"A1" },
  { id:"w003", set:"greetings", word:"colleague", phonetic:"/ˈkɒl.iːɡ/", vn:"đồng nghiệp", example:"She is my colleague from the marketing department.", context:"Giới thiệu", level:"A1" },
  { id:"w004", set:"greetings", word:"department", phonetic:"/dɪˈpɑːrt.mənt/", vn:"phòng ban", example:"Which department do you work in?", context:"Hỏi thăm", level:"A1" },
  { id:"w005", set:"greetings", word:"pleasure", phonetic:"/ˈpleʒ.ər/", vn:"hân hạnh, niềm vui", example:"It's a pleasure to work with you.", context:"Formal greeting", level:"A1" },

  // ─── Week 1: Personal Info ─────────────────
  { id:"w006", set:"personal-info", word:"occupation", phonetic:"/ˌɒk.jʊˈpeɪ.ʃən/", vn:"nghề nghiệp", example:"What's your occupation?", context:"Hỏi nghề", level:"A1" },
  { id:"w007", set:"personal-info", word:"responsible for", phonetic:"", vn:"chịu trách nhiệm về", example:"I'm responsible for content writing.", context:"Mô tả công việc", level:"A1" },
  { id:"w008", set:"personal-info", word:"experience", phonetic:"/ɪkˈspɪə.ri.əns/", vn:"kinh nghiệm", example:"I have 5 years of experience in marketing.", context:"CV/phỏng vấn", level:"A1" },
  { id:"w009", set:"personal-info", word:"based in", phonetic:"", vn:"đặt trụ sở tại", example:"Our company is based in Ho Chi Minh City.", context:"Giới thiệu công ty", level:"A1" },
  { id:"w010", set:"personal-info", word:"currently", phonetic:"/ˈkʌr.ənt.li/", vn:"hiện tại, đang", example:"I'm currently working on a new project.", context:"Nói về hiện tại", level:"A1" },

  // ─── Week 2: Daily Routines ─────────────────
  { id:"w011", set:"daily-routines", word:"commute", phonetic:"/kəˈmjuːt/", vn:"đi lại (đi làm)", example:"I commute to work by motorbike.", context:"Di chuyển", level:"A1" },
  { id:"w012", set:"daily-routines", word:"schedule", phonetic:"/ˈʃedʒ.uːl/", vn:"lịch trình, sắp xếp lịch", example:"Let me check my schedule for tomorrow.", context:"Lên lịch", level:"A1" },
  { id:"w013", set:"daily-routines", word:"deadline", phonetic:"/ˈded.laɪn/", vn:"hạn chót", example:"The deadline for this project is next Friday.", context:"Công việc", level:"A1" },
  { id:"w014", set:"daily-routines", word:"prioritize", phonetic:"/praɪˈɒr.ɪ.taɪz/", vn:"ưu tiên", example:"I need to prioritize my tasks for today.", context:"Quản lý thời gian", level:"A2" },
  { id:"w015", set:"daily-routines", word:"productive", phonetic:"/prəˈdʌk.tɪv/", vn:"năng suất, hiệu quả", example:"I feel most productive in the morning.", context:"Làm việc", level:"A2" },

  // ─── Week 2: Time Expressions ───────────────
  { id:"w016", set:"time-expressions", word:"frequently", phonetic:"/ˈfriː.kwənt.li/", vn:"thường xuyên", example:"We frequently have team meetings.", context:"Tần suất", level:"A1" },
  { id:"w017", set:"time-expressions", word:"occasionally", phonetic:"/əˈkeɪ.ʒən.əl.i/", vn:"thỉnh thoảng", example:"I occasionally work overtime.", context:"Tần suất", level:"A2" },
  { id:"w018", set:"time-expressions", word:"on time", phonetic:"", vn:"đúng giờ", example:"Please make sure to arrive on time.", context:"Đúng hẹn", level:"A1" },
  { id:"w019", set:"time-expressions", word:"ahead of schedule", phonetic:"", vn:"trước tiến độ", example:"The project is ahead of schedule.", context:"Dự án", level:"A2" },
  { id:"w020", set:"time-expressions", word:"behind schedule", phonetic:"", vn:"chậm tiến độ", example:"We're a bit behind schedule on this task.", context:"Dự án", level:"A2" },

  // ─── Week 3: Actions ────────────────────────
  { id:"w021", set:"actions", word:"submit", phonetic:"/səbˈmɪt/", vn:"nộp, gửi (chính thức)", example:"Please submit your report by end of day.", context:"Nộp bài/báo cáo", level:"A2" },
  { id:"w022", set:"actions", word:"approve", phonetic:"/əˈpruːv/", vn:"phê duyệt", example:"The manager needs to approve the budget.", context:"Quy trình", level:"A2" },
  { id:"w023", set:"actions", word:"postpone", phonetic:"/pəʊstˈpəʊn/", vn:"hoãn lại", example:"We decided to postpone the meeting to next week.", context:"Dời lịch", level:"A2" },
  { id:"w024", set:"actions", word:"implement", phonetic:"/ˈɪm.plɪ.ment/", vn:"triển khai, thực hiện", example:"We will implement the new system next month.", context:"Dự án", level:"B1" },
  { id:"w025", set:"actions", word:"collaborate", phonetic:"/kəˈlæb.ə.reɪt/", vn:"cộng tác, phối hợp", example:"Our teams need to collaborate more closely.", context:"Làm việc nhóm", level:"B1" },

  // ─── Week 3: Descriptions ──────────────────
  { id:"w026", set:"descriptions", word:"efficient", phonetic:"/ɪˈfɪʃ.ənt/", vn:"hiệu quả (ít lãng phí)", example:"This new process is much more efficient.", context:"Quy trình", level:"A2" },
  { id:"w027", set:"descriptions", word:"challenging", phonetic:"/ˈtʃæl.ɪn.dʒɪŋ/", vn:"thử thách, khó khăn (tích cực)", example:"It was challenging but rewarding.", context:"Đánh giá công việc", level:"A2" },
  { id:"w028", set:"descriptions", word:"straightforward", phonetic:"/ˌstreɪtˈfɔː.wəd/", vn:"đơn giản, dễ hiểu", example:"The instructions are quite straightforward.", context:"Hướng dẫn", level:"A2" },
  { id:"w029", set:"descriptions", word:"outstanding", phonetic:"/aʊtˈstæn.dɪŋ/", vn:"xuất sắc, nổi bật", example:"She did an outstanding job on the presentation.", context:"Khen ngợi", level:"B1" },
  { id:"w030", set:"descriptions", word:"overwhelming", phonetic:"/ˌəʊ.vəˈwel.mɪŋ/", vn:"quá sức, áp đảo", example:"The amount of work is a bit overwhelming.", context:"Áp lực", level:"B1" },

  // ─── Week 4: Past Time ─────────────────────
  { id:"w031", set:"past-time", word:"previously", phonetic:"/ˈpriː.vi.əs.li/", vn:"trước đây", example:"I previously worked at a startup.", context:"Kinh nghiệm", level:"A2" },
  { id:"w032", set:"past-time", word:"eventually", phonetic:"/ɪˈven.tʃu.ə.li/", vn:"cuối cùng (sau thời gian dài)", example:"We eventually found a solution to the problem.", context:"Kể chuyện", level:"A2" },
  { id:"w033", set:"past-time", word:"gradually", phonetic:"/ˈɡrædʒ.u.ə.li/", vn:"dần dần", example:"The company gradually expanded to 5 cities.", context:"Phát triển", level:"A2" },
  { id:"w034", set:"past-time", word:"unexpected", phonetic:"/ˌʌn.ɪkˈspek.tɪd/", vn:"bất ngờ, không lường trước", example:"We faced some unexpected challenges.", context:"Vấn đề", level:"A2" },
  { id:"w035", set:"past-time", word:"milestone", phonetic:"/ˈmaɪl.stəʊn/", vn:"cột mốc quan trọng", example:"Reaching 1000 customers was a major milestone.", context:"Thành tích", level:"B1" },

  // ─── Week 4: Storytelling ──────────────────
  { id:"w036", set:"storytelling", word:"meanwhile", phonetic:"/ˈmiːn.waɪl/", vn:"trong khi đó", example:"The team was coding. Meanwhile, I was writing the docs.", context:"Kể song song", level:"A2" },
  { id:"w037", set:"storytelling", word:"turn out", phonetic:"", vn:"hóa ra, kết quả là", example:"It turned out to be a great decision.", context:"Kết quả", level:"A2" },
  { id:"w038", set:"storytelling", word:"overcome", phonetic:"/ˌəʊ.vəˈkʌm/", vn:"vượt qua (khó khăn)", example:"We had to overcome several obstacles.", context:"Thử thách", level:"B1" },
  { id:"w039", set:"storytelling", word:"accomplish", phonetic:"/əˈkʌm.plɪʃ/", vn:"hoàn thành, đạt được", example:"We accomplished all our goals for Q3.", context:"Thành tích", level:"B1" },
  { id:"w040", set:"storytelling", word:"setback", phonetic:"/ˈset.bæk/", vn:"trở ngại, bước lùi", example:"The delay was a temporary setback.", context:"Khó khăn", level:"B1" },

  // ─── Week 5: Plans & Goals ─────────────────
  { id:"w041", set:"plans-goals", word:"objective", phonetic:"/əbˈdʒek.tɪv/", vn:"mục tiêu (cụ thể)", example:"Our main objective this quarter is to increase sales.", context:"Kế hoạch", level:"B1" },
  { id:"w042", set:"plans-goals", word:"strategy", phonetic:"/ˈstræt.ə.dʒi/", vn:"chiến lược", example:"We need a new marketing strategy.", context:"Lập kế hoạch", level:"B1" },
  { id:"w043", set:"plans-goals", word:"initiative", phonetic:"/ɪˈnɪʃ.ə.tɪv/", vn:"sáng kiến, dự án mới", example:"The company launched a new training initiative.", context:"Dự án", level:"B1" },
  { id:"w044", set:"plans-goals", word:"feasible", phonetic:"/ˈfiː.zə.bəl/", vn:"khả thi", example:"Is this timeline feasible?", context:"Đánh giá", level:"B2" },
  { id:"w045", set:"plans-goals", word:"ambitious", phonetic:"/æmˈbɪʃ.əs/", vn:"tham vọng (tích cực)", example:"It's an ambitious goal, but achievable.", context:"Mục tiêu", level:"B1" },

  // ─── Week 5: Workplace Core ─────────────────
  { id:"w046", set:"workplace-core", word:"agenda", phonetic:"/əˈdʒendə/", vn:"chương trình nghị sự", example:"Could you send me the agenda for tomorrow's meeting?", context:"Cuộc họp", level:"B1" },
  { id:"w047", set:"workplace-core", word:"allocate", phonetic:"/ˈæləkeɪt/", vn:"phân bổ", example:"We need to allocate more budget to marketing.", context:"Nguồn lực", level:"B2" },
  { id:"w048", set:"workplace-core", word:"bottleneck", phonetic:"/ˈbɒtlnek/", vn:"điểm nghẽn", example:"The approval process is the main bottleneck.", context:"Quy trình", level:"B2" },
  { id:"w049", set:"workplace-core", word:"capacity", phonetic:"/kəˈpæsɪti/", vn:"năng lực, sức chứa", example:"We're running at full capacity.", context:"Hoạt động", level:"B1" },
  { id:"w050", set:"workplace-core", word:"stakeholder", phonetic:"/ˈsteɪkˌhəʊldər/", vn:"bên liên quan", example:"We need buy-in from all stakeholders.", context:"Dự án", level:"B2" },

  // ─── Week 6: Experience ─────────────────────
  { id:"w051", set:"experience", word:"proficient", phonetic:"/prəˈfɪʃ.ənt/", vn:"thành thạo", example:"I'm proficient in Excel and Python.", context:"Kỹ năng", level:"B1" },
  { id:"w052", set:"experience", word:"expertise", phonetic:"/ˌek.spɜːˈtiːz/", vn:"chuyên môn sâu", example:"Her expertise is in digital marketing.", context:"Năng lực", level:"B2" },
  { id:"w053", set:"experience", word:"qualification", phonetic:"/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/", vn:"bằng cấp, trình độ", example:"What qualifications do you need for this role?", context:"Tuyển dụng", level:"B1" },
  { id:"w054", set:"experience", word:"demonstrate", phonetic:"/ˈdem.ən.streɪt/", vn:"chứng minh, trình bày", example:"Can you demonstrate how this feature works?", context:"Thuyết trình", level:"B1" },
  { id:"w055", set:"experience", word:"mentorship", phonetic:"/ˈmen.tɔː.ʃɪp/", vn:"sự hướng dẫn, cố vấn", example:"The company offers a mentorship program for new employees.", context:"Phát triển", level:"B2" },

  // ─── Week 6: Email Vocab ────────────────────
  { id:"w056", set:"email-vocab", word:"acknowledge", phonetic:"/əkˈnɒl.ɪdʒ/", vn:"xác nhận đã nhận", example:"I am writing to acknowledge receipt of your proposal.", context:"Email formal", level:"B1" },
  { id:"w057", set:"email-vocab", word:"clarification", phonetic:"/ˌklær.ɪ.fɪˈkeɪ.ʃən/", vn:"sự làm rõ", example:"I would appreciate clarification on the new policy.", context:"Hỏi thêm", level:"B1" },
  { id:"w058", set:"email-vocab", word:"follow up", phonetic:"", vn:"theo dõi, nhắc lại", example:"I'm following up on my previous email.", context:"Nhắc việc", level:"B1" },
  { id:"w059", set:"email-vocab", word:"attachment", phonetic:"/əˈtætʃ.mənt/", vn:"tệp đính kèm", example:"Please find the report as an attachment.", context:"Gửi file", level:"A2" },
  { id:"w060", set:"email-vocab", word:"regarding", phonetic:"/rɪˈɡɑː.dɪŋ/", vn:"về việc, liên quan đến", example:"I'm writing regarding the job opening.", context:"Subject email", level:"B1" },

  // ─── Week 7: Meeting Vocab ──────────────────
  { id:"w061", set:"meeting-vocab", word:"consensus", phonetic:"/kənˈsensəs/", vn:"sự đồng thuận", example:"We need to reach a consensus before moving forward.", context:"Quyết định nhóm", level:"B2" },
  { id:"w062", set:"meeting-vocab", word:"facilitate", phonetic:"/fəˈsɪl.ɪ.teɪt/", vn:"điều phối", example:"She facilitated the brainstorming session.", context:"Dẫn dắt", level:"B2" },
  { id:"w063", set:"meeting-vocab", word:"tentative", phonetic:"/ˈten.tə.tɪv/", vn:"tạm thời, chưa chắc", example:"We have a tentative meeting time — I'll confirm tomorrow.", context:"Lên lịch", level:"B2" },
  { id:"w064", set:"meeting-vocab", word:"action item", phonetic:"", vn:"việc cần làm sau họp", example:"Let's review the action items from last meeting.", context:"Kết thúc họp", level:"B1" },
  { id:"w065", set:"meeting-vocab", word:"adjourn", phonetic:"/əˈdʒɜːn/", vn:"tạm dừng (cuộc họp)", example:"Let's adjourn the meeting and continue tomorrow.", context:"Kết thúc", level:"B2" },

  // ─── Week 7: Suggestions ────────────────────
  { id:"w066", set:"suggestions", word:"propose", phonetic:"/prəˈpəʊz/", vn:"đề xuất", example:"I'd like to propose a new approach.", context:"Ý tưởng", level:"B1" },
  { id:"w067", set:"suggestions", word:"recommend", phonetic:"/ˌrek.əˈmend/", vn:"khuyến nghị", example:"I would recommend hiring a consultant.", context:"Lời khuyên", level:"B1" },
  { id:"w068", set:"suggestions", word:"alternative", phonetic:"/ɔːlˈtɜː.nə.tɪv/", vn:"phương án thay thế", example:"Do we have any alternatives?", context:"Tìm giải pháp", level:"B1" },
  { id:"w069", set:"suggestions", word:"compromise", phonetic:"/ˈkɒm.prə.maɪz/", vn:"thỏa hiệp", example:"We need to find a compromise that works for both sides.", context:"Đàm phán", level:"B2" },
  { id:"w070", set:"suggestions", word:"consider", phonetic:"/kənˈsɪd.ər/", vn:"cân nhắc", example:"Have you considered outsourcing this task?", context:"Đánh giá", level:"A2" },

  // ─── Week 8: Formal Writing ─────────────────
  { id:"w071", set:"formal-writing", word:"furthermore", phonetic:"/ˌfɜː.ðəˈmɔːr/", vn:"hơn nữa, thêm vào đó", example:"The plan is feasible. Furthermore, it's cost-effective.", context:"Liên kết", level:"B1" },
  { id:"w072", set:"formal-writing", word:"nevertheless", phonetic:"/ˌnev.ə.ðəˈles/", vn:"tuy nhiên, dù vậy", example:"The results were disappointing. Nevertheless, we learned a lot.", context:"Đối lập", level:"B2" },
  { id:"w073", set:"formal-writing", word:"substantial", phonetic:"/səbˈstæn.ʃəl/", vn:"đáng kể, quan trọng", example:"We've seen a substantial improvement in quality.", context:"Báo cáo", level:"B2" },
  { id:"w074", set:"formal-writing", word:"whereas", phonetic:"/weərˈæz/", vn:"trong khi, trái lại", example:"Team A finished early, whereas Team B needed more time.", context:"So sánh", level:"B2" },
  { id:"w075", set:"formal-writing", word:"consequently", phonetic:"/ˈkɒn.sɪ.kwənt.li/", vn:"do đó, kết quả là", example:"Sales dropped 15%. Consequently, we're revising our strategy.", context:"Kết quả", level:"B2" },

  // ─── Week 8: Email Phrases ──────────────────
  { id:"w076", set:"email-phrases", word:"I am writing to", phonetic:"", vn:"Tôi viết thư này để...", example:"I am writing to inquire about the job opening.", context:"Mở đầu email", level:"B1" },
  { id:"w077", set:"email-phrases", word:"please find attached", phonetic:"", vn:"xin gửi kèm theo", example:"Please find attached the quarterly report.", context:"Đính kèm", level:"B1" },
  { id:"w078", set:"email-phrases", word:"at your earliest convenience", phonetic:"", vn:"khi bạn thuận tiện nhất", example:"Please respond at your earliest convenience.", context:"Yêu cầu trả lời", level:"B1" },
  { id:"w079", set:"email-phrases", word:"I look forward to", phonetic:"", vn:"tôi mong chờ", example:"I look forward to hearing from you.", context:"Kết thúc email", level:"B1" },
  { id:"w080", set:"email-phrases", word:"do not hesitate to", phonetic:"", vn:"đừng ngần ngại", example:"Please do not hesitate to contact me if you need help.", context:"Kết thúc email", level:"B1" },

  // ─── Week 9: Office Communication ───────────
  { id:"w081", set:"office-comm", word:"delegate", phonetic:"/ˈdel.ɪ.ɡeɪt/", vn:"ủy thác, giao việc", example:"You need to learn to delegate tasks effectively.", context:"Quản lý", level:"B2" },
  { id:"w082", set:"office-comm", word:"escalate", phonetic:"/ˈes.kə.leɪt/", vn:"đẩy lên cấp trên", example:"If the issue persists, we should escalate it to management.", context:"Vấn đề", level:"B2" },
  { id:"w083", set:"office-comm", word:"transparent", phonetic:"/trænˈspær.ənt/", vn:"minh bạch", example:"We need to be transparent about the challenges we face.", context:"Giao tiếp", level:"B1" },
  { id:"w084", set:"office-comm", word:"accountable", phonetic:"/əˈkaʊn.tə.bəl/", vn:"có trách nhiệm giải trình", example:"Each team member is accountable for their deliverables.", context:"Trách nhiệm", level:"B2" },
  { id:"w085", set:"office-comm", word:"constructive", phonetic:"/kənˈstrʌk.tɪv/", vn:"mang tính xây dựng", example:"Please give constructive feedback, not just criticism.", context:"Phản hồi", level:"B1" },

  // ─── Week 9: Presentation Vocab ─────────────
  { id:"w086", set:"presentation-vocab", word:"compelling", phonetic:"/kəmˈpel.ɪŋ/", vn:"thuyết phục mạnh mẽ", example:"She made a compelling case for the new product.", context:"Lập luận", level:"B2" },
  { id:"w087", set:"presentation-vocab", word:"takeaway", phonetic:"/ˈteɪk.ə.weɪ/", vn:"thông điệp chính", example:"The key takeaway from today's presentation is...", context:"Kết luận", level:"B1" },
  { id:"w088", set:"presentation-vocab", word:"insight", phonetic:"/ˈɪn.saɪt/", vn:"cái nhìn sâu sắc", example:"The data provides valuable insights into customer behavior.", context:"Phân tích", level:"B2" },
  { id:"w089", set:"presentation-vocab", word:"transition", phonetic:"/trænˈzɪʃ.ən/", vn:"chuyển tiếp", example:"Let me transition to the next topic.", context:"Thuyết trình", level:"B1" },
  { id:"w090", set:"presentation-vocab", word:"summarize", phonetic:"/ˈsʌm.ər.aɪz/", vn:"tóm tắt", example:"To summarize, we have three main priorities.", context:"Kết luận", level:"B1" },

  // ─── Week 10: Detailed Descriptions ─────────
  { id:"w091", set:"detailed-desc", word:"comprehensive", phonetic:"/ˌkɒm.prɪˈhen.sɪv/", vn:"toàn diện", example:"We need a comprehensive analysis of the market.", context:"Báo cáo", level:"B2" },
  { id:"w092", set:"detailed-desc", word:"thorough", phonetic:"/ˈθʌr.ə/", vn:"kỹ lưỡng, cặn kẽ", example:"Please do a thorough review before submitting.", context:"Kiểm tra", level:"B2" },
  { id:"w093", set:"detailed-desc", word:"adequate", phonetic:"/ˈæd.ɪ.kwət/", vn:"đầy đủ, tương xứng", example:"Do we have adequate resources for this project?", context:"Đánh giá", level:"B1" },
  { id:"w094", set:"detailed-desc", word:"significant", phonetic:"/sɪɡˈnɪf.ɪ.kənt/", vn:"đáng kể, quan trọng", example:"There has been a significant increase in traffic.", context:"Số liệu", level:"B1" },
  { id:"w095", set:"detailed-desc", word:"deteriorate", phonetic:"/dɪˈtɪə.ri.ə.reɪt/", vn:"xấu đi", example:"If we don't act, the situation will deteriorate.", context:"Cảnh báo", level:"B2" },

  // ─── Week 10: Phrasal Verbs ─────────────────
  { id:"w096", set:"phrasal-verbs", word:"bring up", phonetic:"", vn:"đề cập, nêu ra", example:"I'd like to bring up the issue of team communication.", context:"Cuộc họp", level:"B1" },
  { id:"w097", set:"phrasal-verbs", word:"break down", phonetic:"", vn:"chia nhỏ, phân tích", example:"Let me break down the costs for you.", context:"Phân tích", level:"B1" },
  { id:"w098", set:"phrasal-verbs", word:"carry out", phonetic:"", vn:"thực hiện, tiến hành", example:"We need to carry out a thorough investigation.", context:"Hành động", level:"B1" },
  { id:"w099", set:"phrasal-verbs", word:"come up with", phonetic:"", vn:"nghĩ ra, đề xuất", example:"Can anyone come up with a better solution?", context:"Brainstorm", level:"B1" },
  { id:"w100", set:"phrasal-verbs", word:"figure out", phonetic:"", vn:"tìm ra, hiểu được", example:"We need to figure out why sales dropped.", context:"Giải quyết", level:"B1" },

  // ─── Week 11: Meetings Advanced ─────────────
  { id:"w101", set:"meetings-adv", word:"minutes", phonetic:"/ˈmɪn.ɪts/", vn:"biên bản họp", example:"Could you take the minutes of today's meeting?", context:"Ghi chép", level:"B1" },
  { id:"w102", set:"meetings-adv", word:"motion", phonetic:"/ˈməʊ.ʃən/", vn:"kiến nghị (trong họp)", example:"I'd like to make a motion to table this discussion.", context:"Formal meeting", level:"B2" },
  { id:"w103", set:"meetings-adv", word:"unanimous", phonetic:"/juːˈnæn.ɪ.məs/", vn:"nhất trí, đồng lòng", example:"The decision was unanimous.", context:"Bỏ phiếu", level:"B2" },
  { id:"w104", set:"meetings-adv", word:"defer", phonetic:"/dɪˈfɜːr/", vn:"hoãn lại; nhường quyền", example:"I'll defer to your expertise on this matter.", context:"Lịch sự", level:"B2" },
  { id:"w105", set:"meetings-adv", word:"recap", phonetic:"/ˈriːkæp/", vn:"tóm tắt lại", example:"Let me quickly recap what we decided today.", context:"Kết thúc họp", level:"B1" },

  // ─── Week 11: Reporting ─────────────────────
  { id:"w106", set:"reporting", word:"accordingly", phonetic:"/əˈkɔː.dɪŋ.li/", vn:"theo đó, tương ứng", example:"The budget has been reduced. Please plan accordingly.", context:"Báo cáo", level:"B2" },
  { id:"w107", set:"reporting", word:"outline", phonetic:"/ˈaʊt.laɪn/", vn:"phác thảo, trình bày khái quát", example:"I'll outline the main points of the proposal.", context:"Tóm tắt", level:"B1" },
  { id:"w108", set:"reporting", word:"highlight", phonetic:"/ˈhaɪ.laɪt/", vn:"nhấn mạnh, nêu bật", example:"I want to highlight three key achievements.", context:"Trình bày", level:"B1" },
  { id:"w109", set:"reporting", word:"benchmark", phonetic:"/ˈbentʃ.mɑːk/", vn:"tiêu chuẩn tham chiếu", example:"Our conversion rate is above the industry benchmark.", context:"So sánh", level:"B2" },
  { id:"w110", set:"reporting", word:"forecast", phonetic:"/ˈfɔː.kɑːst/", vn:"dự báo", example:"The sales forecast for Q2 looks promising.", context:"Dự đoán", level:"B2" },

  // ─── Week 12: Interview ─────────────────────
  { id:"w111", set:"interview", word:"strengths", phonetic:"/streŋθs/", vn:"điểm mạnh", example:"What would you say are your greatest strengths?", context:"Phỏng vấn", level:"B1" },
  { id:"w112", set:"interview", word:"achievements", phonetic:"/əˈtʃiːv.mənts/", vn:"thành tích", example:"Tell me about your key achievements.", context:"Phỏng vấn", level:"B1" },
  { id:"w113", set:"interview", word:"contribute", phonetic:"/kənˈtrɪb.juːt/", vn:"đóng góp", example:"How can you contribute to our team?", context:"Phỏng vấn", level:"B1" },
  { id:"w114", set:"interview", word:"aspire", phonetic:"/əˈspaɪər/", vn:"khao khát, hướng đến", example:"I aspire to become a team lead within two years.", context:"Mục tiêu", level:"B2" },
  { id:"w115", set:"interview", word:"leverage", phonetic:"/ˈlev.ər.ɪdʒ/", vn:"tận dụng", example:"I want to leverage my bilingual skills in this role.", context:"Giá trị bản thân", level:"B2" },

  // ─── Week 12: Small Talk ────────────────────
  { id:"w116", set:"small-talk", word:"How's it going?", phonetic:"", vn:"Dạo này sao rồi?", example:"Hey! How's it going? — Pretty good, thanks!", context:"Chào hỏi thân mật", level:"A2" },
  { id:"w117", set:"small-talk", word:"What do you do for fun?", phonetic:"", vn:"Bạn thích làm gì khi rảnh?", example:"What do you do for fun? — I enjoy hiking and photography.", context:"Tìm hiểu sở thích", level:"A2" },
  { id:"w118", set:"small-talk", word:"grab a coffee", phonetic:"", vn:"đi uống cà phê", example:"Want to grab a coffee after the meeting?", context:"Mời social", level:"A2" },
  { id:"w119", set:"small-talk", word:"catch up", phonetic:"", vn:"cập nhật tin tức, hỏi thăm", example:"Let's catch up over lunch sometime.", context:"Giữ liên lạc", level:"A2" },
  { id:"w120", set:"small-talk", word:"It was great chatting!", phonetic:"", vn:"Nói chuyện vui quá!", example:"It was great chatting! Let's do it again.", context:"Chào tạm biệt", level:"A2" }
];

// ══════════════════════════════════════════════════════════
//  QUIZZES — Scenario-based, tagged by week
// ══════════════════════════════════════════════════════════

const QUIZZES = [
  // Week 1-2
  { scenario:"Ngày đầu đi làm", question:"Bạn muốn giới thiệu bản thân. Câu nào tự nhiên nhất?", options:["I am Duc. I work content.","Hi, I'm Duc. I work in the content team.","My name is Duc and I am doing content.","Hello I Duc from content."], correct:1, explanation:"'Hi, I'm Duc. I work in the content team.' — tự nhiên, đúng ngữ pháp, dùng 'in the content team'.", tag:"w1" },
  { scenario:"Hỏi đồng nghiệp mới", question:"Bạn muốn hỏi đồng nghiệp mới làm ở phòng nào. Chọn câu đúng:", options:["What department are you in?","What department you are?","Which department you work?","Where is your department?"], correct:0, explanation:"'What department are you in?' — cấu trúc câu hỏi đúng với 'are you in'.", tag:"w1" },
  { scenario:"Nói về thói quen", question:"Điền vào chỗ trống: 'She always ___ to work by bus.'", options:["go","goes","going","is go"], correct:1, explanation:"He/She/It + V-s/es. 'She goes' — quy tắc ngôi thứ 3 số ít ở thì hiện tại đơn.", tag:"w2" },
  { scenario:"Trạng từ tần suất", question:"Chọn câu có vị trí trạng từ ĐÚNG:", options:["I go always to the gym.","Always I go to the gym.","I always go to the gym.","I go to always the gym."], correct:2, explanation:"Trạng từ tần suất đứng TRƯỚC động từ thường: 'I always go'.", tag:"w2" },

  // Week 3-4
  { scenario:"Đang họp", question:"Sếp hỏi 'What are you working on?' — bạn đang viết báo cáo. Trả lời:", options:["I work on the report.","I'm working on the quarterly report.","I worked on report.","I will work on report."], correct:1, explanation:"Đang diễn ra → Present Continuous: 'I'm working on the quarterly report.'", tag:"w3" },
  { scenario:"Kể về dự án trước", question:"Bạn muốn kể về một dự án đã hoàn thành tháng trước. Chọn thì đúng:", options:["We finish the project last month.","We are finishing the project last month.","We finished the project last month.","We have finish the project last month."], correct:2, explanation:"'Last month' = thời gian cụ thể trong quá khứ → Past Simple: 'finished'.", tag:"w4" },
  { scenario:"Irregular verbs", question:"Quá khứ của 'write - wrote - ???':", options:["writed","written","wrote","writing"], correct:1, explanation:"write → wrote → written. V3 (past participle) của 'write' là 'written'.", tag:"w4" },

  // Week 5-6
  { scenario:"Lên kế hoạch", question:"Bạn đã lên lịch họp với khách hàng ngày mai. Nói:", options:["I will meet the client tomorrow.","I'm going to meet the client tomorrow.","I meet the client tomorrow.","I am meet the client tomorrow."], correct:1, explanation:"Kế hoạch đã lên từ trước → 'going to': 'I'm going to meet the client tomorrow.'", tag:"w5" },
  { scenario:"Kinh nghiệm", question:"Bạn đã từng đến Singapore, không nói cụ thể khi nào:", options:["I went to Singapore.","I have been to Singapore.","I had been to Singapore.","I was going to Singapore."], correct:1, explanation:"Kinh nghiệm không nêu thời gian → Present Perfect: 'I have been to Singapore.'", tag:"w6" },
  { scenario:"Since vs For", question:"'I have worked here ___ 2020.'", options:["for","since","from","during"], correct:1, explanation:"'Since' + mốc thời gian (2020). 'For' + khoảng thời gian (3 years).", tag:"w6" },

  // Week 7-8
  { scenario:"Điều kiện", question:"'If we ___ early, we'll grab lunch together.'", options:["will finish","finished","finish","are finishing"], correct:2, explanation:"Type 1: If + Present Simple → will + V. Mệnh đề if KHÔNG dùng 'will'.", tag:"w7" },
  { scenario:"Giả định", question:"'If I ___ the manager, I would change the policy.'", options:["am","was","were","will be"], correct:2, explanation:"Type 2 → 'were' cho tất cả ngôi (formal): 'If I were the manager...'", tag:"w7" },
  { scenario:"Passive voice", question:"Chuyển sang bị động: 'The team submitted the report.'", options:["The report was submitted by the team.","The report is submitted by the team.","The report submitted the team.","The team was submitted the report."], correct:0, explanation:"Past Simple Passive: was/were + V3. 'The report was submitted by the team.'", tag:"w8" },
  { scenario:"Email formal", question:"Kết thúc email formal cho khách hàng. Chọn câu phù hợp nhất:", options:["Thanks! Talk soon.","I look forward to hearing from you.","Bye bye!","Write me back when you can."], correct:1, explanation:"'I look forward to hearing from you.' — chuẩn formal, lịch sự, chuyên nghiệp.", tag:"w8" },

  // Week 9-10
  { scenario:"Yêu cầu lịch sự", question:"Bạn muốn nhờ sếp duyệt tài liệu. Câu nào lịch sự nhất?", options:["Approve this document.","Can you approve this?","Could you please review and approve this document?","You should approve this document."], correct:2, explanation:"'Could you please...' — lịch sự, formal, phù hợp với sếp.", tag:"w9" },
  { scenario:"Modal verbs", question:"'You ___ submit the report by Friday. It's mandatory.'", options:["should","might","must","could"], correct:2, explanation:"'Must' = bắt buộc (mandatory). 'Should' chỉ là lời khuyên.", tag:"w9" },
  { scenario:"Relative clause", question:"Chọn câu ĐÚNG:", options:["The person which called is waiting.","The person who called is waiting.","The person what called is waiting.","The person called is waiting."], correct:1, explanation:"'Who' dùng cho NGƯỜI. 'Which' dùng cho VẬT.", tag:"w10" },
  { scenario:"Phrasal verbs", question:"'Let me ___ the costs for you.' (phân tích chi tiết)", options:["break down","break up","break in","break out"], correct:0, explanation:"'Break down' = chia nhỏ, phân tích. 'Break up' = chia tay/vỡ.", tag:"w10" },

  // Week 11-12
  { scenario:"Reported speech", question:"Direct: 'I will finish it tomorrow.' → She said she ___ finish it ___.", options:["will / tomorrow","would / the next day","will / the next day","would / tomorrow"], correct:1, explanation:"Will → Would. Tomorrow → the next day. Lùi thì + đổi trạng từ thời gian.", tag:"w11" },
  { scenario:"Phỏng vấn", question:"Nhà tuyển dụng hỏi 'Tell me about yourself.' Cách trả lời tốt nhất?", options:["I am 28 years old and I live in HCMC.","I'm Duc, a content writer with 5 years of experience in e-commerce.","I like to play games and watch movies.","My parents are teachers and I have one sister."], correct:1, explanation:"Tập trung vào kinh nghiệm chuyên môn, ngắn gọn, relevant với công việc.", tag:"w12" },
  { scenario:"Small talk", question:"Đồng nghiệp nước ngoài mới vào. Câu mở đầu conversation tốt nhất?", options:["How much is your salary?","How are you finding it here so far?","You look tired today.","Where are you from? How old are you?"], correct:1, explanation:"'How are you finding it here?' — thân thiện, an toàn, thể hiện quan tâm. Tránh hỏi lương, tuổi, ngoại hình.", tag:"w12" }
];

// ══════════════════════════════════════════════════════════
//  PHRASES — 60 cụm từ thực tế trong công việc
// ══════════════════════════════════════════════════════════

const PHRASES = [
  // Chào hỏi & giới thiệu
  { phrase: "Nice to meet you!", vn: "Rất vui được gặp bạn!", context: "Chào hỏi", tip: "Dùng khi gặp lần đầu. Reply: 'Nice to meet you too!'" },
  { phrase: "How's it going?", vn: "Dạo này sao rồi?", context: "Chào hỏi", tip: "Thân mật hơn 'How are you?' — dùng với đồng nghiệp" },
  { phrase: "I'm responsible for...", vn: "Tôi chịu trách nhiệm về...", context: "Giới thiệu", tip: "Mô tả công việc: 'I'm responsible for content writing.'" },
  { phrase: "I've been working here for...", vn: "Tôi đã làm ở đây được...", context: "Giới thiệu", tip: "Present Perfect + for: 'I've been working here for 3 years.'" },
  { phrase: "What brings you here?", vn: "Điều gì đưa bạn đến đây?", context: "Small talk", tip: "Lịch sự hỏi lý do — tại sự kiện, hội nghị" },

  // Email
  { phrase: "I am writing to inquire about...", vn: "Tôi viết thư này để hỏi về...", context: "Email", tip: "Mở đầu email hỏi thông tin — formal" },
  { phrase: "Thank you for your prompt response.", vn: "Cảm ơn bạn đã phản hồi nhanh chóng.", context: "Email", tip: "Dùng khi người kia trả lời nhanh" },
  { phrase: "Could you please clarify...?", vn: "Bạn vui lòng giải thích rõ hơn...?", context: "Email", tip: "Hỏi khi chưa hiểu — lịch sự" },
  { phrase: "Please find attached...", vn: "Xin gửi kèm theo...", context: "Email", tip: "'Please find attached the quarterly report.'" },
  { phrase: "I look forward to hearing from you.", vn: "Tôi mong nhận được phản hồi từ bạn.", context: "Email", tip: "Kết thúc email chuẩn — 'to' + V-ing (không phải 'to hear')" },
  { phrase: "Just following up on...", vn: "Chỉ muốn hỏi thăm về...", context: "Email", tip: "Nhắc nhở lịch sự khi chưa được trả lời" },
  { phrase: "I apologize for the inconvenience.", vn: "Tôi xin lỗi vì sự bất tiện.", context: "Email", tip: "Formal hơn 'Sorry for the trouble'" },
  { phrase: "As per our discussion...", vn: "Theo như cuộc trao đổi của chúng ta...", context: "Email", tip: "Nhắc lại nội dung đã thảo luận" },

  // Cuộc họp
  { phrase: "Let's get started.", vn: "Chúng ta bắt đầu nhé.", context: "Cuộc họp", tip: "Mở đầu cuộc họp" },
  { phrase: "Could you elaborate on that?", vn: "Bạn có thể nói rõ hơn không?", context: "Cuộc họp", tip: "Hỏi thêm chi tiết — lịch sự" },
  { phrase: "I'd like to add something.", vn: "Tôi muốn bổ sung thêm.", context: "Cuộc họp", tip: "Xin phép phát biểu" },
  { phrase: "That's a valid point.", vn: "Đó là ý kiến xác đáng.", context: "Cuộc họp", tip: "Đồng ý/thừa nhận ý kiến người khác" },
  { phrase: "Let me play devil's advocate.", vn: "Cho phép tôi nêu ý kiến ngược.", context: "Cuộc họp", tip: "Trước khi phản biện — rất professional" },
  { phrase: "To sum up...", vn: "Tóm lại...", context: "Cuộc họp", tip: "Kết thúc thảo luận, tóm tắt" },
  { phrase: "Let's table this for now.", vn: "Hãy tạm gác vấn đề này.", context: "Cuộc họp", tip: "'table' (US) = postpone — hoãn thảo luận sau" },
  { phrase: "Who will take the lead on this?", vn: "Ai sẽ phụ trách việc này?", context: "Cuộc họp", tip: "Phân công sau cuộc họp" },

  // Thuyết trình
  { phrase: "Today I'd like to talk about...", vn: "Hôm nay tôi muốn nói về...", context: "Thuyết trình", tip: "Mở đầu thuyết trình" },
  { phrase: "As you can see from this chart...", vn: "Như các bạn có thể thấy từ biểu đồ...", context: "Thuyết trình", tip: "Dẫn dắt đến slide/data" },
  { phrase: "Let me walk you through...", vn: "Hãy để tôi hướng dẫn các bạn qua...", context: "Thuyết trình", tip: "Trình bày từng bước" },
  { phrase: "Moving on to the next point...", vn: "Chuyển sang điểm tiếp theo...", context: "Thuyết trình", tip: "Transition giữa các phần" },
  { phrase: "To put this in perspective...", vn: "Để nhìn rõ hơn...", context: "Thuyết trình", tip: "Trước khi so sánh hoặc giải thích context" },
  { phrase: "In conclusion...", vn: "Kết luận...", context: "Thuyết trình", tip: "Kết thúc — tóm tắt key points" },
  { phrase: "Are there any questions?", vn: "Có câu hỏi nào không?", context: "Thuyết trình", tip: "Mở Q&A" },

  // Đàm phán & đề xuất
  { phrase: "I see your point, but...", vn: "Tôi hiểu ý bạn, nhưng...", context: "Đàm phán", tip: "Phản đối lịch sự — acknowledge trước khi disagree" },
  { phrase: "What if we tried...?", vn: "Nếu chúng ta thử... thì sao?", context: "Đề xuất", tip: "Đề xuất nhẹ nhàng — dùng Type 2 conditional" },
  { phrase: "I would suggest that we...", vn: "Tôi đề nghị chúng ta...", context: "Đề xuất", tip: "Formal suggestion" },
  { phrase: "Let's meet halfway.", vn: "Hãy gặp nhau ở giữa (thỏa hiệp).", context: "Đàm phán", tip: "Đề nghị thỏa hiệp" },
  { phrase: "I'm open to other suggestions.", vn: "Tôi sẵn sàng nghe đề xuất khác.", context: "Đàm phán", tip: "Thể hiện linh hoạt" },

  // Phỏng vấn
  { phrase: "Tell me about yourself.", vn: "Hãy giới thiệu về bản thân bạn.", context: "Phỏng vấn", tip: "Trả lời: tên + kinh nghiệm + giá trị mang lại (30-60 giây)" },
  { phrase: "I'm passionate about...", vn: "Tôi đam mê...", context: "Phỏng vấn", tip: "Nói về động lực — 'I'm passionate about creating tools that help people work smarter.'" },
  { phrase: "My biggest achievement was...", vn: "Thành tích lớn nhất của tôi là...", context: "Phỏng vấn", tip: "Dùng STAR method: Situation, Task, Action, Result" },
  { phrase: "I'm a quick learner.", vn: "Tôi học hỏi nhanh.", context: "Phỏng vấn", tip: "Strength phổ biến — kèm ví dụ cụ thể" },
  { phrase: "Where do you see yourself in 5 years?", vn: "5 năm nữa bạn thấy mình ở đâu?", context: "Phỏng vấn", tip: "Trả lời hướng về sự phát triển trong công ty" },

  // Giao tiếp hàng ngày
  { phrase: "No worries!", vn: "Không có gì! / Không sao!", context: "Giao tiếp", tip: "Thân mật hơn 'You're welcome'" },
  { phrase: "That makes sense.", vn: "Điều đó hợp lý.", context: "Giao tiếp", tip: "Khi đồng ý/hiểu — tự nhiên hơn 'I understand'" },
  { phrase: "I'll get back to you on that.", vn: "Tôi sẽ trả lời bạn sau.", context: "Giao tiếp", tip: "Khi cần thời gian suy nghĩ — rất professional" },
  { phrase: "Let me know if you need anything.", vn: "Cho tôi biết nếu bạn cần gì nhé.", context: "Giao tiếp", tip: "Kết thúc cuộc trò chuyện — thể hiện sẵn sàng giúp đỡ" },
  { phrase: "Could we reschedule?", vn: "Chúng ta có thể dời lịch không?", context: "Giao tiếp", tip: "Lịch sự hỏi đổi lịch hẹn" },
  { phrase: "I really appreciate it.", vn: "Tôi thực sự trân trọng điều đó.", context: "Giao tiếp", tip: "Cảm ơn chân thành — stronger than 'thank you'" },
  { phrase: "It's been a pleasure working with you.", vn: "Rất hân hạnh được làm việc với bạn.", context: "Giao tiếp", tip: "Khi kết thúc dự án hoặc chào tạm biệt" },

  // Phản hồi & đánh giá
  { phrase: "Great job on the presentation!", vn: "Thuyết trình tuyệt vời!", context: "Phản hồi", tip: "Khen ngợi cụ thể — đừng chỉ nói 'good'" },
  { phrase: "I have some constructive feedback.", vn: "Tôi có một số góp ý mang tính xây dựng.", context: "Phản hồi", tip: "Mở đầu trước khi đưa feedback tiêu cực" },
  { phrase: "Have you considered...?", vn: "Bạn đã cân nhắc... chưa?", context: "Phản hồi", tip: "Gợi ý nhẹ nhàng thay vì chỉ trích" },
  { phrase: "I think there's room for improvement in...", vn: "Tôi nghĩ còn chỗ để cải thiện ở...", context: "Phản hồi", tip: "Feedback tiêu cực nhưng lịch sự" },

  // Xử lý vấn đề
  { phrase: "We're running into an issue with...", vn: "Chúng tôi đang gặp vấn đề với...", context: "Vấn đề", tip: "Báo cáo vấn đề — professional" },
  { phrase: "Let's brainstorm some solutions.", vn: "Hãy cùng nghĩ ra giải pháp.", context: "Vấn đề", tip: "Chuyển từ vấn đề sang tìm giải pháp" },
  { phrase: "I'll take care of it.", vn: "Tôi sẽ lo việc này.", context: "Vấn đề", tip: "Nhận trách nhiệm — tin cậy" },
  { phrase: "Let's circle back to this later.", vn: "Hãy quay lại vấn đề này sau.", context: "Vấn đề", tip: "Tạm hoãn — khi cần thêm thông tin" }
];

// ══════════════════════════════════════════════════════════
//  ACHIEVEMENTS — Hệ thống thưởng & thành tích
// ══════════════════════════════════════════════════════════

const ACHIEVEMENTS = [
  { id: "first_lesson",    icon: "🌱", name: "Bước đầu",        name_en: "First Step",      desc: "Hoàn thành bài học đầu tiên", xp: 20,  condition: "lessons_completed >= 1" },
  { id: "first_quiz",      icon: "🎯", name: "Thử lửa",         name_en: "Quiz Starter",    desc: "Hoàn thành quiz đầu tiên", xp: 20,  condition: "quizzes_completed >= 1" },
  { id: "vocab_10",        icon: "📖", name: "Mọt sách",        name_en: "Word Collector",  desc: "Học 10 từ vựng", xp: 30,  condition: "words_learned >= 10" },
  { id: "vocab_50",        icon: "📚", name: "Kho từ vựng",     name_en: "Vocabulary Pro",  desc: "Học 50 từ vựng", xp: 100, condition: "words_learned >= 50" },
  { id: "vocab_100",       icon: "🏆", name: "Bách khoa từ",    name_en: "Word Master",     desc: "Học 100 từ vựng", xp: 200, condition: "words_learned >= 100" },
  { id: "streak_3",        icon: "🔥", name: "Lửa nhỏ",         name_en: "3-Day Streak",    desc: "Học 3 ngày liên tiếp", xp: 50,  condition: "streak >= 3" },
  { id: "streak_7",        icon: "🔥", name: "Tuần lửa",        name_en: "7-Day Streak",    desc: "Học 7 ngày liên tiếp", xp: 150, condition: "streak >= 7" },
  { id: "streak_30",       icon: "💎", name: "Thói quen vàng",  name_en: "30-Day Streak",   desc: "Học 30 ngày liên tiếp", xp: 500, condition: "streak >= 30" },
  { id: "streak_90",       icon: "👑", name: "Huyền thoại",     name_en: "Legend",           desc: "Học 90 ngày liên tiếp — 3 tháng!", xp: 2000, condition: "streak >= 90" },
  { id: "quiz_perfect",    icon: "💯", name: "Hoàn hảo",        name_en: "Perfect Score",   desc: "Đạt 100% trong một bài quiz", xp: 100, condition: "quiz_best >= 100" },
  { id: "quiz_80",         icon: "⭐", name: "Khá giỏi",        name_en: "High Achiever",   desc: "Đạt ≥ 80% trong quiz", xp: 50,  condition: "quiz_best >= 80" },
  { id: "save_10",         icon: "❤️", name: "Người sưu tầm",   name_en: "Bookmarker",      desc: "Lưu 10 từ yêu thích", xp: 30,  condition: "saved_words >= 10" },
  { id: "week_1_done",     icon: "📅", name: "Tuần 1 hoàn thành", name_en: "Week 1 Done",   desc: "Hoàn thành lộ trình tuần 1", xp: 100, condition: "roadmap_week >= 1" },
  { id: "week_4_done",     icon: "🗓️", name: "Tháng đầu tiên",  name_en: "Month 1 Done",   desc: "Hoàn thành 4 tuần đầu", xp: 300, condition: "roadmap_week >= 4" },
  { id: "week_8_done",     icon: "🎖️", name: "Nửa đường",       name_en: "Halfway There",   desc: "Hoàn thành 8 tuần", xp: 500, condition: "roadmap_week >= 8" },
  { id: "week_12_done",    icon: "🏅", name: "Tốt nghiệp!",     name_en: "Graduate",         desc: "Hoàn thành toàn bộ 12 tuần!", xp: 2000, condition: "roadmap_week >= 12" },
  { id: "grammar_5",       icon: "📐", name: "Ngữ pháp vững",   name_en: "Grammar Basics",  desc: "Học 5 bài ngữ pháp", xp: 100, condition: "grammar_completed >= 5" },
  { id: "grammar_all",     icon: "🎓", name: "Vua ngữ pháp",    name_en: "Grammar King",    desc: "Học tất cả bài ngữ pháp", xp: 500, condition: "grammar_completed >= 15" },
  { id: "night_owl",       icon: "🦉", name: "Cú đêm",          name_en: "Night Owl",       desc: "Học sau 22h", xp: 20,  condition: "study_hour >= 22" },
  { id: "early_bird",      icon: "🐦", name: "Dậy sớm",         name_en: "Early Bird",      desc: "Học trước 7h sáng", xp: 20,  condition: "study_hour < 7" }
];

// XP thresholds for levels
const XP_LEVELS = [
  { level: 1,  title: "Beginner",        title_vi: "Người mới bắt đầu",   xp: 0 },
  { level: 2,  title: "Starter",         title_vi: "Khởi đầu",             xp: 100 },
  { level: 3,  title: "Explorer",        title_vi: "Khám phá",             xp: 250 },
  { level: 4,  title: "Learner",         title_vi: "Người học",             xp: 500 },
  { level: 5,  title: "Intermediate",    title_vi: "Trung cấp",            xp: 800 },
  { level: 6,  title: "Confident",       title_vi: "Tự tin",               xp: 1200 },
  { level: 7,  title: "Advanced",        title_vi: "Nâng cao",             xp: 1800 },
  { level: 8,  title: "Skilled",         title_vi: "Thành thạo",           xp: 2500 },
  { level: 9,  title: "Expert",          title_vi: "Chuyên gia",           xp: 3500 },
  { level: 10, title: "Master",          title_vi: "Bậc thầy",             xp: 5000 },
  { level: 11, title: "Champion",        title_vi: "Nhà vô địch",          xp: 7000 },
  { level: 12, title: "Legend",          title_vi: "Huyền thoại",          xp: 10000 }
];

// ══════════════════════════════════════════════════════════
//  DAILY TIPS — Mẹo học tập
// ══════════════════════════════════════════════════════════

const DAILY_TIPS = [
  "Học 15 phút/ngày hiệu quả hơn 2 tiếng cuối tuần. Consistency is key! 🔑",
  "Nói to một câu tiếng Anh mỗi sáng — não bạn sẽ quen dần. 🗣️",
  "Đọc tiêu đề tin tức tiếng Anh mỗi ngày — 2 phút thôi! 📰",
  "Viết nhật ký 3 câu bằng tiếng Anh trước khi ngủ. ✏️",
  "Nghe podcast tiếng Anh khi đi làm — dù không hiểu hết cũng OK. 🎧",
  "Dán 5 sticky notes từ mới quanh bàn làm việc. 📌",
  "Đổi điện thoại sang tiếng Anh — cách 'tắm' ngôn ngữ hiệu quả. 📱",
  "Mỗi lần check email, đọc lại 1 email tiếng Anh thật chậm. 📧",
  "Nghĩ bằng tiếng Anh — tập mô tả bữa trưa trong đầu. 🧠",
  "Xem phim có phụ đề tiếng Anh, không phải tiếng Việt! 🎬",
  "Spaced repetition: ôn lại từ cũ ngày 1, 3, 7, 30 — nhớ lâu hơn. 🔄",
  "Đừng sợ sai — mỗi lỗi là một bài học. Mistakes are teachers! 💪",
  "Tìm một language buddy — nói chuyện 10 phút/tuần bằng tiếng Anh. 👥",
  "Hát theo bài hát tiếng Anh — cải thiện phát âm không ngờ! 🎵",
  "Đọc to thay vì đọc thầm — miệng & tai cần luyện tập song song. 📢",
  "Set alarm nhắc học: cùng giờ mỗi ngày = tạo thói quen. ⏰",
  "Ghi âm giọng mình nói tiếng Anh — nghe lại sẽ thấy cần cải thiện gì. 🎙️",
  "Học nhóm 3-4 từ cùng chủ đề thay vì 10 từ rời rạc. 🎯",
  "Shadowing: nghe và nói theo ngay lập tức — kỹ thuật của phiên dịch viên. 🔊",
  "Active recall: tự nhớ trước khi lật thẻ — hiệu quả gấp 3 lần đọc lại. 🧪",
  "Mục tiêu tuần: học 5 từ mới + 1 cấu trúc ngữ pháp. Đủ rồi! ✅"
];

// ══════════════════════════════════════════════════════════
//  LESSONS — 4 kỹ năng × 4 bước (Business English)
// ══════════════════════════════════════════════════════════

const LESSONS = {
  email: {
    name: "Email Writing", icon: "✉️", color: "#6366f1",
    tagline: "Viết email chuyên nghiệp trong 5 phút",
    steps: [
      { title: "Subject Lines that Get Opened", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Subject line quyết định 60% email có được mở hay không.</p></div>
<div class="formula-card"><div class="formula-label">📌 Formula 1 — Action + Deadline</div><div class="formula-ex good">✅ "Review needed: Q4 Report by Friday"</div><div class="formula-ex bad">❌ "Important — please read"</div></div>
<div class="formula-card"><div class="formula-label">📌 Formula 2 — Project + Status</div><div class="formula-ex good">✅ "Website launch — 3 issues blocking go-live"</div><div class="formula-ex bad">❌ "FYI update"</div></div>
<div class="formula-card"><div class="formula-label">📌 Formula 3 — Question</div><div class="formula-ex good">✅ "Can we move the Thursday standup to 10 AM?"</div><div class="formula-ex bad">❌ "Quick question"</div></div>` },
      { title: "Opening & Closing Lines", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Mở đầu & kết thúc email quyết định tone chuyên nghiệp.</p></div>
<div class="formula-card"><div class="formula-label">🟢 Mở đầu Formal</div><div class="formula-ex good">Dear Mr./Ms. Nguyen,</div><div class="formula-ex good">I am writing to inquire about...</div></div>
<div class="formula-card"><div class="formula-label">🔵 Mở đầu Informal</div><div class="formula-ex good">Hi Team, / Hey David,</div><div class="formula-ex good">Just a quick update on...</div></div>
<div class="formula-card"><div class="formula-label">🏁 Kết thúc</div><div class="formula-ex good">✅ I look forward to hearing from you.</div><div class="formula-ex good">✅ Please let me know if you have any questions.</div><div class="formula-ex bad">❌ Waiting for your reply.</div></div>` },
      { title: "Reply & Follow-up Templates", duration: "4 min",
        content: `<div class="lesson-intro"><p class="lead-text">3 template email dùng được ngay hôm nay.</p></div>
<div class="formula-card"><div class="formula-label">📧 Template 1 — Acknowledge & Respond</div><div class="formula-ex good">Thank you for your email. I've reviewed the proposal and have a few questions:<br>1. ...<br>2. ...<br>Could we schedule a brief call to discuss?</div></div>
<div class="formula-card"><div class="formula-label">📧 Template 2 — Follow-up</div><div class="formula-ex good">Hi [Name],<br>I'm following up on my email from [date] regarding [topic].<br>Could you provide an update when you get a chance?<br>Thank you!</div></div>
<div class="formula-card"><div class="formula-label">📧 Template 3 — Bad News</div><div class="formula-ex good">I appreciate your patience on this matter.<br>Unfortunately, we won't be able to [action] by [date].<br>However, I'd like to propose [alternative].<br>Please let me know your thoughts.</div></div>` },
      { title: "Common Email Mistakes", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">5 lỗi phổ biến người Việt hay mắc khi viết email tiếng Anh.</p></div>
<div class="formula-card"><div class="formula-label">❌ Lỗi 1: Thiếu mạo từ</div><div class="formula-ex bad">❌ Please send me report.</div><div class="formula-ex good">✅ Please send me <strong>the</strong> report.</div></div>
<div class="formula-card"><div class="formula-label">❌ Lỗi 2: 'Reply' vs 'Reply to'</div><div class="formula-ex bad">❌ Please reply me.</div><div class="formula-ex good">✅ Please reply <strong>to</strong> me. / Please respond.</div></div>
<div class="formula-card"><div class="formula-label">❌ Lỗi 3: Quá trực tiếp</div><div class="formula-ex bad">❌ Send the file now.</div><div class="formula-ex good">✅ Could you please send the file at your earliest convenience?</div></div>
<div class="formula-card"><div class="formula-label">❌ Lỗi 4: 'Discuss about'</div><div class="formula-ex bad">❌ Let's discuss about the project.</div><div class="formula-ex good">✅ Let's discuss the project. (không cần 'about')</div></div>
<div class="formula-card"><div class="formula-label">❌ Lỗi 5: 'Inform to'</div><div class="formula-ex bad">❌ I want to inform to you that...</div><div class="formula-ex good">✅ I would like to inform you that...</div></div>` }
    ]
  },

  meeting: {
    name: "Meetings & Calls", icon: "🎙️", color: "#8b5cf6",
    tagline: "Họp quốc tế tự tin",
    steps: [
      { title: "Opening a Meeting", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">30 giây đầu tiên quyết định ấn tượng. Học 3 cách mở đầu.</p></div>
<div class="formula-card"><div class="formula-label">📌 Formal Opening</div><div class="formula-ex good">Good morning, everyone. Thank you for joining. Today we'll be discussing...</div></div>
<div class="formula-card"><div class="formula-label">📌 Casual Opening</div><div class="formula-ex good">Hey everyone, let's get started. So today we need to cover...</div></div>
<div class="formula-card"><div class="formula-label">📌 Check-in Opening</div><div class="formula-ex good">Before we begin, let's do a quick round — how is everyone doing?</div></div>` },
      { title: "Giving Your Opinion", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Nói ý kiến mà không aggressive cũng không passive.</p></div>
<div class="formula-card"><div class="formula-label">💬 Nêu ý kiến</div><div class="formula-ex good">In my opinion, we should focus on...<br>From my perspective, the main issue is...<br>I believe the best approach would be...</div></div>
<div class="formula-card"><div class="formula-label">💬 Đồng ý/Không đồng ý</div><div class="formula-ex good">I agree with [name]'s point about...<br>I see your point, but I think...<br>I respectfully disagree — here's why...</div></div>` },
      { title: "Asking for Clarification", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Không hiểu? Hỏi lại là chuyên nghiệp, không phải yếu kém.</p></div>
<div class="formula-card"><div class="formula-label">🔄 Phrases hỏi lại</div><div class="formula-ex good">Sorry, could you say that again?<br>Could you elaborate on that?<br>Just to clarify — are you saying that...?<br>What do you mean by...?</div></div>
<div class="formula-card"><div class="formula-label">🔄 Confirm understanding</div><div class="formula-ex good">So if I understand correctly, you're suggesting that...<br>Let me make sure I got this right — the deadline is Friday?</div></div>` },
      { title: "Wrapping Up & Action Items", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Kết thúc cuộc họp = tóm tắt + action items + next steps.</p></div>
<div class="formula-card"><div class="formula-label">🏁 Tóm tắt</div><div class="formula-ex good">To sum up, we've agreed on three things:<br>1. [Decision 1]<br>2. [Decision 2]<br>3. [Decision 3]</div></div>
<div class="formula-card"><div class="formula-label">📋 Action Items</div><div class="formula-ex good">[Name] will [task] by [date].<br>I'll follow up with the client by end of week.<br>Let's reconvene next Tuesday to review progress.</div></div>` }
    ]
  },

  presentation: {
    name: "Presentations", icon: "📊", color: "#ec4899",
    tagline: "Thuyết trình thuyết phục",
    steps: [
      { title: "Strong Openings", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Mở đầu ấn tượng — đừng bắt đầu bằng 'Today I will talk about...'</p></div>
<div class="formula-card"><div class="formula-label">🎯 Hook 1 — Question</div><div class="formula-ex good">"What if I told you we're leaving 30% of revenue on the table?"</div></div>
<div class="formula-card"><div class="formula-label">🎯 Hook 2 — Statistic</div><div class="formula-ex good">"Last quarter, 45% of our customers said X. Here's what we're doing about it."</div></div>
<div class="formula-card"><div class="formula-label">🎯 Hook 3 — Story</div><div class="formula-ex good">"Last month, a client called us in a panic. What happened next changed how we think about support."</div></div>` },
      { title: "Transitions & Signposting", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Chuyển ý mượt mà — giúp người nghe theo kịp.</p></div>
<div class="formula-card"><div class="formula-label">🔀 Chuyển phần mới</div><div class="formula-ex good">Now, let me move on to...<br>This brings us to our next point...<br>So, what does this mean for us?</div></div>
<div class="formula-card"><div class="formula-label">🔀 Quay lại vấn đề</div><div class="formula-ex good">Going back to what I mentioned earlier...<br>As I said at the beginning...</div></div>` },
      { title: "Data & Charts", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Trình bày số liệu — đừng chỉ đọc chart, hãy kể câu chuyện.</p></div>
<div class="formula-card"><div class="formula-label">📊 Mô tả xu hướng</div><div class="formula-ex good">As you can see, revenue has increased by 25% over the past quarter.<br>There's been a sharp decline in...<br>The trend shows a steady growth of...</div></div>
<div class="formula-card"><div class="formula-label">📊 So sánh</div><div class="formula-ex good">Compared to last year, we've seen...<br>While Team A outperformed, Team B struggled with...</div></div>` },
      { title: "Powerful Closings & Q&A", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Kết thúc = Call to Action + Key takeaways + Q&A.</p></div>
<div class="formula-card"><div class="formula-label">🎬 Kết thúc mạnh</div><div class="formula-ex good">In summary, three key takeaways from today:<br>First, ... Second, ... Third, ...<br>The next step is [action]. I'll need your decision by [date].</div></div>
<div class="formula-card"><div class="formula-label">❓ Mở Q&A</div><div class="formula-ex good">I'd be happy to take any questions.<br>Are there any questions or comments?<br>That's a great question. Let me address that...</div></div>` }
    ]
  },

  smalltalk: {
    name: "Small Talk", icon: "☕", color: "#f59e0b",
    tagline: "Kết nối đồng nghiệp quốc tế",
    steps: [
      { title: "Safe Topics", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Chủ đề AN TOÀN vs TRÁNH trong small talk công sở.</p></div>
<div class="formula-card"><div class="formula-label">✅ Chủ đề AN TOÀN</div><div class="formula-ex good">Weather / Weekend plans / Travel / Food / Hobbies / Local events / Movies & shows</div></div>
<div class="formula-card"><div class="formula-label">❌ Chủ đề TRÁNH</div><div class="formula-ex bad">Salary / Age / Religion / Politics / Weight / Relationship status / Health problems</div></div>` },
      { title: "Starting a Conversation", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">3 cách mở đầu conversation — tự nhiên, không gượng.</p></div>
<div class="formula-card"><div class="formula-label">💬 Comment + Question</div><div class="formula-ex good">"The coffee here is really good! Do you know where they source it?"<br>"That was a great presentation! How long did it take you to prepare?"</div></div>
<div class="formula-card"><div class="formula-label">💬 Shared Experience</div><div class="formula-ex good">"This traffic today was insane! How was your commute?"<br>"Are you going to the team dinner tonight?"</div></div>` },
      { title: "Keeping the Conversation Going", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Bí quyết: hỏi tiếp + tỏ ra quan tâm + chia sẻ về mình.</p></div>
<div class="formula-card"><div class="formula-label">🔄 Follow-up Questions</div><div class="formula-ex good">"That sounds interesting! How did you get into that?"<br>"Oh really? What was that like?"<br>"No way! How long have you been doing that?"</div></div>
<div class="formula-card"><div class="formula-label">🔄 Active Listening</div><div class="formula-ex good">"That makes sense." / "I can imagine!" / "That's amazing!"<br>"I had a similar experience when..."</div></div>` },
      { title: "Ending a Conversation Gracefully", duration: "3 min",
        content: `<div class="lesson-intro"><p class="lead-text">Kết thúc small talk mà không awkward.</p></div>
<div class="formula-card"><div class="formula-label">🏁 Kết thúc tự nhiên</div><div class="formula-ex good">"Well, I should probably get back to work. Great chatting!"<br>"It was really nice talking to you. See you around!"<br>"I'd love to continue this conversation — let's grab coffee sometime!"</div></div>
<div class="formula-card"><div class="formula-label">🏁 Chuyển topic work</div><div class="formula-ex good">"Anyway, I wanted to ask you about [work topic]..."<br>"By the way, before I forget — did you get my email about...?"</div></div>` }
    ]
  }
};
