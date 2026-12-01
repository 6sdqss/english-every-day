// English Every Day — vocabulary.js v3.0
// Bilingual EN-VI vocabulary database
// Each entry: id, word, phonetic, type, level, vn, definition_en, definition_vi,
//             grammar_note, usage_note, examples (EN + VI), collocations, common_mistakes, synonyms, antonyms, set

const VOCABULARY = [

  // ══════════════════════════════════════════════════
  //  SET 1 — WORKPLACE CORE (B1 essential)
  // ══════════════════════════════════════════════════

  {
    id: "w001",
    word: "agenda",
    phonetic: "/əˈdʒendə/",
    type: "noun",
    level: "B1",
    set: "workplace-core",
    vn: "chương trình nghị sự, lịch họp",
    definition_en: "A list of items to be discussed at a meeting or a hidden plan/motive.",
    definition_vi: "Danh sách các vấn đề cần thảo luận trong cuộc họp; cũng có nghĩa là mục tiêu ẩn.",
    grammar_note: "Danh từ đếm được. Số nhiều: agendas. Dùng với 'set/follow/stick to the agenda'.",
    usage_note: "Trong công việc, 'agenda' thường xuất hiện trước mỗi cuộc họp. 'Hidden agenda' = ý đồ che giấu.",
    examples: [
      {
        en: "Could you send me the agenda for tomorrow's meeting?",
        vi: "Bạn có thể gửi cho tôi chương trình họp ngày mai không?"
      },
      {
        en: "Let's stick to the agenda — we only have 30 minutes.",
        vi: "Hãy bám vào chương trình — chúng ta chỉ có 30 phút thôi."
      },
      {
        en: "I think she has a hidden agenda here.",
        vi: "Tôi nghĩ cô ấy có ý đồ gì đó ở đây."
      }
    ],
    collocations: ["set the agenda", "follow the agenda", "top of the agenda", "hidden agenda", "busy agenda"],
    common_mistakes: "❌ 'I will prepare agenda' → ✅ 'I will prepare the agenda' (cần mạo từ 'the')",
    synonyms: ["schedule", "plan", "itinerary"],
    antonyms: []
  },

  {
    id: "w002",
    word: "allocate",
    phonetic: "/ˈæləkeɪt/",
    type: "verb",
    level: "B2",
    set: "workplace-core",
    vn: "phân bổ, phân chia (nguồn lực, ngân sách, thời gian)",
    definition_en: "To distribute resources, tasks, or time for a specific purpose.",
    definition_vi: "Phân bổ nguồn lực, nhiệm vụ hoặc thời gian cho một mục đích cụ thể.",
    grammar_note: "Động từ ngoại động: allocate sth TO sb/sth. Danh từ: allocation. Tính từ: allocated.",
    usage_note: "Dùng trong văn phòng để nói về budget, time, resources. Formal hơn 'give' hay 'assign'.",
    examples: [
      {
        en: "We need to allocate more budget to marketing this quarter.",
        vi: "Chúng ta cần phân bổ thêm ngân sách cho marketing quý này."
      },
      {
        en: "Each team member was allocated specific tasks.",
        vi: "Mỗi thành viên được phân công nhiệm vụ cụ thể."
      },
      {
        en: "Please allocate at least two hours for the client presentation.",
        vi: "Hãy dành ít nhất hai tiếng cho buổi thuyết trình với khách hàng."
      }
    ],
    collocations: ["allocate resources", "allocate budget", "allocate time", "allocate tasks", "allocate funds"],
    common_mistakes: "❌ 'allocate to do sth' → ✅ 'allocate time/resources to do sth'",
    synonyms: ["assign", "distribute", "apportion", "designate"],
    antonyms: ["withhold", "retain"]
  },

  {
    id: "w003",
    word: "benchmark",
    phonetic: "/ˈbentʃmɑːrk/",
    type: "noun / verb",
    level: "B2",
    set: "workplace-core",
    vn: "tiêu chuẩn tham chiếu, chỉ số so sánh",
    definition_en: "A standard or reference point used for comparison or measurement.",
    definition_vi: "Tiêu chuẩn hoặc điểm tham chiếu dùng để so sánh, đo lường hiệu suất.",
    grammar_note: "Vừa là danh từ ('a benchmark') vừa là động từ ('to benchmark against competitors'). Phổ biến trong business & tech.",
    usage_note: "Trong công việc: 'industry benchmark' = tiêu chuẩn ngành. Dùng để so sánh KPI, hiệu suất.",
    examples: [
      {
        en: "Our conversion rate is below the industry benchmark.",
        vi: "Tỷ lệ chuyển đổi của chúng ta thấp hơn tiêu chuẩn ngành."
      },
      {
        en: "We need to benchmark our performance against our main competitors.",
        vi: "Chúng ta cần so sánh hiệu suất với các đối thủ chính."
      },
      {
        en: "This project will serve as a benchmark for future initiatives.",
        vi: "Dự án này sẽ là thước đo cho các sáng kiến trong tương lai."
      }
    ],
    collocations: ["industry benchmark", "set a benchmark", "benchmark against", "performance benchmark"],
    common_mistakes: "❌ 'benchmarking of' → ✅ 'benchmarking against' (so sánh với ai/cái gì)",
    synonyms: ["standard", "reference point", "yardstick", "baseline"],
    antonyms: []
  },

  {
    id: "w004",
    word: "bottleneck",
    phonetic: "/ˈbɒt.əl.nek/",
    type: "noun",
    level: "B2",
    set: "workplace-core",
    vn: "điểm nghẽn, nút thắt cổ chai trong quy trình",
    definition_en: "A point of congestion in a process that slows down the overall system.",
    definition_vi: "Điểm trong quy trình bị tắc nghẽn khiến toàn bộ hệ thống chậm lại.",
    grammar_note: "Danh từ đếm được. Thường dùng với 'identify/create/cause/clear a bottleneck'.",
    usage_note: "Hình ảnh cổ chai (bottle neck) — dòng chảy bị hẹp lại tại một điểm. Dùng trong production, workflow, project management.",
    examples: [
      {
        en: "The approval process is the main bottleneck in our workflow.",
        vi: "Quy trình phê duyệt là điểm nghẽn chính trong luồng công việc của chúng ta."
      },
      {
        en: "We need to identify and clear the bottleneck before the product launch.",
        vi: "Chúng ta cần xác định và giải quyết điểm nghẽn trước khi ra mắt sản phẩm."
      }
    ],
    collocations: ["identify a bottleneck", "create a bottleneck", "clear a bottleneck", "production bottleneck"],
    common_mistakes: "❌ 'we have bottleneck' → ✅ 'there is a bottleneck' hoặc 'we have a bottleneck'",
    synonyms: ["constraint", "obstacle", "choke point", "holdback"],
    antonyms: ["fast track", "streamlined process"]
  },

  {
    id: "w005",
    word: "capacity",
    phonetic: "/kəˈpæsɪti/",
    type: "noun",
    level: "B1",
    set: "workplace-core",
    vn: "năng lực, sức chứa, khả năng",
    definition_en: "The maximum amount that something can produce, hold, or achieve.",
    definition_vi: "Khả năng tối đa mà một người/hệ thống có thể sản xuất, chứa đựng hoặc đạt được.",
    grammar_note: "Không đếm được khi nói về khả năng ('lack capacity'); đếm được khi nói cụ thể ('a capacity of 500').",
    usage_note: "In business: 'at full capacity' = hoạt động hết công suất. 'capacity planning' = lập kế hoạch nguồn lực.",
    examples: [
      {
        en: "The factory is currently running at full capacity.",
        vi: "Nhà máy hiện đang hoạt động hết công suất."
      },
      {
        en: "Do we have the capacity to take on three new clients this month?",
        vi: "Chúng ta có đủ năng lực để nhận thêm ba khách hàng mới tháng này không?"
      },
      {
        en: "She has an incredible capacity for learning new skills.",
        vi: "Cô ấy có khả năng học kỹ năng mới đáng kinh ngạc."
      }
    ],
    collocations: ["full capacity", "at capacity", "capacity planning", "storage capacity", "building capacity"],
    common_mistakes: "❌ 'capacity to do' (khi nói về năng suất) → ✅ 'capacity for sth'",
    synonyms: ["capability", "ability", "potential", "bandwidth"],
    antonyms: ["incapacity", "limitation"]
  },

  // ══════════════════════════════════════════════════
  //  SET 2 — EMAIL VOCABULARY (B1-B2)
  // ══════════════════════════════════════════════════

  {
    id: "e001",
    word: "acknowledge",
    phonetic: "/əkˈnɒlɪdʒ/",
    type: "verb",
    level: "B2",
    set: "email-vocab",
    vn: "xác nhận đã nhận, thừa nhận",
    definition_en: "To confirm that you have received or understood something.",
    definition_vi: "Xác nhận rằng bạn đã nhận được hoặc hiểu được điều gì đó.",
    grammar_note: "Acknowledge + noun hoặc acknowledge + that-clause. Danh từ: acknowledgement.",
    usage_note: "Rất phổ biến trong email chuyên nghiệp: 'I am writing to acknowledge receipt of...' — lịch sự, formal.",
    examples: [
      {
        en: "I am writing to acknowledge receipt of your proposal dated November 28.",
        vi: "Tôi viết thư này để xác nhận đã nhận được đề xuất của bạn ngày 28 tháng 11."
      },
      {
        en: "Please acknowledge this email to confirm you received the instructions.",
        vi: "Vui lòng xác nhận email này để tôi biết bạn đã nhận được hướng dẫn."
      },
      {
        en: "He acknowledged that the project was behind schedule.",
        vi: "Anh ấy thừa nhận rằng dự án đã bị chậm tiến độ."
      }
    ],
    collocations: ["acknowledge receipt", "acknowledge an email", "acknowledge a mistake", "failure to acknowledge"],
    common_mistakes: "❌ 'I acknowledge your email' (quá ngắn, thiếu lịch sự) → ✅ 'Thank you for your email. I wanted to acknowledge that I've received it.'",
    synonyms: ["confirm", "recognize", "verify", "admit"],
    antonyms: ["deny", "ignore", "overlook"]
  },

  {
    id: "e002",
    word: "clarification",
    phonetic: "/ˌklær.ɪ.fɪˈkeɪ.ʃən/",
    type: "noun",
    level: "B1",
    set: "email-vocab",
    vn: "sự làm rõ, giải thích thêm",
    definition_en: "An explanation or additional information that makes something clearer.",
    definition_vi: "Giải thích hoặc thông tin bổ sung giúp làm rõ hơn một vấn đề.",
    grammar_note: "Danh từ không đếm được. Dùng với: 'seek/request/provide clarification'. Động từ: clarify.",
    usage_note: "Dùng thay cho 'explanation' khi muốn lịch sự hơn trong email. 'I would appreciate clarification on...' = tôi cần bạn giải thích rõ hơn về...",
    examples: [
      {
        en: "I would appreciate some clarification on the new payment terms.",
        vi: "Tôi rất cần được làm rõ về điều khoản thanh toán mới."
      },
      {
        en: "Could you provide clarification on which team is responsible for this?",
        vi: "Bạn có thể làm rõ nhóm nào chịu trách nhiệm về vấn đề này không?"
      },
      {
        en: "I'm seeking clarification before we proceed with the contract.",
        vi: "Tôi đang tìm kiếm sự làm rõ trước khi chúng ta tiến hành hợp đồng."
      }
    ],
    collocations: ["seek clarification", "request clarification", "provide clarification", "need clarification", "clarification on"],
    common_mistakes: "❌ 'I need clarification about this' → ✅ 'I need clarification on this' (giới từ 'on' phổ biến hơn trong business)",
    synonyms: ["explanation", "elaboration", "explanation"],
    antonyms: ["confusion", "ambiguity"]
  },

  {
    id: "e003",
    word: "concise",
    phonetic: "/kənˈsaɪs/",
    type: "adjective",
    level: "B2",
    set: "email-vocab",
    vn: "súc tích, ngắn gọn mà đầy đủ",
    definition_en: "Giving information clearly using few words, without unnecessary details.",
    definition_vi: "Truyền đạt thông tin rõ ràng bằng ít từ, không có chi tiết thừa.",
    grammar_note: "Tính từ. Trạng từ: concisely. Danh từ: conciseness/concision. Phân biệt: concise ≠ brief (brief = ngắn, có thể thiếu thông tin; concise = ngắn nhưng đầy đủ).",
    usage_note: "Trong viết email chuyên nghiệp, 'keep it concise' là kỹ năng quan trọng. Người bận rộn không muốn đọc email dài.",
    examples: [
      {
        en: "Please keep your report concise — no more than one page.",
        vi: "Hãy giữ báo cáo của bạn súc tích — không quá một trang."
      },
      {
        en: "Her email was clear and concise, which I really appreciated.",
        vi: "Email của cô ấy rõ ràng và súc tích — tôi thực sự đánh giá cao điều đó."
      }
    ],
    collocations: ["clear and concise", "keep it concise", "concise summary", "concise writing"],
    common_mistakes: "❌ Nhầm 'concise' với 'short' — một email có thể ngắn nhưng thiếu thông tin; concise = đầy đủ nhưng không dài dòng.",
    synonyms: ["brief", "succinct", "to the point", "compact"],
    antonyms: ["verbose", "wordy", "lengthy", "rambling"]
  },

  {
    id: "e004",
    word: "defer",
    phonetic: "/dɪˈfɜːr/",
    type: "verb",
    level: "B2",
    set: "email-vocab",
    vn: "hoãn lại, dời lịch; nhường quyền quyết định",
    definition_en: "To delay something to a later time; or to submit to someone else's judgment.",
    definition_vi: "Trì hoãn việc gì đến sau; hoặc nhường quyền quyết định cho người khác.",
    grammar_note: "Hai nghĩa: (1) defer sth = postpone; (2) defer TO sb = tôn trọng/nhường ý kiến của ai. Danh từ: deferral.",
    usage_note: "Rất formal. 'I'll defer to your judgment' là cách lịch sự nói 'bạn quyết định đi'.",
    examples: [
      {
        en: "We've decided to defer the product launch to Q2 next year.",
        vi: "Chúng tôi quyết định hoãn việc ra mắt sản phẩm sang Quý 2 năm sau."
      },
      {
        en: "On this technical matter, I'll defer to our engineering team.",
        vi: "Về vấn đề kỹ thuật này, tôi sẽ nhường quyền quyết định cho nhóm kỹ sư."
      }
    ],
    collocations: ["defer a decision", "defer to sb", "defer payment", "defer judgment"],
    common_mistakes: "❌ Nhầm 'defer' với 'differ' (khác nhau). Phát âm cẩn thận.",
    synonyms: ["postpone", "delay", "put off", "adjourn"],
    antonyms: ["advance", "expedite"]
  },

  {
    id: "e005",
    word: "follow up",
    phonetic: "/ˈfɒl.əʊ ʌp/",
    type: "verb / noun",
    level: "B1",
    set: "email-vocab",
    vn: "theo dõi, nhắc lại (sau cuộc họp/email trước)",
    definition_en: "To check on a previous action or communication to ensure it was addressed.",
    definition_vi: "Kiểm tra lại hành động hoặc trao đổi trước đó để đảm bảo đã được xử lý.",
    grammar_note: "Động từ: 'follow up (on sth)' — viết tách. Danh từ/tính từ: 'follow-up' — viết gạch nối: 'a follow-up email'.",
    usage_note: "Dùng rất nhiều trong công việc. 'Just following up on my previous email' = cách lịch sự để nhắc người khác trả lời.",
    examples: [
      {
        en: "I'm just following up on the proposal I sent last week.",
        vi: "Tôi chỉ muốn hỏi thăm về đề xuất tôi đã gửi tuần trước."
      },
      {
        en: "Could we schedule a follow-up meeting after the presentation?",
        vi: "Chúng ta có thể sắp xếp một cuộc họp tiếp theo sau buổi thuyết trình không?"
      },
      {
        en: "I'll follow up with the client by end of day.",
        vi: "Tôi sẽ liên lạc lại với khách hàng trước cuối ngày."
      }
    ],
    collocations: ["follow up on", "follow-up email", "follow-up call", "follow-up meeting", "quick follow-up"],
    common_mistakes: "❌ 'I will followup you' → ✅ 'I will follow up with you' (cần 'with'; 'follow up' tách rời khi là động từ)",
    synonyms: ["check in", "touch base", "revisit", "pursue"],
    antonyms: []
  },

  // ══════════════════════════════════════════════════
  //  SET 3 — MEETING VOCABULARY (B1-B2)
  // ══════════════════════════════════════════════════

  {
    id: "m001",
    word: "action item",
    phonetic: "/ˈækʃən ˌaɪ.təm/",
    type: "noun",
    level: "B1",
    set: "meeting-vocab",
    vn: "việc cần làm sau cuộc họp, nhiệm vụ được giao",
    definition_en: "A specific task assigned to a person during or after a meeting, with a deadline.",
    definition_vi: "Nhiệm vụ cụ thể được giao cho một người trong hoặc sau cuộc họp, có thời hạn hoàn thành.",
    grammar_note: "Danh từ ghép. Số nhiều: action items. Thường xuất hiện trong 'meeting minutes' (biên bản họp).",
    usage_note: "Sau mỗi cuộc họp, bạn thường kết thúc bằng: 'Let's list the action items.' Mỗi action item cần có: WHO, WHAT, WHEN.",
    examples: [
      {
        en: "Let's review the action items from last week's meeting.",
        vi: "Hãy cùng xem lại các việc cần làm từ cuộc họp tuần trước."
      },
      {
        en: "The action item for John is to send the revised budget by Thursday.",
        vi: "Nhiệm vụ của John là gửi ngân sách đã chỉnh sửa vào thứ Năm."
      },
      {
        en: "Can someone take notes on the action items?",
        vi: "Ai có thể ghi chú các việc cần làm không?"
      }
    ],
    collocations: ["list action items", "assign action items", "review action items", "action item owner", "complete an action item"],
    common_mistakes: "❌ 'task item' — không tự nhiên trong tiếng Anh; dùng 'action item' hoặc chỉ 'task'.",
    synonyms: ["task", "to-do", "deliverable", "follow-up task"],
    antonyms: []
  },

  {
    id: "m002",
    word: "consensus",
    phonetic: "/kənˈsensəs/",
    type: "noun",
    level: "B2",
    set: "meeting-vocab",
    vn: "sự đồng thuận, nhất trí",
    definition_en: "A general agreement reached by a group after discussion.",
    definition_vi: "Sự đồng ý chung của một nhóm sau khi thảo luận — không nhất thiết 100% nhưng đủ để tiến hành.",
    grammar_note: "Không đếm được. Dùng với: 'reach/build/achieve consensus'. Không dùng: 'a consensus was voted' — consensus khác với voting.",
    usage_note: "Consensus ≠ unanimous agreement. Có thể có người không đồng ý nhưng vẫn chấp nhận quyết định của nhóm.",
    examples: [
      {
        en: "We need to reach a consensus before moving forward.",
        vi: "Chúng ta cần đạt được sự đồng thuận trước khi tiến tiếp."
      },
      {
        en: "There seems to be a consensus that we should delay the launch.",
        vi: "Có vẻ như mọi người đồng ý rằng chúng ta nên hoãn việc ra mắt."
      },
      {
        en: "Building consensus takes time, but it leads to better outcomes.",
        vi: "Xây dựng sự đồng thuận tốn thời gian, nhưng sẽ dẫn đến kết quả tốt hơn."
      }
    ],
    collocations: ["reach consensus", "build consensus", "general consensus", "consensus decision", "lack of consensus"],
    common_mistakes: "❌ 'we all consented' → ✅ 'we reached consensus' (consented = đồng ý về mặt pháp lý/đạo đức, khác consensus)",
    synonyms: ["agreement", "accord", "unanimity", "common ground"],
    antonyms: ["disagreement", "discord", "conflict"]
  },

  {
    id: "m003",
    word: "elaboration",
    phonetic: "/ɪˌlæb.əˈreɪ.ʃən/",
    type: "noun",
    level: "B2",
    set: "meeting-vocab",
    vn: "sự giải thích thêm, trình bày chi tiết hơn",
    definition_en: "The act of explaining something in more detail.",
    definition_vi: "Hành động giải thích hoặc trình bày điều gì đó một cách chi tiết hơn.",
    grammar_note: "Danh từ không đếm được. Động từ: elaborate ON sth (không phải 'elaborate about'). Tính từ: elaborate (công phu).",
    usage_note: "Trong cuộc họp: 'Could you elaborate on that point?' = Bạn có thể nói rõ hơn về điểm đó không? — cách lịch sự để hỏi thêm.",
    examples: [
      {
        en: "Could you elaborate on how this will affect the budget?",
        vi: "Bạn có thể giải thích thêm điều này sẽ ảnh hưởng đến ngân sách như thế nào không?"
      },
      {
        en: "I think this point needs some elaboration.",
        vi: "Tôi nghĩ điểm này cần được giải thích thêm."
      },
      {
        en: "He elaborated on his proposal with specific examples.",
        vi: "Anh ấy trình bày thêm về đề xuất của mình bằng các ví dụ cụ thể."
      }
    ],
    collocations: ["elaborate on", "need elaboration", "without elaboration", "further elaboration"],
    common_mistakes: "❌ 'elaborate about' → ✅ 'elaborate on' (giới từ 'on' mới đúng)",
    synonyms: ["explanation", "expansion", "detail", "development"],
    antonyms: ["summary", "simplification"]
  },

  {
    id: "m004",
    word: "facilitate",
    phonetic: "/fəˈsɪlɪteɪt/",
    type: "verb",
    level: "B2",
    set: "meeting-vocab",
    vn: "điều phối (cuộc họp), tạo điều kiện thuận lợi",
    definition_en: "To make a process easier or to lead/guide a meeting or discussion.",
    definition_vi: "Làm cho một quá trình dễ dàng hơn, hoặc điều phối/hướng dẫn một cuộc họp hay thảo luận.",
    grammar_note: "Ngoại động từ. Danh từ: facilitator (người điều phối), facilitation. Khác với 'lead' — facilitate = hỗ trợ cả nhóm, không phải ra lệnh.",
    usage_note: "Facilitator khác với Chairperson: facilitator tập trung vào quá trình thảo luận; chairperson tập trung vào nội dung.",
    examples: [
      {
        en: "She was asked to facilitate the workshop on communication skills.",
        vi: "Cô ấy được yêu cầu điều phối buổi workshop về kỹ năng giao tiếp."
      },
      {
        en: "Good meeting facilitation ensures everyone gets to speak.",
        vi: "Điều phối cuộc họp tốt đảm bảo mọi người đều có cơ hội phát biểu."
      },
      {
        en: "Technology can facilitate collaboration across different time zones.",
        vi: "Công nghệ có thể tạo điều kiện cộng tác qua các múi giờ khác nhau."
      }
    ],
    collocations: ["facilitate a meeting", "facilitate discussion", "facilitate collaboration", "meeting facilitator"],
    common_mistakes: "❌ 'facilitate to do' → ✅ 'facilitate sth' (không dùng infinitive sau facilitate)",
    synonyms: ["lead", "coordinate", "enable", "moderate"],
    antonyms: ["hinder", "obstruct", "complicate"]
  },

  {
    id: "m005",
    word: "tentative",
    phonetic: "/ˈten.tə.tɪv/",
    type: "adjective",
    level: "B2",
    set: "meeting-vocab",
    vn: "tạm thời, chưa chắc chắn, thăm dò",
    definition_en: "Not certain or final; done as a first attempt and subject to change.",
    definition_vi: "Không chắc chắn hoặc chưa phải lần cuối; được thực hiện như một thử nghiệm đầu tiên và có thể thay đổi.",
    grammar_note: "Tính từ. Trạng từ: tentatively. Phân biệt: tentative ≠ temporary (temporary = tạm thời về thời gian; tentative = chưa quyết định).",
    usage_note: "Rất phổ biến trong scheduling email: 'I've put a tentative hold on the room' = tôi đã đặt giữ phòng tạm thời.",
    examples: [
      {
        en: "We have a tentative meeting scheduled for next Friday — I'll confirm tomorrow.",
        vi: "Chúng ta có một cuộc họp tạm thời vào thứ Sáu tuần tới — tôi sẽ xác nhận vào ngày mai."
      },
      {
        en: "His agreement was tentative — he wants to review the contract first.",
        vi: "Sự đồng ý của anh ấy còn tạm thời — anh ấy muốn xem lại hợp đồng trước."
      },
      {
        en: "Could we set a tentative deadline of December 15?",
        vi: "Chúng ta có thể đặt hạn chót tạm thời là ngày 15 tháng 12 không?"
      }
    ],
    collocations: ["tentative agreement", "tentative schedule", "tentative plan", "tentative deadline", "tentatively scheduled"],
    common_mistakes: "❌ Nhầm tentative với 'temporary' — tentative = chưa quyết định; temporary = trong một khoảng thời gian ngắn.",
    synonyms: ["provisional", "preliminary", "uncertain", "exploratory"],
    antonyms: ["definite", "confirmed", "certain", "final"]
  },

  // ══════════════════════════════════════════════════
  //  SET 4 — PRESENTATION VOCABULARY (B2)
  // ══════════════════════════════════════════════════

  {
    id: "p001",
    word: "compelling",
    phonetic: "/kəmˈpelɪŋ/",
    type: "adjective",
    level: "B2",
    set: "presentation-vocab",
    vn: "thuyết phục mạnh mẽ, hấp dẫn không thể cưỡng lại",
    definition_en: "Extremely interesting or persuasive, making you feel certain about something.",
    definition_vi: "Cực kỳ thú vị hoặc thuyết phục, khiến bạn cảm thấy chắc chắn về điều gì đó.",
    grammar_note: "Tính từ, dùng trước danh từ hoặc sau be. Động từ gốc: compel (buộc phải). Danh từ: compulsion.",
    usage_note: "'A compelling argument/case/story' — dùng để mô tả lập luận hay câu chuyện rất thuyết phục. Stronger than 'interesting'.",
    examples: [
      {
        en: "She made a compelling case for investing in employee training.",
        vi: "Cô ấy đưa ra một lập luận thuyết phục mạnh mẽ cho việc đầu tư vào đào tạo nhân viên."
      },
      {
        en: "The data tells a compelling story about customer behavior.",
        vi: "Dữ liệu kể một câu chuyện hấp dẫn về hành vi của khách hàng."
      },
      {
        en: "His presentation was so compelling that everyone stayed an extra 20 minutes.",
        vi: "Bài thuyết trình của anh ấy hấp dẫn đến mức mọi người ở lại thêm 20 phút."
      }
    ],
    collocations: ["compelling argument", "compelling evidence", "compelling story", "compelling reason", "compelling presentation"],
    common_mistakes: "❌ 'very compelling' — 'compelling' đã có nghĩa mạnh; thay vào đó dùng 'highly compelling' hoặc giữ nguyên.",
    synonyms: ["persuasive", "convincing", "powerful", "gripping"],
    antonyms: ["weak", "unconvincing", "unpersuasive"]
  },

  {
    id: "p002",
    word: "implication",
    phonetic: "/ˌɪm.plɪˈkeɪ.ʃən/",
    type: "noun",
    level: "B2",
    set: "presentation-vocab",
    vn: "hàm ý, tác động, hệ quả (thường được suy ra)",
    definition_en: "A conclusion or consequence suggested but not directly stated; a possible effect.",
    definition_vi: "Kết luận hoặc hệ quả được gợi ý chứ không nói thẳng; tác động tiềm tàng.",
    grammar_note: "Thường dùng số nhiều: implications. 'The implications of this decision are...' = hậu quả/tác động. Phân biệt: implication ≠ implementation.",
    usage_note: "Trong thuyết trình: 'What are the implications of this data?' = Dữ liệu này có ý nghĩa gì với chúng ta? Dùng để phân tích sâu hơn con số.",
    examples: [
      {
        en: "The implications of this policy change are significant for our team.",
        vi: "Các tác động của thay đổi chính sách này rất đáng kể đối với nhóm chúng ta."
      },
      {
        en: "Let me walk you through the financial implications of this decision.",
        vi: "Hãy để tôi trình bày các tác động tài chính của quyết định này."
      },
      {
        en: "The long-term implications are still unclear.",
        vi: "Các tác động dài hạn vẫn còn chưa rõ ràng."
      }
    ],
    collocations: ["have implications for", "financial/legal implications", "long-term implications", "wider implications", "implications of"],
    common_mistakes: "❌ Nhầm 'implication' với 'implementation' (thực hiện) — đây là lỗi phổ biến!",
    synonyms: ["consequence", "impact", "significance", "ramification"],
    antonyms: []
  },

  {
    id: "p003",
    word: "takeaway",
    phonetic: "/ˈteɪk.ə.weɪ/",
    type: "noun",
    level: "B1",
    set: "presentation-vocab",
    vn: "thông điệp/bài học chính (người nghe mang về)",
    definition_en: "The main point or lesson from a presentation, meeting, or experience.",
    definition_vi: "Điểm chính hoặc bài học quan trọng nhất từ một buổi thuyết trình, cuộc họp hay trải nghiệm.",
    grammar_note: "Danh từ đếm được. Số nhiều: takeaways. Dùng nhiều trong business English: 'key takeaways' = những điểm quan trọng nhất.",
    usage_note: "Kết thúc thuyết trình hiệu quả: 'The three key takeaways from today are...' — giúp người nghe nhớ điều quan trọng nhất.",
    examples: [
      {
        en: "What's the main takeaway from this research?",
        vi: "Thông điệp chính từ nghiên cứu này là gì?"
      },
      {
        en: "Let me summarize the key takeaways before we close.",
        vi: "Hãy để tôi tóm tắt các điểm chính trước khi kết thúc."
      },
      {
        en: "The biggest takeaway is that our customers value speed over price.",
        vi: "Điều quan trọng nhất rút ra là khách hàng của chúng ta coi trọng tốc độ hơn giá cả."
      }
    ],
    collocations: ["key takeaway", "main takeaway", "biggest takeaway", "takeaway message", "takeaways from"],
    common_mistakes: "❌ Đừng nhầm với 'takeaway' = đồ ăn mang về (UK English) — context sẽ phân biệt.",
    synonyms: ["key point", "lesson", "conclusion", "main message"],
    antonyms: []
  },

  // ══════════════════════════════════════════════════
  //  SET 5 — GRAMMAR FOCUS (cấu trúc ngữ pháp có ví dụ)
  // ══════════════════════════════════════════════════

  {
    id: "g001",
    word: "despite / in spite of",
    phonetic: "/dɪˈspaɪt/ /ɪn spaɪt əv/",
    type: "preposition (grammar)",
    level: "B1",
    set: "grammar-focus",
    vn: "mặc dù, dù cho (đứng trước danh từ / V-ing)",
    definition_en: "Used to introduce a fact that makes the other part of the sentence surprising. Followed by a noun or V-ing (NOT a clause).",
    definition_vi: "Dùng để nêu một sự thật làm phần còn lại của câu trở nên đáng ngạc nhiên. Theo sau là danh từ hoặc V-ing (KHÔNG phải mệnh đề).",
    grammar_note: "Despite/In spite of + NOUN/V-ing (KHÔNG dùng Despite/In spite of + that/clause). So sánh: 'Although' + mệnh đề đầy đủ.",
    usage_note: "Lỗi phổ biến: 'Despite that he worked hard' — sai! Phải là 'Despite working hard' hoặc 'Although he worked hard'.",
    examples: [
      {
        en: "Despite the heavy rain, the event continued as planned.",
        vi: "Mặc dù trời mưa to, sự kiện vẫn tiếp tục như kế hoạch."
      },
      {
        en: "In spite of feeling tired, she delivered an excellent presentation.",
        vi: "Dù cảm thấy mệt, cô ấy vẫn thuyết trình xuất sắc."
      },
      {
        en: "Despite working overtime, we didn't finish the project on time.",
        vi: "Mặc dù làm thêm giờ, chúng tôi vẫn không hoàn thành dự án đúng hạn."
      }
    ],
    collocations: ["despite this / that (noun/pronoun)", "despite everything", "in spite of this"],
    common_mistakes: "❌ 'Despite that the results were good...' → ✅ 'Despite the good results...' hoặc ✅ 'Although the results were good...'",
    synonyms: ["although (clause)", "even though (clause)", "regardless of"],
    antonyms: ["because of", "due to", "as a result of"]
  },

  {
    id: "g002",
    word: "used to / would (past habits)",
    phonetic: "/juːst tuː/ /wʊd/",
    type: "modal (grammar)",
    level: "B1",
    set: "grammar-focus",
    vn: "diễn đạt thói quen hoặc trạng thái trong quá khứ (không còn nữa)",
    definition_en: "'Used to' describes past habits OR states that no longer exist. 'Would' describes past habits ONLY (not states).",
    definition_vi: "'Used to' diễn tả thói quen HOẶC trạng thái trong quá khứ đã không còn. 'Would' chỉ diễn tả thói quen (không dùng cho trạng thái).",
    grammar_note: "QUAN TRỌNG: 'Would' không thể thay thế 'used to' với động từ trạng thái (be, have, know, like...). 'I used to be shy' ✅ / 'I would be shy' ❌",
    usage_note: "Cả hai đều dùng để kể chuyện về quá khứ. 'Would' mang màu sắc văn chương/nostalgic hơn.",
    examples: [
      {
        en: "I used to work in a small startup. (trạng thái/thói quen → dùng 'used to')",
        vi: "Tôi từng làm việc ở một startup nhỏ."
      },
      {
        en: "Every Friday, we would have team lunch together. (thói quen lặp lại → dùng 'would' OK)",
        vi: "Mỗi thứ Sáu, chúng tôi thường ăn trưa cùng nhau."
      },
      {
        en: "She used to be very shy in meetings. (trạng thái → chỉ dùng 'used to', KHÔNG 'would')",
        vi: "Cô ấy từng rất nhút nhát trong các cuộc họp."
      }
    ],
    collocations: ["used to + V (infinitive)", "would + V (infinitive)", "didn't use to", "did you use to?"],
    common_mistakes: "❌ 'I would be nervous in meetings' (trạng thái) → ✅ 'I used to be nervous in meetings'",
    synonyms: [],
    antonyms: []
  },

  {
    id: "g003",
    word: "make / do (phân biệt)",
    phonetic: "/meɪk/ /duː/",
    type: "verb (grammar)",
    level: "B1",
    set: "grammar-focus",
    vn: "make (tạo ra/gây ra) vs do (thực hiện hành động/hoạt động)",
    definition_en: "'Make' = create something new, produce a result. 'Do' = perform an action, activity, or task (without specifying what is created).",
    definition_vi: "'Make' = tạo ra thứ gì đó mới, gây ra kết quả. 'Do' = thực hiện một hành động, hoạt động, hoặc nhiệm vụ (không tạo ra sản phẩm cụ thể).",
    grammar_note: "Không có quy tắc tuyệt đối — cần học collocations. Một số trường hợp: make a decision, make a mistake, make progress / do a task, do research, do business.",
    usage_note: "Mẹo: 'make' thường có 'kết quả' (make a cake → có cái bánh); 'do' thường là quá trình (do homework → không tạo ra sản phẩm).",
    examples: [
      {
        en: "We need to make a decision by Friday. / We need to do our research first.",
        vi: "Chúng ta cần đưa ra quyết định trước thứ Sáu. / Chúng ta cần nghiên cứu trước."
      },
      {
        en: "She made a great impression on the client. / She did an excellent job.",
        vi: "Cô ấy tạo ấn tượng tốt với khách hàng. / Cô ấy đã làm rất tốt."
      }
    ],
    collocations: [
      "MAKE: a decision, a mistake, a suggestion, a request, an effort, a profit, an appointment, progress, a difference",
      "DO: business, research, a task, homework, work, your best, a favor, damage, harm, the dishes"
    ],
    common_mistakes: "❌ 'do a mistake' → ✅ 'make a mistake' | ❌ 'make research' → ✅ 'do research'",
    synonyms: [],
    antonyms: []
  },

  // ══════════════════════════════════════════════════
  //  SET 6 — PHRASAL VERBS IN BUSINESS (B1-B2)
  // ══════════════════════════════════════════════════

  {
    id: "pv001",
    word: "bring up",
    phonetic: "/brɪŋ ʌp/",
    type: "phrasal verb",
    level: "B1",
    set: "phrasal-verbs",
    vn: "đề cập, nêu ra (vấn đề trong cuộc họp)",
    definition_en: "To mention a subject or start to talk about it in a conversation or meeting.",
    definition_vi: "Đề cập một vấn đề hoặc bắt đầu nói về nó trong cuộc trò chuyện hay cuộc họp.",
    grammar_note: "Separable: 'bring sth up' hoặc 'bring up sth'. Không thể dùng: 'bring up about sth'.",
    usage_note: "Natural cách dùng trong cuộc họp: 'I'd like to bring up a concern about the timeline.'",
    examples: [
      {
        en: "I'd like to bring up the issue of team communication.",
        vi: "Tôi muốn đề cập đến vấn đề giao tiếp trong nhóm."
      },
      {
        en: "Could you bring that up at the next team meeting?",
        vi: "Bạn có thể đề cập điều đó trong cuộc họp nhóm tiếp theo không?"
      }
    ],
    collocations: ["bring up an issue", "bring up a concern", "bring up a point", "bring it up"],
    common_mistakes: "❌ 'bring up about' → ✅ 'bring up' (không cần 'about')",
    synonyms: ["raise", "mention", "introduce", "put forward"],
    antonyms: ["drop", "avoid", "ignore"]
  },

  {
    id: "pv002",
    word: "back up",
    phonetic: "/bæk ʌp/",
    type: "phrasal verb",
    level: "B1",
    set: "phrasal-verbs",
    vn: "hỗ trợ, bảo vệ ý kiến; sao lưu (dữ liệu)",
    definition_en: "1) To support someone or confirm that something is true. 2) To make a copy of data.",
    definition_vi: "1) Ủng hộ ai đó hoặc xác nhận điều gì đó là đúng. 2) Tạo bản sao lưu dữ liệu.",
    grammar_note: "Nghĩa 1 (hỗ trợ): back sb up, back up a claim. Nghĩa 2 (IT): back up data/files. Danh từ: backup (không có dấu cách).",
    usage_note: "Trong thuyết trình/họp: 'The data backs up my argument' = Dữ liệu ủng hộ lập luận của tôi.",
    examples: [
      {
        en: "Do you have any data to back up this claim?",
        vi: "Bạn có dữ liệu nào để hỗ trợ luận điểm này không?"
      },
      {
        en: "My colleague backed me up during the presentation.",
        vi: "Đồng nghiệp của tôi đã ủng hộ tôi trong buổi thuyết trình."
      },
      {
        en: "Always back up your files before updating the system.",
        vi: "Luôn sao lưu tệp của bạn trước khi cập nhật hệ thống."
      }
    ],
    collocations: ["back up a claim", "back up data", "back sb up", "backup plan", "make a backup"],
    common_mistakes: "❌ 'back-up' khi dùng như động từ → ✅ 'back up' (tách rời); 'backup' (liền) khi là danh từ/tính từ.",
    synonyms: ["support", "confirm", "substantiate", "verify"],
    antonyms: ["contradict", "undermine", "refute"]
  },

  {
    id: "pv003",
    word: "break down",
    phonetic: "/breɪk daʊn/",
    type: "phrasal verb",
    level: "B1",
    set: "phrasal-verbs",
    vn: "chia nhỏ (vấn đề); phân tích; hỏng hóc",
    definition_en: "1) To divide a complex thing into smaller parts for analysis. 2) To stop working (machines). 3) To fail (negotiations/communication).",
    definition_vi: "1) Chia nhỏ một vấn đề phức tạp để phân tích. 2) Bị hỏng (máy móc). 3) Thất bại (đàm phán, giao tiếp).",
    grammar_note: "Separable: 'break sth down' hoặc 'break down sth'. Danh từ: breakdown (liền nhau).",
    usage_note: "Trong presentations: 'Let me break this down' = để tôi phân tích điều này từng bước một. Rất tự nhiên.",
    examples: [
      {
        en: "Let me break down the costs for you.",
        vi: "Hãy để tôi phân tích chi phí cho bạn."
      },
      {
        en: "The negotiations broke down after three weeks.",
        vi: "Các cuộc đàm phán đổ vỡ sau ba tuần."
      },
      {
        en: "Can you break this process down into smaller steps?",
        vi: "Bạn có thể chia nhỏ quy trình này thành các bước nhỏ hơn không?"
      }
    ],
    collocations: ["break down costs", "break down a process", "communication breakdown", "negotiations broke down"],
    common_mistakes: "❌ 'breakdown' (liền) dùng như động từ → ✅ 'break down' (tách) khi là động từ",
    synonyms: ["analyze", "decompose", "divide", "dissect"],
    antonyms: ["combine", "integrate", "build up"]
  }

];

// ══════════════════════════════════════════════════════
//  GRAMMAR CARDS — Bảng ngữ pháp song ngữ
// ══════════════════════════════════════════════════════

const GRAMMAR_CARDS = [
  {
    id: "gc001",
    title: "Present Perfect vs Simple Past",
    title_vi: "Thì hiện tại hoàn thành vs Quá khứ đơn",
    level: "B1",
    summary_en: "Use Present Perfect when time is not specified or when results matter NOW. Use Simple Past when time is specified.",
    summary_vi: "Dùng Hiện tại hoàn thành khi không nêu thời gian cụ thể hoặc kết quả liên quan đến HIỆN TẠI. Dùng Quá khứ đơn khi có thời gian cụ thể.",
    formula: "Present Perfect: have/has + past participle\nSimple Past: V2 (verb past form)",
    signal_words: {
      present_perfect: ["already, yet, just, recently, ever, never, so far, up to now, since, for"],
      simple_past: ["yesterday, last week/month/year, in 2020, ago, when I was..., at that time"]
    },
    examples: [
      {
        sentence_en: "I have finished the report. (result matters now — it's done)",
        sentence_vi: "Tôi đã hoàn thành báo cáo. (kết quả quan trọng lúc này)",
        type: "present_perfect"
      },
      {
        sentence_en: "I finished the report yesterday. (specific time in the past)",
        sentence_vi: "Tôi đã hoàn thành báo cáo hôm qua. (thời gian cụ thể)",
        type: "simple_past"
      },
      {
        sentence_en: "Have you ever presented to a large audience?",
        sentence_vi: "Bạn đã bao giờ thuyết trình trước khán giả lớn chưa?",
        type: "present_perfect"
      },
      {
        sentence_en: "She presented to 500 people last year.",
        sentence_vi: "Cô ấy đã thuyết trình trước 500 người năm ngoái.",
        type: "simple_past"
      }
    ],
    common_mistakes: [
      { wrong: "I have met him yesterday.", correct: "I met him yesterday.", note: "'Yesterday' = specific time → Simple Past" },
      { wrong: "Did you finish the report already?", correct: "Have you finished the report already?", note: "'Already' with questions about completion → Present Perfect" }
    ]
  },

  {
    id: "gc002",
    title: "Passive Voice in Business",
    title_vi: "Câu bị động trong tiếng Anh thương mại",
    level: "B2",
    summary_en: "Passive voice is widely used in business to sound objective, formal, or to avoid blaming someone.",
    summary_vi: "Câu bị động được dùng nhiều trong tiếng Anh thương mại để nghe khách quan, formal hơn, hoặc tránh đổ lỗi.",
    formula: "Subject + am/is/are/was/were/has been/will be + past participle (+ by agent)",
    signal_words: {
      active: ["We decided...", "The team approved...", "I will send..."],
      passive: ["A decision was made...", "The proposal has been approved...", "The report will be sent..."]
    },
    examples: [
      {
        sentence_en: "The meeting has been rescheduled to Thursday. (formal, objective)",
        sentence_vi: "Cuộc họp đã được dời lịch sang thứ Năm.",
        type: "passive — business formal"
      },
      {
        sentence_en: "Mistakes were made in the original estimate. (avoid blame)",
        sentence_vi: "Đã có sai sót trong ước tính ban đầu. (tránh đổ lỗi)",
        type: "passive — avoiding blame"
      },
      {
        sentence_en: "The proposal will be reviewed by the board next week.",
        sentence_vi: "Đề xuất sẽ được ban lãnh đạo xem xét vào tuần tới.",
        type: "passive — future"
      }
    ],
    common_mistakes: [
      { wrong: "The report was written by I.", correct: "The report was written by me.", note: "Dùng tân ngữ (me, him, her, us, them) sau 'by'" },
      { wrong: "It was happened suddenly.", correct: "It happened suddenly.", note: "Intransitive verbs (happen, occur, arise) không có dạng bị động" }
    ]
  },

  {
    id: "gc003",
    title: "Conditional Types 1 & 2",
    title_vi: "Câu điều kiện loại 1 và 2",
    level: "B1",
    summary_en: "Type 1 = real/possible future. Type 2 = hypothetical/unlikely present or future.",
    summary_vi: "Loại 1 = thực tế/có thể xảy ra. Loại 2 = giả định/khó xảy ra ở hiện tại hoặc tương lai.",
    formula: "Type 1: If + Simple Present → will + base verb\nType 2: If + Simple Past → would + base verb",
    signal_words: {
      type1: ["if, unless, as long as, provided that + present tense"],
      type2: ["if, imagine, suppose + past tense (were for all subjects in formal)"]
    },
    examples: [
      {
        sentence_en: "If we launch on time, we will capture the market. (Type 1 — realistic plan)",
        sentence_vi: "Nếu chúng ta ra mắt đúng hạn, chúng ta sẽ chiếm lĩnh thị trường.",
        type: "Type 1"
      },
      {
        sentence_en: "If we had more budget, we would hire two more engineers. (Type 2 — hypothetical)",
        sentence_vi: "Nếu chúng ta có thêm ngân sách, chúng ta sẽ tuyển thêm hai kỹ sư.",
        type: "Type 2"
      },
      {
        sentence_en: "If I were the manager, I would restructure the team.",
        sentence_vi: "Nếu tôi là quản lý, tôi sẽ tái cấu trúc nhóm.",
        type: "Type 2 — 'were' for all subjects (formal)"
      }
    ],
    common_mistakes: [
      { wrong: "If I will get the job, I will start immediately.", correct: "If I get the job, I will start immediately.", note: "Mệnh đề if của Type 1 KHÔNG dùng 'will'" },
      { wrong: "If I was you, I would apologize.", correct: "If I were you, I would apologize.", note: "'Were' dùng cho tất cả ngôi trong Type 2 (formal)" }
    ]
  }
];

// ══════════════════════════════════════════════════════
//  WORD SETS DEFINITION (updated with new sets)
// ══════════════════════════════════════════════════════

const WORD_SETS_EXT = {
  "workplace-core":    { name: "🏢 Workplace Core", level: "B1-B2", count: 5 },
  "email-vocab":       { name: "✉️ Email Writing",   level: "B1-B2", count: 5 },
  "meeting-vocab":     { name: "🎙️ Meetings",        level: "B1-B2", count: 5 },
  "presentation-vocab":{ name: "📊 Presentations",   level: "B2",    count: 3 },
  "grammar-focus":     { name: "📐 Grammar Focus",   level: "B1-B2", count: 3 },
  "phrasal-verbs":     { name: "🔗 Phrasal Verbs",   level: "B1-B2", count: 3 }
};
