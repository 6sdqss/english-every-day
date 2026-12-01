// ===== DATA =====
const WORDS = [
  { word:"seamless", phonetic:"/ˈsiːm.ləs/", type:"adjective",
    meaning:"Trơn tru, không có chỗ nối — mô tả quy trình mượt mà.",
    example:'"The transition was completely seamless — customers barely noticed any difference."',
    tags:["business","process"] },
  { word:"concise", phonetic:"/kənˈsaɪs/", type:"adjective",
    meaning:"Súc tích, ngắn gọn nhưng đầy đủ ý.",
    example:'"Please keep your summary concise — no more than three bullet points."',
    tags:["writing","email"] },
  { word:"delegate", phonetic:"/ˈdel.ɪ.ɡeɪt/", type:"verb",
    meaning:"Phân công, giao việc cho người khác.",
    example:'"She decided to delegate the data entry task to her junior colleague."',
    tags:["management","teamwork"] },
  { word:"proactive", phonetic:"/prəʊˈæk.tɪv/", type:"adjective",
    meaning:"Chủ động — hành động trước khi vấn đề xảy ra.",
    example:'"We need to be more proactive about collecting customer feedback."',
    tags:["attitude","business"] },
  { word:"streamline", phonetic:"/ˈstriːm.laɪn/", type:"verb",
    meaning:"Tối giản hóa, làm cho quy trình hiệu quả hơn.",
    example:'"The new software helped us streamline the entire onboarding process."',
    tags:["process","efficiency"] },
  { word:"leverage", phonetic:"/ˈlev.ər.ɪdʒ/", type:"verb",
    meaning:"Tận dụng, khai thác (nguồn lực, kỹ năng) để đạt lợi thế.",
    example:'"We can leverage our existing customer base to grow the new product line."',
    tags:["business","strategy"] },
  { word:"initiative", phonetic:"/ɪˈnɪʃ.ə.tɪv/", type:"noun",
    meaning:"Sáng kiến, dự án khởi xướng; hoặc tính chủ động.",
    example:'"The marketing initiative resulted in a 30% increase in brand awareness."',
    tags:["business","leadership"] },
  { word:"benchmark", phonetic:"/ˈbentʃ.mɑːk/", type:"noun",
    meaning:"Tiêu chuẩn tham chiếu để so sánh, đánh giá hiệu suất.",
    example:'"Our conversion rate is now above the industry benchmark."',
    tags:["analytics","business"] },
  { word:"articulate", phonetic:"/ɑːˈtɪk.jʊ.lət/", type:"adjective",
    meaning:"Diễn đạt rõ ràng, mạch lạc — dùng cho người nói/viết giỏi.",
    example:'"She was very articulate in explaining the new strategy to the board."',
    tags:["communication","skills"] },
  { word:"facilitate", phonetic:"/fəˈsɪl.ɪ.teɪt/", type:"verb",
    meaning:"Tạo điều kiện, giúp cho quá trình diễn ra dễ dàng hơn.",
    example:'"The project manager facilitated the discussion between the two teams."',
    tags:["management","meeting"] },
];

const QUIZZES = [
  { q:'Chọn câu <em>đúng</em> trong ngữ cảnh email công việc:',
    opts:['I have sent the report yesterday.','I sent the report yesterday.','I have send the report yesterday.','I have been sending the report yesterday.'],
    correct:1,
    explain:'✅ <strong>B đúng!</strong> Có <em>"yesterday"</em> → mốc thời gian rõ ràng → dùng <strong>Past Simple</strong>. Present Perfect dùng khi <em>không có</em> mốc thời gian hoặc kết quả vẫn ảnh hưởng hiện tại.' },
  { q:'Điền vào chỗ trống: "We _____ partners since 2019."',
    opts:['are','were','have been','had been'],
    correct:2,
    explain:'✅ <strong>C đúng!</strong> <em>"Since 2019"</em> + tình trạng vẫn còn → <strong>Present Perfect: have been</strong>. "Chúng tôi đã là đối tác từ 2019 (và vẫn còn)."' },
  { q:'Chọn cách dùng "seamless" <em>đúng</em>:',
    opts:['The meeting was very seamless with 20 people.','She wore a seamless dress to the office.','The integration was seamless — no downtime at all.','He spoke seamless English words.'],
    correct:2,
    explain:'✅ <strong>C đúng!</strong> <em>Seamless</em> mô tả <strong>quy trình, chuyển đổi, trải nghiệm</strong> trơn tru. "Seamless integration" rất phổ biến trong IT & Business English.' },
  { q:'Email nào dùng <em>đúng</em> Present Perfect?',
    opts:['"I have finished the report last Friday."','"I finished the report yesterday at 5pm."','"I have already reviewed your proposal."','"I have been at the office at 8am."'],
    correct:2,
    explain:'✅ <strong>C đúng!</strong> "I have already reviewed" — không có mốc thời gian cụ thể, dùng Present Perfect để nói kết quả liên quan đến hiện tại (bạn đã xem và sẵn sàng phản hồi).' },
  { q:'"Could you _____ the deadline?" — Chọn từ phù hợp nhất:',
    opts:['prolong','extend','stretch','enlarge'],
    correct:1,
    explain:'✅ <strong>B đúng!</strong> <em>Extend the deadline</em> là cụm cố định trong Business English. "Prolong" ít dùng với deadline. "Stretch" và "enlarge" không tự nhiên trong ngữ cảnh này.' },
  { q:'Chọn cách diễn đạt tự nhiên nhất khi muốn hỏi thêm thông tin:',
    opts:['"Tell me more about this."','"Could you elaborate on that point?"','"Explain more, please."','"I want to know more."'],
    correct:1,
    explain:'✅ <strong>B đúng!</strong> <em>"Could you elaborate on that?"</em> lịch sự, chuyên nghiệp — phù hợp meeting, email. Tương tự: "Could you expand on that?" hoặc "Could you clarify?"' },
];

const PHRASES = [
  { en:"I'd like to follow up on…", vi:"Tôi muốn hỏi thêm về…", ctx:"email", ctxLabel:"Email" },
  { en:"Let me get back to you on that.", vi:"Để tôi trả lời bạn sau nhé.", ctx:"daily", ctxLabel:"Nói" },
  { en:"As per our discussion…", vi:"Theo như chúng ta đã trao đổi…", ctx:"formal", ctxLabel:"Formal" },
  { en:"Please find attached the report.", vi:"Vui lòng xem báo cáo đính kèm.", ctx:"email", ctxLabel:"Email" },
  { en:"Could you elaborate on that?", vi:"Bạn có thể nói rõ hơn không?", ctx:"daily", ctxLabel:"Nói" },
  { en:"I'll loop you in on this.", vi:"Tôi sẽ thêm bạn vào chuỗi email này.", ctx:"email", ctxLabel:"Email" },
  { en:"Let's circle back to this later.", vi:"Mình quay lại vấn đề này sau nhé.", ctx:"meeting", ctxLabel:"Meeting" },
  { en:"I'll take ownership of this task.", vi:"Tôi sẽ chịu trách nhiệm cho việc này.", ctx:"formal", ctxLabel:"Formal" },
  { en:"Could we move the deadline?", vi:"Chúng ta có thể dời deadline không?", ctx:"daily", ctxLabel:"Nói" },
  { en:"Please advise at your earliest convenience.", vi:"Vui lòng phản hồi sớm nhất có thể.", ctx:"email", ctxLabel:"Email" },
];

const LESSONS = {
  vocab: {
    title:"📖 Từ vựng — Workplace English",
    level:"B1", time:"15 phút",
    steps:[
      { title:"🔥 Warm-up", sub:"Nhớ lại 3 từ từ hôm qua: seamless, concise, delegate", dur:"2 phút", content:`
        <p>Trước khi học mới, hãy ôn lại:</p>
        <div class="review-words">
          <div class="review-word"><span class="rw-word">seamless</span><span class="rw-vi">trơn tru</span></div>
          <div class="review-word"><span class="rw-word">concise</span><span class="rw-vi">súc tích</span></div>
          <div class="review-word"><span class="rw-word">delegate</span><span class="rw-vi">phân công</span></div>
        </div>
        <p class="tip">💡 <strong>Tip:</strong> Thử dùng mỗi từ trong 1 câu liên quan đến công việc hôm nay của bạn.</p>
      ` },
      { title:"📚 5 từ mới hôm nay", sub:"Leverage, Initiative, Benchmark, Articulate, Facilitate", dur:"8 phút", content:`
        <p>Học theo nhóm chủ đề <strong>Leadership & Analysis</strong>:</p>
        <div class="word-list-lesson"></div>
        <p class="tip">💡 <strong>Nhớ từ nhanh hơn:</strong> liên kết với tình huống thực — "Tôi muốn leverage kinh nghiệm 5 năm này."</p>
      ` },
      { title:"✏️ Điền từ vào câu", sub:"5 câu thực tế từ email & báo cáo", dur:"5 phút", content:`
        <div class="fill-ex">
          <div class="fill-item">
            <p>1. We should _____ our existing network to find new clients.</p>
            <details><summary>Xem đáp án</summary><strong>leverage</strong> — tận dụng mạng lưới sẵn có</details>
          </div>
          <div class="fill-item">
            <p>2. The campaign _____ resulted in 10,000 new users in one month.</p>
            <details><summary>Xem đáp án</summary><strong>initiative</strong> — dự án/sáng kiến đó</details>
          </div>
          <div class="fill-item">
            <p>3. Our performance is now above the industry _____.</p>
            <details><summary>Xem đáp án</summary><strong>benchmark</strong> — tiêu chuẩn ngành</details>
          </div>
          <div class="fill-item">
            <p>4. She was very _____ when presenting the Q3 results.</p>
            <details><summary>Xem đáp án</summary><strong>articulate</strong> — diễn đạt rõ ràng</details>
          </div>
          <div class="fill-item">
            <p>5. The HR team will _____ the onboarding process for new hires.</p>
            <details><summary>Xem đáp án</summary><strong>facilitate</strong> — tạo điều kiện/hỗ trợ</details>
          </div>
        </div>
      ` },
      { title:"🎯 Challenge — Viết email mini", sub:"Dùng ít nhất 2 từ mới trong 1 đoạn email ngắn", dur:"5 phút", content:`
        <p>Viết 3–4 câu email với ít nhất 2 từ hôm nay. Ví dụ:</p>
        <blockquote class="example-email">
          "Hi Team,<br><br>
          I'd like to <strong>leverage</strong> the data we collected last quarter to <strong>benchmark</strong> our performance against competitors. Please find the attached report and let me know if you can <strong>facilitate</strong> a meeting this week.<br><br>
          Best,"
        </blockquote>
        <p class="tip">✍️ Viết vào notepad hoặc gửi cho mình để check nhé!</p>
      ` }
    ]
  },
  grammar: {
    title:"📝 Ngữ pháp — Present Perfect",
    level:"B1", time:"15 phút",
    steps:[
      { title:"🔥 Warm-up", sub:"Ôn lại Past Simple vs Present Perfect", dur:"3 phút", content:`
        <p>Hai thì này hay bị nhầm. Nhớ nhanh:</p>
        <table class="grammar-table">
          <tr><th>Past Simple</th><th>Present Perfect</th></tr>
          <tr><td>Có mốc thời gian rõ ràng</td><td>Không có mốc, hoặc kết quả vẫn hiện hữu</td></tr>
          <tr><td>yesterday, last week, in 2020, at 5pm</td><td>already, just, yet, ever, since, for</td></tr>
          <tr><td>"I <em>sent</em> it yesterday."</td><td>"I <em>have sent</em> it." (xong rồi, không nói khi nào)</td></tr>
        </table>
      ` },
      { title:"📝 Present Perfect — Khi nào dùng?", sub:"Công thức + 4 tình huống thực tế", dur:"7 phút", content:`
        <div class="formula">
          <strong>HAVE / HAS + V3 (past participle)</strong>
        </div>
        <p><strong>Dùng khi:</strong></p>
        <ol class="use-cases">
          <li>✅ <strong>Hành động vừa xong, kết quả liên quan hiện tại</strong><br>
              "I <em>have finished</em> the report." → Xong rồi, có thể nộp</li>
          <li>✅ <strong>Kinh nghiệm (ever/never)</strong><br>
              "Have you <em>ever presented</em> to the board?"</li>
          <li>✅ <strong>Từ trước đến nay (since/for)</strong><br>
              "She <em>has worked</em> here since 2018."</li>
          <li>✅ <strong>Tin tức, thành tích gần đây</strong><br>
              "The team <em>has just launched</em> the new feature."</li>
        </ol>
        <p class="warning">⚠️ <strong>Lỗi thường gặp:</strong> "I <em>have met</em> him yesterday." ❌<br>
        → "yesterday" = mốc cụ thể → Past Simple: "I <em>met</em> him yesterday." ✅</p>
      ` },
      { title:"✏️ Bài tập — Sửa lỗi câu email", sub:"4 câu có lỗi, tự sửa rồi xem đáp án", dur:"4 phút", content:`
        <div class="fill-ex">
          <div class="fill-item">
            <p>1. ❌ "I have submitted the form last Monday."</p>
            <details><summary>Sửa</summary>✅ "I <strong>submitted</strong> the form last Monday." (có "last Monday")</details>
          </div>
          <div class="fill-item">
            <p>2. ❌ "We worked together since January."</p>
            <details><summary>Sửa</summary>✅ "We <strong>have worked</strong> together since January." (since → PP)</details>
          </div>
          <div class="fill-item">
            <p>3. ❌ "Did you already send the invoice?"</p>
            <details><summary>Sửa</summary>✅ "<strong>Have</strong> you already sent the invoice?" (already → PP)</details>
          </div>
          <div class="fill-item">
            <p>4. ❌ "The team has launched the product in Q2."</p>
            <details><summary>Sửa</summary>✅ "The team <strong>launched</strong> the product in Q2." (mốc Q2 cụ thể)</details>
          </div>
        </div>
      ` },
      { title:"🎯 Mini challenge", sub:"Viết 2 câu email dùng Present Perfect", dur:"1 phút", content:`
        <p>Viết 2 câu email thực tế từ công việc của bạn, dùng Present Perfect:</p>
        <blockquote class="example-email">
          "I <strong>have reviewed</strong> the proposal and have a few questions."<br><br>
          "We <strong>have not received</strong> the files yet — could you resend?"
        </blockquote>
        <p class="tip">💡 Lần sau viết email, để ý xem mình có dùng đúng thì không nhé!</p>
      ` }
    ]
  },
  speaking: {
    title:"🎤 Nói & Phát âm — Meeting English",
    level:"B1", time:"15 phút",
    steps:[
      { title:"👂 Nghe & Lặp lại (Shadowing)", sub:"5 câu meeting — nghe → lặp theo → ghi âm", dur:"5 phút", content:`
        <p>Kỹ thuật <strong>Shadowing</strong>: Nghe xong → lặp lại ngay, cố bắt chước intonation (nhấn âm).</p>
        <div class="shadow-list">
          <div class="shadow-item"><span class="sh-num">1</span><span class="sh-en">"Could everyone please mute themselves?"</span><span class="sh-vi">Mọi người tắt micro giúp tôi nhé?</span></div>
          <div class="shadow-item"><span class="sh-num">2</span><span class="sh-en">"Let's get started, shall we?"</span><span class="sh-vi">Mình bắt đầu nhé?</span></div>
          <div class="shadow-item"><span class="sh-num">3</span><span class="sh-en">"Can you hear me okay?"</span><span class="sh-vi">Mọi người nghe tôi rõ chưa?</span></div>
          <div class="shadow-item"><span class="sh-num">4</span><span class="sh-en">"I'll share my screen now."</span><span class="sh-vi">Tôi chia sẻ màn hình nhé.</span></div>
          <div class="shadow-item"><span class="sh-num">5</span><span class="sh-en">"Could you repeat that, please?"</span><span class="sh-vi">Bạn nhắc lại được không?</span></div>
        </div>
      ` },
      { title:"🔊 Phát âm — Âm khó của người Việt", sub:"TH, V/W, Final consonants", dur:"6 phút", content:`
        <div class="pronun-section">
          <h4>❶ Âm /θ/ và /ð/ — "TH"</h4>
          <p>Lưỡi chạm nhẹ răng, thổi hơi ra: <strong>think, that, the, through</strong></p>
          <div class="pronun-ex">
            <span>think /θɪŋk/</span> <span>→ KHÔNG phải "tink" hay "sink"</span>
          </div>
          <h4>❷ /v/ vs /w/</h4>
          <p><strong>V</strong>: môi dưới chạm răng trên — <em>very, value, voice</em><br>
          <strong>W</strong>: môi tròn, thổi — <em>work, we, website</em></p>
          <h4>❸ Phụ âm cuối — đừng nuốt âm</h4>
          <p>Người Việt hay bỏ âm cuối: <em>project</em> không phải "projec", <em>report</em> không phải "repor"</p>
        </div>
      ` },
      { title:"🗣️ Roleplay — Bắt đầu cuộc họp", sub:"Thực hành mở đầu meeting online", dur:"4 phút", content:`
        <p>Thực hành kịch bản này, nói to ra:</p>
        <div class="roleplay-script">
          <div class="role-line host"><span class="role">Bạn (host):</span> "Good morning, everyone. Thanks for joining. Let's get started."</div>
          <div class="role-line host"><span class="role">Bạn:</span> "Today's agenda: we'll review last week's results, then discuss the new plan. Any questions before we begin?"</div>
          <div class="role-line other"><span class="role">Người khác:</span> "Could you share the slides, please?"</div>
          <div class="role-line host"><span class="role">Bạn:</span> "Sure, I'll share my screen now. Can everyone see that?"</div>
        </div>
        <p class="tip">💡 Nói 3 lần: lần 1 chậm, lần 2 bình thường, lần 3 tự nhiên nhất có thể.</p>
      ` },
      { title:"🎯 Challenge — Ghi âm 30 giây", sub:"Giới thiệu bản thân bằng tiếng Anh", dur:"2 phút", content:`
        <p>Ghi âm (voice memo) và nói:</p>
        <blockquote class="example-email">
          "Hi, my name is [tên]. I work at [công ty] as a [vị trí]. I've been in this role for [X] years. Currently, I'm working on [project]. My goal is to improve my English for professional communication."
        </blockquote>
        <p class="tip">🎙️ Nghe lại và tự đánh giá: có nuốt âm cuối không? Phát âm TH đúng chưa?</p>
      ` }
    ]
  },
  reading: {
    title:"🎧 Đọc & Nghe — Business Context",
    level:"B1-B2", time:"15 phút",
    steps:[
      { title:"📰 Đọc nhanh — Skimming", sub:"Đọc tiêu đề + đoạn đầu để nắm ý chính", dur:"3 phút", content:`
        <div class="reading-passage">
          <h4>Remote Work Productivity</h4>
          <p>A recent study by Stanford University found that remote workers are <strong>13% more productive</strong> than their office counterparts. The research, which tracked 500 employees over nine months, revealed that remote workers take shorter breaks, have fewer sick days, and work longer hours.</p>
          <p>However, the study also highlighted challenges: remote workers reported feeling <strong>isolated</strong> and missing the spontaneous collaboration that happens in offices. Many companies are now adopting a <strong>hybrid model</strong> — combining remote and office work — to balance productivity with team cohesion.</p>
        </div>
        <div class="reading-qs">
          <p><strong>Câu hỏi:</strong></p>
          <details><summary>1. Remote workers are more productive by how much?</summary>13% more productive than office workers.</details>
          <details><summary>2. What challenge did remote workers face?</summary>Feeling isolated and missing spontaneous collaboration.</details>
          <details><summary>3. What solution are companies adopting?</summary>A hybrid model — combining remote and office work.</details>
        </div>
      ` },
      { title:"🔑 Từ vựng trong bài — Vocab in context", sub:"Học từ qua ngữ cảnh thực tế", dur:"5 phút", content:`
        <div class="context-words">
          <div class="ctx-word"><span class="cw-word">counterparts</span><span class="cw-def">những người tương đương ở vị trí khác</span><span class="cw-ex">"their office counterparts" = những đồng nghiệp làm ở văn phòng</span></div>
          <div class="ctx-word"><span class="cw-word">spontaneous</span><span class="cw-def">tự phát, không có kế hoạch trước</span><span class="cw-ex">"spontaneous collaboration" = cộng tác bột phát, không lên lịch</span></div>
          <div class="ctx-word"><span class="cw-word">cohesion</span><span class="cw-def">sự gắn kết, đoàn kết</span><span class="cw-ex">"team cohesion" = sự gắn kết của nhóm</span></div>
          <div class="ctx-word"><span class="cw-word">hybrid model</span><span class="cw-def">mô hình lai (kết hợp)</span><span class="cw-ex">Từ rất phổ biến trong business sau 2020</span></div>
        </div>
      ` },
      { title:"🎧 6 Minute English — BBC", sub:"Nghe tập hôm nay + trả lời 2 câu hỏi", dur:"6 phút", content:`
        <p>🎧 <strong>Hôm nay nghe:</strong> Tìm episode mới nhất trên BBC 6 Minute English</p>
        <div class="listen-steps">
          <div class="ls-step"><span>1️⃣</span> Nghe lần 1 — đừng xem transcript, cố hiểu ý chính</div>
          <div class="ls-step"><span>2️⃣</span> Nghe lần 2 — xem transcript, chú ý từ mới</div>
          <div class="ls-step"><span>3️⃣</span> Lặp lại 1-2 câu hay theo kiểu shadowing</div>
        </div>
        <a href="https://www.bbc.co.uk/learningenglish/english/features/6-minute-english" target="_blank" class="ext-link">🔗 Mở BBC 6 Minute English →</a>
        <p class="tip">💡 Không có mạng? Dùng transcript từ lần học trước hoặc đọc bài trong phần Reading.</p>
      ` },
      { title:"🎯 Tóm tắt bằng tiếng Anh", sub:"Viết 3 câu tóm tắt bài đọc bằng từ của bạn", dur:"1 phút", content:`
        <p>Thử viết 3 câu tóm tắt bài "Remote Work Productivity" <strong>không nhìn lại bài</strong>:</p>
        <div class="summary-template">
          <p>The article is about ___________.</p>
          <p>The main finding is that ___________.</p>
          <p>However, there is a challenge: ___________.</p>
        </div>
        <details>
          <summary>Xem gợi ý</summary>
          <div class="example-email">
            "The article is about <strong>remote work and productivity</strong>. The main finding is that <strong>remote workers are 13% more productive</strong>. However, there is a challenge: <strong>they feel isolated and miss team collaboration</strong>."
          </div>
        </details>
      ` }
    ]
  }
};
