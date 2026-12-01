// English Every Day — data.js v3.0
// Business English curriculum for busy Vietnamese professionals

const LESSONS = {
  email: {
    title: "✉️ Email Writing",
    icon: "✉️",
    color: "#6366f1",
    tagline: "Viết email chuyên nghiệp trong 5 phút",
    steps: [
      {
        title: "Subject Lines that Get Opened",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Subject line quyết định 60% email có được mở hay không. Học 3 công thức đơn giản:</p>
</div>

<div class="formula-card">
  <div class="formula-label">📌 Formula 1 — Action + Deadline</div>
  <div class="formula-ex good">✅ "Review needed: Q4 Report by Friday"</div>
  <div class="formula-ex good">✅ "Approval required: Budget proposal (by Dec 5)"</div>
  <div class="formula-ex bad">❌ "Important — please read"</div>
</div>

<div class="formula-card">
  <div class="formula-label">📌 Formula 2 — Project + Status</div>
  <div class="formula-ex good">✅ "Website launch — 3 issues blocking go-live"</div>
  <div class="formula-ex good">✅ "Meeting recap: Product sync 12/01"</div>
  <div class="formula-ex bad">❌ "FYI update"</div>
</div>

<div class="formula-card">
  <div class="formula-label">📌 Formula 3 — Question</div>
  <div class="formula-ex good">✅ "Can we move the deadline to next Monday?"</div>
  <div class="formula-ex good">✅ "Thoughts on the new pricing strategy?"</div>
</div>

<div class="practice-box">
  <div class="practice-label">✍️ Your turn — rewrite this bad subject line:</div>
  <div class="practice-input-wrap">
    <div class="bad-example">"Hello from marketing team"</div>
    <div class="practice-hint">Hint: Imagine you're sending a campaign proposal for December. Use Formula 1 or 3.</div>
  </div>
</div>`
      },
      {
        title: "Opening Lines — Don't Start with 'I Hope'",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Người bản ngữ ít khi dùng "I hope this email finds you well." Đây là những cách mở đầu tự nhiên hơn:</p>
</div>

<div class="compare-table">
  <div class="compare-row header">
    <div>❌ Avoid (robotic)</div>
    <div>✅ Use instead (natural)</div>
  </div>
  <div class="compare-row">
    <div>I hope this email finds you well.</div>
    <div>Thank you for your quick reply.</div>
  </div>
  <div class="compare-row">
    <div>I am writing to inform you...</div>
    <div>Just a quick update on [project]:</div>
  </div>
  <div class="compare-row">
    <div>Please be advised that...</div>
    <div>I wanted to let you know that...</div>
  </div>
  <div class="compare-row">
    <div>I am reaching out to you today...</div>
    <div>Following up on our conversation...</div>
  </div>
  <div class="compare-row">
    <div>As per my last email...</div>
    <div>As mentioned in my previous message...</div>
  </div>
</div>

<div class="tip-box">
  <div class="tip-icon">💡</div>
  <div class="tip-text"><strong>Pro tip:</strong> Reference something specific — a meeting, a question, a document. It shows you're paying attention.<br><br>
  <em>"Thanks for sharing the report yesterday — I had a few thoughts..."</em></div>
</div>`
      },
      {
        title: "Making Requests Politely",
        duration: "4 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Trong tiếng Anh công việc, cách bạn <em>yêu cầu</em> quan trọng không kém nội dung yêu cầu. Đây là thang độ lịch sự:</p>
</div>

<div class="scale-card">
  <div class="scale-title">🔴 Too direct (can sound rude to native speakers)</div>
  <div class="scale-ex">"Send me the file."<br>"Fix this by tomorrow."</div>
</div>
<div class="scale-card">
  <div class="scale-title">🟡 Neutral (acceptable in most cases)</div>
  <div class="scale-ex">"Please send me the file when you have a chance."<br>"Could you fix this by tomorrow?"</div>
</div>
<div class="scale-card">
  <div class="scale-title">🟢 Polite (use with senior colleagues / clients)</div>
  <div class="scale-ex">"Would it be possible to send me the file by end of day?"<br>"I'd appreciate it if you could review this before our meeting."</div>
</div>

<div class="pattern-block">
  <div class="pattern-title">⚡ Useful patterns to memorize:</div>
  <div class="pattern-item">• <strong>Could you...</strong> (most common, safe)</div>
  <div class="pattern-item">• <strong>Would you mind -ing...</strong> (extra polite)</div>
  <div class="pattern-item">• <strong>I was wondering if you could...</strong> (very polite)</div>
  <div class="pattern-item">• <strong>It would be great if you could...</strong> (friendly + professional)</div>
</div>

<div class="practice-box">
  <div class="practice-label">✍️ Make this more polite:</div>
  <div class="bad-example">"Give me feedback on my presentation today."</div>
</div>`
      },
      {
        title: "Closing Lines & Sign-offs",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Ending your email well leaves a good impression. Tránh những cái kết nghe sáo rỗng:</p>
</div>

<div class="compare-table">
  <div class="compare-row header">
    <div>❌ Avoid</div>
    <div>✅ Use instead</div>
  </div>
  <div class="compare-row">
    <div>Thanking you in advance.</div>
    <div>Thank you for your time.</div>
  </div>
  <div class="compare-row">
    <div>Please do not hesitate to contact me.</div>
    <div>Feel free to reach out if you have questions.</div>
  </div>
  <div class="compare-row">
    <div>Looking forward to your earliest reply.</div>
    <div>Looking forward to hearing from you.</div>
  </div>
  <div class="compare-row">
    <div>Your cooperation is greatly appreciated.</div>
    <div>Thanks so much for your help!</div>
  </div>
</div>

<div class="signoff-grid">
  <div class="signoff-title">📝 Sign-off guide:</div>
  <div class="signoff-row"><span class="signoff-word">Best regards,</span><span class="signoff-use">Standard, professional</span></div>
  <div class="signoff-row"><span class="signoff-word">Best,</span><span class="signoff-use">Shorter, modern</span></div>
  <div class="signoff-row"><span class="signoff-word">Thanks,</span><span class="signoff-use">Casual, friendly teams</span></div>
  <div class="signoff-row"><span class="signoff-word">Kind regards,</span><span class="signoff-use">External / formal</span></div>
  <div class="signoff-row"><span class="signoff-word">Cheers,</span><span class="signoff-use">Very casual (UK/AU)</span></div>
</div>`
      }
    ]
  },

  meeting: {
    title: "🎙️ Meetings & Calls",
    icon: "🎙️",
    color: "#8b5cf6",
    tagline: "Tự tin nói trong cuộc họp quốc tế",
    steps: [
      {
        title: "Opening a Meeting in English",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Dù bạn là người dẫn họp hay chỉ tham gia, những câu này giúp bạn bắt đầu tự nhiên:</p>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🎯 Starting the meeting (người dẫn):</div>
  <div class="phrase-item"><span class="phrase-en">"Let's get started."</span><span class="phrase-vi">Bắt đầu thôi nào.</span></div>
  <div class="phrase-item"><span class="phrase-en">"Let's kick things off with..."</span><span class="phrase-vi">Mở đầu với...</span></div>
  <div class="phrase-item"><span class="phrase-en">"We have [X] on the agenda today."</span><span class="phrase-vi">Hôm nay có X điểm cần bàn.</span></div>
  <div class="phrase-item"><span class="phrase-en">"I'll keep this brief — we have 30 minutes."</span><span class="phrase-vi">Tôi sẽ nói ngắn — chúng ta có 30 phút.</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🙋 Joining a discussion (tham gia):</div>
  <div class="phrase-item"><span class="phrase-en">"Just to add to that..."</span><span class="phrase-vi">Thêm vào ý đó...</span></div>
  <div class="phrase-item"><span class="phrase-en">"Can I jump in here?"</span><span class="phrase-vi">Cho tôi xen vào một chút?</span></div>
  <div class="phrase-item"><span class="phrase-en">"That's a good point. I'd also like to mention..."</span><span class="phrase-vi">Điểm hay. Tôi cũng muốn thêm...</span></div>
</div>

<div class="tip-box">
  <div class="tip-icon">🎙️</div>
  <div class="tip-text"><strong>Confidence tip:</strong> Don't start with "Sorry" or "Maybe this is a stupid question." Start strong: <em>"I'd like to add..."</em> or <em>"From my side..."</em></div>
</div>`
      },
      {
        title: "Asking for Clarification",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Không hiểu không có nghĩa là kém — đặt câu hỏi đúng cách là dấu hiệu của người chuyên nghiệp:</p>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🔍 When you didn't catch it:</div>
  <div class="phrase-item"><span class="phrase-en">"I'm sorry, could you repeat that?"</span><span class="phrase-vi">Xin lỗi, bạn có thể nhắc lại không?</span></div>
  <div class="phrase-item"><span class="phrase-en">"Sorry, I lost you there — could you say that again?"</span><span class="phrase-vi">Xin lỗi, tôi bị mất ý — bạn có thể nói lại không?</span></div>
  <div class="phrase-item"><span class="phrase-en">"I didn't quite catch that — could you speak up a bit?"</span><span class="phrase-vi">Tôi không nghe rõ lắm — bạn có thể nói to hơn không?</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🧠 When you need more context:</div>
  <div class="phrase-item"><span class="phrase-en">"Could you elaborate on that?"</span><span class="phrase-vi">Bạn có thể giải thích thêm không?</span></div>
  <div class="phrase-item"><span class="phrase-en">"What do you mean by [X]?"</span><span class="phrase-vi">Bạn ý nói [X] là sao?</span></div>
  <div class="phrase-item"><span class="phrase-en">"Just to make sure I understand — are you saying...?"</span><span class="phrase-vi">Cho tôi xác nhận lại — bạn có nghĩa là...?</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">📞 On video calls specifically:</div>
  <div class="phrase-item"><span class="phrase-en">"Sorry, you're breaking up. Could you repeat?"</span><span class="phrase-vi">Xin lỗi, mạng bị lag. Bạn nhắc lại được không?</span></div>
  <div class="phrase-item"><span class="phrase-en">"I think we might have missed part of that — could you summarize?"</span><span class="phrase-vi">Có vẻ chúng tôi bị mất một phần — bạn tóm tắt lại được không?</span></div>
</div>`
      },
      {
        title: "Giving Your Opinion",
        duration: "4 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Người Việt đôi khi ngại nêu ý kiến trong họp quốc tế. Đây là những cách diễn đạt tự tin mà không aggressive:</p>
</div>

<div class="opinion-scale">
  <div class="scale-row"><span class="confidence soft">Soft:</span><span>"From my perspective..."</span></div>
  <div class="scale-row"><span class="confidence soft">Soft:</span><span>"In my experience..."</span></div>
  <div class="scale-row"><span class="confidence neutral">Neutral:</span><span>"I think / I believe that..."</span></div>
  <div class="scale-row"><span class="confidence neutral">Neutral:</span><span>"My take on this is..."</span></div>
  <div class="scale-row"><span class="confidence strong">Strong:</span><span>"I'm convinced that..."</span></div>
  <div class="scale-row"><span class="confidence strong">Strong:</span><span>"The data clearly shows that..."</span></div>
</div>

<div class="phrase-group mt-16">
  <div class="phrase-group-title">🤝 Agreeing professionally:</div>
  <div class="phrase-item"><span class="phrase-en">"Absolutely. And to build on that..."</span></div>
  <div class="phrase-item"><span class="phrase-en">"That's exactly the point. I'd add..."</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🔄 Disagreeing diplomatically:</div>
  <div class="phrase-item"><span class="phrase-en">"That's an interesting angle. I see it slightly differently..."</span></div>
  <div class="phrase-item"><span class="phrase-en">"I understand where you're coming from, but I'd argue that..."</span></div>
  <div class="phrase-item"><span class="phrase-en">"With respect, the numbers suggest otherwise..."</span></div>
</div>

<div class="tip-box">
  <div class="tip-icon">💬</div>
  <div class="tip-text"><strong>Lưu ý:</strong> Đừng bắt đầu câu phản bác bằng "But..." trực tiếp. Hãy acknowledge trước, rồi mới đưa ra góc nhìn của bạn.</div>
</div>`
      },
      {
        title: "Closing & Action Items",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Kết thúc cuộc họp rõ ràng = không ai phải hỏi lại "So... what's next?" sau đó:</p>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">📋 Summarizing decisions:</div>
  <div class="phrase-item"><span class="phrase-en">"So, to summarize what we've agreed on..."</span></div>
  <div class="phrase-item"><span class="phrase-en">"Let me recap the key points..."</span></div>
  <div class="phrase-item"><span class="phrase-en">"We've decided to [X]. [Name] will handle [Y] by [date]."</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🎯 Assigning action items:</div>
  <div class="phrase-item"><span class="phrase-en">"[Name], can you take ownership of [task]?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Let's assign [task] to [team] with a deadline of [date]."</span></div>
  <div class="phrase-item"><span class="phrase-en">"Who wants to volunteer for [task]?"</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">👋 Closing naturally:</div>
  <div class="phrase-item"><span class="phrase-en">"That covers everything for today. Thanks, everyone!"</span></div>
  <div class="phrase-item"><span class="phrase-en">"We'll follow up via email with the recap."</span></div>
  <div class="phrase-item"><span class="phrase-en">"Let's sync again on [day]. Have a good one!"</span></div>
</div>`
      }
    ]
  },

  presentation: {
    title: "📊 Presentations",
    icon: "📊",
    color: "#ec4899",
    tagline: "Thuyết trình thuyết phục bằng tiếng Anh",
    steps: [
      {
        title: "Opening Strong — Hook Your Audience",
        duration: "4 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">30 giây đầu quyết định người nghe có chú ý tiếp không. Đây là 4 cách mở đầu thuyết trình gây ấn tượng:</p>
</div>

<div class="technique-card">
  <div class="technique-num">1</div>
  <div class="technique-body">
    <div class="technique-name">Start with a question</div>
    <div class="technique-ex">"How many of you have checked your email in the last hour? <em>[pause]</em> This presentation is about why that habit is costing your team 2 hours a day."</div>
  </div>
</div>

<div class="technique-card">
  <div class="technique-num">2</div>
  <div class="technique-body">
    <div class="technique-name">Start with a surprising stat</div>
    <div class="technique-ex">"Businesses lose $37 billion every year to unnecessary meetings. Today, I'll show you how to cut that by 40%."</div>
  </div>
</div>

<div class="technique-card">
  <div class="technique-num">3</div>
  <div class="technique-body">
    <div class="technique-name">Start with a story</div>
    <div class="technique-ex">"Last quarter, our team almost missed a deadline because of one miscommunication. Here's what we learned..."</div>
  </div>
</div>

<div class="technique-card">
  <div class="technique-num">4</div>
  <div class="technique-body">
    <div class="technique-name">State the value upfront (BLUF)</div>
    <div class="technique-ex">"Today I'll show you three changes we can make this month to increase our conversion rate by 15%."</div>
  </div>
</div>`
      },
      {
        title: "Signpost Language — Guide Your Audience",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">"Signposting" là dùng những cụm từ chỉ hướng để người nghe biết bạn đang ở đâu trong bài và sắp đi đến đâu:</p>
</div>

<div class="signpost-grid">
  <div class="sp-section">
    <div class="sp-heading">🚀 Starting a new point</div>
    <div class="sp-items">
      <div>"First of all, I'd like to..."</div>
      <div>"Let's move on to..."</div>
      <div>"Now, turning to..."</div>
      <div>"The next point I want to cover is..."</div>
    </div>
  </div>
  <div class="sp-section">
    <div class="sp-heading">🔗 Connecting ideas</div>
    <div class="sp-items">
      <div>"This brings me to..."</div>
      <div>"Which leads me to..."</div>
      <div>"As a result of this..."</div>
      <div>"Building on that..."</div>
    </div>
  </div>
  <div class="sp-section">
    <div class="sp-heading">🔍 Emphasizing</div>
    <div class="sp-items">
      <div>"The key point here is..."</div>
      <div>"What's really important is..."</div>
      <div>"I want to highlight that..."</div>
      <div>"This is critical: ..."</div>
    </div>
  </div>
  <div class="sp-section">
    <div class="sp-heading">🏁 Closing</div>
    <div class="sp-items">
      <div>"To wrap up..."</div>
      <div>"In conclusion..."</div>
      <div>"The bottom line is..."</div>
      <div>"To summarize the key takeaways..."</div>
    </div>
  </div>
</div>`
      },
      {
        title: "Describing Charts & Data",
        duration: "4 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Khi trình bày số liệu, cần dùng đúng động từ và cụm từ — đây là những gì bạn cần:</p>
</div>

<div class="data-vocab">
  <div class="data-row header">
    <div>What you see</div>
    <div>What to say</div>
  </div>
  <div class="data-row">
    <div>📈 Tăng mạnh</div>
    <div>rose sharply / jumped / surged / skyrocketed</div>
  </div>
  <div class="data-row">
    <div>📉 Giảm mạnh</div>
    <div>dropped / fell sharply / plummeted / declined</div>
  </div>
  <div class="data-row">
    <div>〰️ Ổn định</div>
    <div>remained stable / leveled off / stayed flat</div>
  </div>
  <div class="data-row">
    <div>⛰️ Đạt đỉnh</div>
    <div>reached a peak / hit a high of / peaked at</div>
  </div>
  <div class="data-row">
    <div>📊 Tăng nhẹ</div>
    <div>grew slightly / edged up / increased marginally</div>
  </div>
</div>

<div class="data-templates">
  <div class="template-title">💬 Full sentence templates:</div>
  <div class="template-item">"As you can see from this chart, sales <strong>rose by 23%</strong> in Q3."</div>
  <div class="template-item">"The data shows a <strong>significant drop</strong> in user engagement after October."</div>
  <div class="template-item">"Compared to last year, revenue has <strong>grown by</strong> approximately 15%."</div>
  <div class="template-item">"This spike here corresponds to our campaign launch in August."</div>
</div>`
      },
      {
        title: "Handling Tough Questions",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Phần Q&A đáng sợ hơn bài thuyết trình với nhiều người. Đây là cách xử lý tự tin:</p>
</div>

<div class="qa-scenario">
  <div class="scenario-label">😤 Câu hỏi tấn công / aggressive:</div>
  <div class="scenario-q">"Your numbers don't add up."</div>
  <div class="scenario-a">✅ "That's a fair challenge. Could you point to the specific figure you're questioning? I want to make sure we're aligned."</div>
</div>

<div class="qa-scenario">
  <div class="scenario-label">🤔 Câu hỏi bạn chưa biết câu trả lời:</div>
  <div class="scenario-q">"What's your plan for X market segment?"</div>
  <div class="scenario-a">✅ "That's a great question — it's not something I have the detailed data on right now, but I'll follow up with you after the session."</div>
</div>

<div class="qa-scenario">
  <div class="scenario-label">🔄 Câu hỏi lạc đề:</div>
  <div class="scenario-q">"Can you talk about your pricing model?"</div>
  <div class="scenario-a">✅ "That's worth a separate conversation — today's focus is [X], but I'm happy to connect after to discuss pricing."</div>
</div>

<div class="tip-box">
  <div class="tip-icon">🛡️</div>
  <div class="tip-text"><strong>Mua thời gian:</strong> Never panic-answer. Dùng: "That's a great question." / "Let me think about that for a second." / "Could you clarify what you mean by [X]?"</div>
</div>`
      }
    ]
  },

  smalltalk: {
    title: "☕ Small Talk",
    icon: "☕",
    color: "#f59e0b",
    tagline: "Tạo kết nối với đồng nghiệp quốc tế",
    steps: [
      {
        title: "Breaking the Ice",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Small talk không phải nói chuyện phiếm vô nghĩa — đây là cách build trust và relationship với đồng nghiệp quốc tế:</p>
</div>

<div class="context-phrases">
  <div class="context-title">☁️ Weather (vẫn okay để bắt đầu):</div>
  <div class="phrase-item"><span class="phrase-en">"Beautiful day out there, isn't it?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Crazy weather lately! Do you enjoy the heat?"</span></div>
</div>

<div class="context-phrases">
  <div class="context-title">🏢 Office / Work context:</div>
  <div class="phrase-item"><span class="phrase-en">"How long have you been with the company?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Is this your first time working remotely with a Vietnamese team?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"How was your commute in? / How's the jet lag treating you?"</span></div>
</div>

<div class="context-phrases">
  <div class="context-title">🌏 For international colleagues:</div>
  <div class="phrase-item"><span class="phrase-en">"Is this your first time in Vietnam? What do you think of the food?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Where are you based? Is that a big office?"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Do you travel a lot for work?"</span></div>
</div>

<div class="tip-box">
  <div class="tip-icon">👂</div>
  <div class="tip-text"><strong>Key rule:</strong> Ask follow-up questions. If they say "I love the food here" — ask "What's your favorite dish so far?" Show genuine curiosity.</div>
</div>`
      },
      {
        title: "Talking About Work (Naturally)",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Nói về công việc tự nhiên — không nghe như phỏng vấn hay bài thuyết trình:</p>
</div>

<div class="compare-table">
  <div class="compare-row header">
    <div>❌ Too formal (awkward)</div>
    <div>✅ Natural</div>
  </div>
  <div class="compare-row">
    <div>"I am a content writer specializing in product data management."</div>
    <div>"I work on content — mostly writing product descriptions and managing specs for our online store."</div>
  </div>
  <div class="compare-row">
    <div>"I am responsible for the SEO strategy."</div>
    <div>"I handle SEO — basically making sure our products show up when people search online."</div>
  </div>
  <div class="compare-row">
    <div>"My current project involves automation."</div>
    <div>"I've been building some automation tools to speed up our workflow — pretty fun actually."</div>
  </div>
</div>

<div class="tip-box">
  <div class="tip-icon">✨</div>
  <div class="tip-text"><strong>Formula:</strong> Job title + what you actually do in plain language + optional: something interesting/fun about it. <br><br>"I'm on the content team — I write product pages and I've been automating parts of the process, which saves us a ton of time."</div>
</div>`
      },
      {
        title: "Keeping Conversations Going",
        duration: "3 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Bí quyết để conversation không chết: FORD + follow-up questions</p>
</div>

<div class="ford-grid">
  <div class="ford-card">
    <div class="ford-letter">F</div>
    <div class="ford-word">Family</div>
    <div class="ford-ex">"Do you have family here?" / "Are your kids enjoying school?"</div>
  </div>
  <div class="ford-card">
    <div class="ford-letter">O</div>
    <div class="ford-word">Occupation</div>
    <div class="ford-ex">"How did you end up in this field?" / "What's the most interesting part of your work?"</div>
  </div>
  <div class="ford-card">
    <div class="ford-letter">R</div>
    <div class="ford-word">Recreation</div>
    <div class="ford-ex">"What do you do on weekends?" / "Have you explored the city much?"</div>
  </div>
  <div class="ford-card">
    <div class="ford-letter">D</div>
    <div class="ford-word">Dreams</div>
    <div class="ford-ex">"Where would you love to travel next?" / "Any big plans for the holiday?"</div>
  </div>
</div>

<div class="tip-box">
  <div class="tip-icon">🔄</div>
  <div class="tip-text"><strong>The comeback technique:</strong> After they answer, share your own experience briefly before asking another question. This creates a real dialogue, not an interrogation.</div>
</div>`
      },
      {
        title: "Ending Conversations Gracefully",
        duration: "2 min",
        content: `
<div class="lesson-intro">
  <p class="lead-text">Biết khi nào và cách nào để kết thúc cuộc nói chuyện một cách tự nhiên — không khó xử:</p>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">⏰ When you need to leave:</div>
  <div class="phrase-item"><span class="phrase-en">"It was great chatting! I should get back to my desk."</span></div>
  <div class="phrase-item"><span class="phrase-en">"I'll let you get back to it — good talking to you!"</span></div>
  <div class="phrase-item"><span class="phrase-en">"We should catch up properly sometime. Enjoy the rest of your day!"</span></div>
</div>

<div class="phrase-group">
  <div class="phrase-group-title">🤝 After a meeting / conference:</div>
  <div class="phrase-item"><span class="phrase-en">"Really enjoyed talking — let's connect on LinkedIn!"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Looking forward to working with you on this. Talk soon!"</span></div>
  <div class="phrase-item"><span class="phrase-en">"Let's keep in touch. Have a safe trip back!"</span></div>
</div>

<div class="tip-box">
  <div class="tip-icon">😊</div>
  <div class="tip-text"><strong>Golden rule:</strong> Always end on a positive. Compliment something about the conversation — "Really interesting perspective on X" — before you leave. People remember how you made them feel.</div>
</div>`
      }
    ]
  }
};

// VOCABULARY — Business English sets with spaced repetition metadata
const WORD_SETS = [
  {
    id: "workplace-core",
    title: "Workplace Core 20",
    level: "B1",
    description: "20 từ thiết yếu trong môi trường công việc quốc tế"
  },
  {
    id: "email-vocab",
    title: "Email Essentials",
    level: "B1-B2",
    description: "Từ vựng thường dùng trong email công việc"
  },
  {
    id: "meeting-vocab",
    title: "Meeting & Discussion",
    level: "B2",
    description: "Từ vựng cho cuộc họp và thảo luận chuyên nghiệp"
  }
];

const WORDS = [
  // Workplace Core
  { id: 1, set: "workplace-core", word: "delegate", phonetic: "/ˈdelɪɡeɪt/", vn: "giao việc, ủy quyền", example: "I need to delegate some tasks — I'm overloaded this week.", context: "Management", level: "B1" },
  { id: 2, set: "workplace-core", word: "streamline", phonetic: "/ˈstriːmlaɪn/", vn: "tinh giản, tối ưu hóa quy trình", example: "We're looking to streamline the approval process.", context: "Operations", level: "B1" },
  { id: 3, set: "workplace-core", word: "proactive", phonetic: "/prəʊˈæktɪv/", vn: "chủ động, không đợi vấn đề xảy ra mới xử lý", example: "Let's be proactive about this — don't wait for complaints.", context: "Work style", level: "B1" },
  { id: 4, set: "workplace-core", word: "leverage", phonetic: "/ˈliːvərɪdʒ/", vn: "tận dụng (khai thác lợi thế)", example: "We can leverage our existing network to reach new clients.", context: "Strategy", level: "B2" },
  { id: 5, set: "workplace-core", word: "bandwidth", phonetic: "/ˈbændwɪdθ/", vn: "khả năng xử lý công việc (thời gian / năng lực)", example: "Do you have the bandwidth to take on another project?", context: "Workload", level: "B1" },
  { id: 6, set: "workplace-core", word: "pivot", phonetic: "/ˈpɪvət/", vn: "xoay trục chiến lược, thay đổi hướng đi", example: "We need to pivot our approach given the market change.", context: "Strategy", level: "B2" },
  { id: 7, set: "workplace-core", word: "stakeholder", phonetic: "/ˈsteɪkhoʊldər/", vn: "bên liên quan, người có quyền lợi trong dự án", example: "We need to align all stakeholders before moving forward.", context: "Project", level: "B2" },
  { id: 8, set: "workplace-core", word: "bottleneck", phonetic: "/ˈbɒtlnek/", vn: "nút thắt cổ chai, điểm làm chậm tiến độ", example: "The approval step is our main bottleneck right now.", context: "Process", level: "B1" },
  { id: 9, set: "workplace-core", word: "takeaway", phonetic: "/ˈteɪkəweɪ/", vn: "điểm chính cần nhớ / kết luận quan trọng", example: "The key takeaway from the meeting: launch is delayed by two weeks.", context: "Communication", level: "B1" },
  { id: 10, set: "workplace-core", word: "follow up", phonetic: "/ˈfɒloʊ ʌp/", vn: "theo dõi, nhắc lại / tiếp nối", example: "I'll follow up with the client by end of day.", context: "Communication", level: "B1" },
  // Email vocab
  { id: 11, set: "email-vocab", word: "clarify", phonetic: "/ˈklærɪfaɪ/", vn: "làm rõ, giải thích rõ hơn", example: "Could you clarify the timeline for this deliverable?", context: "Email", level: "B1" },
  { id: 12, set: "email-vocab", word: "circulate", phonetic: "/ˈsɜːkjʊleɪt/", vn: "gửi vòng, phân phối tài liệu cho nhiều người", example: "I'll circulate the meeting notes to the team.", context: "Email", level: "B2" },
  { id: 13, set: "email-vocab", word: "revert", phonetic: "/rɪˈvɜːrt/", vn: "phản hồi, trả lời (dùng phổ biến ở Châu Á)", example: "Please revert to this email once you've reviewed.", context: "Email", level: "B1" },
  { id: 14, set: "email-vocab", word: "loop in", phonetic: "/luːp ɪn/", vn: "thêm ai đó vào email / CC thêm người", example: "Let me loop in the marketing team on this.", context: "Email", level: "B1" },
  { id: 15, set: "email-vocab", word: "tentative", phonetic: "/ˈtentətɪv/", vn: "tạm thời, chưa xác nhận chính thức", example: "I'm sending a tentative agenda — please suggest changes.", context: "Planning", level: "B2" },
  // Meeting vocab
  { id: 16, set: "meeting-vocab", word: "table", phonetic: "/ˈteɪbəl/", vn: "⚠️ Nghĩa khác nhau: UK=hoãn lại; US=đưa ra thảo luận", example: "Let's table this for next meeting. (UK: postpone)", context: "Meetings", level: "B2" },
  { id: 17, set: "meeting-vocab", word: "action item", phonetic: "/ˈækʃən ˈaɪtəm/", vn: "việc cần làm được giao sau cuộc họp", example: "The action item for me is to draft the proposal by Friday.", context: "Meetings", level: "B1" },
  { id: 18, set: "meeting-vocab", word: "defer", phonetic: "/dɪˈfɜːr/", vn: "hoãn lại, trì hoãn (thảo luận/quyết định)", example: "Can we defer this decision until we have more data?", context: "Meetings", level: "B2" },
  { id: 19, set: "meeting-vocab", word: "consensus", phonetic: "/kənˈsensəs/", vn: "sự đồng thuận, nhất trí chung", example: "We need to reach consensus before moving forward.", context: "Decisions", level: "B2" },
  { id: 20, set: "meeting-vocab", word: "agenda", phonetic: "/əˈdʒendə/", vn: "chương trình cuộc họp, danh sách điểm cần bàn", example: "Could you share the agenda before the call?", context: "Meetings", level: "B1" }
];

// QUIZ BANK — Scenario-based, real workplace situations
const QUIZZES = [
  {
    id: 1,
    scenario: "📧 Email scenario",
    question: "Your boss asks for an update on a project. The best email subject line is:",
    options: [
      "Update",
      "Project Atlas — Status Update (Week 48)",
      "FYI — project stuff",
      "Important: Please Read"
    ],
    correct: 1,
    explanation: "Specific subject lines include the project name, type of update, and time reference. Vague subjects like 'Update' or 'Important' get deprioritized."
  },
  {
    id: 2,
    scenario: "🎙️ Meeting scenario",
    question: "In a meeting, someone says something you didn't understand. What's the best response?",
    options: [
      "Say nothing and nod",
      "\"What?\"",
      "\"Could you elaborate on that point?\"",
      "\"Your English is too fast.\""
    ],
    correct: 2,
    explanation: "'Could you elaborate on that?' is professional and shows engagement. Never pretend to understand — it leads to costly miscommunications."
  },
  {
    id: 3,
    scenario: "💼 Workplace vocabulary",
    question: "Your colleague says 'The approval process is our main bottleneck.' What do they mean?",
    options: [
      "The approval process is very important",
      "The approval process is slowing everything down",
      "They need a bottle for the process",
      "The team is stuck at the bottom of the organization"
    ],
    correct: 1,
    explanation: "'Bottleneck' = điểm cổ chai — the step that slows down the entire flow. Very common in business English when discussing process improvement."
  },
  {
    id: 4,
    scenario: "✉️ Email tone",
    question: "You need a report from a colleague urgently. Which email is most appropriate?",
    options: [
      "\"Send me the report NOW.\"",
      "\"Please send me the report.\"",
      "\"Would it be possible to send me the report by 3pm today? It's needed for a client call.\"",
      "\"If you don't mind, possibly, when you have time, could you maybe send the report?\""
    ],
    correct: 2,
    explanation: "Option C is polite AND professional — it includes the deadline and the reason, which makes the request easy to understand and act on."
  },
  {
    id: 5,
    scenario: "📊 Presentation language",
    question: "You're presenting data showing a 40% increase in sales. The best way to describe it is:",
    options: [
      "\"Sales went up a lot\"",
      "\"Sales is big\"",
      "\"Sales surged by 40% compared to the same period last year\"",
      "\"The sales number is 40% more\""
    ],
    correct: 2,
    explanation: "'Surged by 40%' uses precise vocabulary (surged = tăng mạnh, đột biến) and a clear comparison reference. This is how finance and business presentations speak."
  },
  {
    id: 6,
    scenario: "🤝 Small talk",
    question: "An international colleague joins your team. The best way to start a conversation is:",
    options: [
      "\"Do you speak Vietnamese?\"",
      "\"How much is your salary?\"",
      "\"Is this your first time working with a Vietnamese team? How have you found it so far?\"",
      "\"Your English is very good.\""
    ],
    correct: 2,
    explanation: "Open-ended questions about experience create real dialogue. Avoid salary questions (too personal) and complimenting someone's English (can sound condescending)."
  },
  {
    id: 7,
    scenario: "💼 Business vocabulary",
    question: "Your manager says 'Let's loop in the finance team.' What should you do?",
    options: [
      "Call the finance team immediately",
      "Make a loop shape with your fingers",
      "Add the finance team to the email thread / CC them",
      "Remove the finance team from the project"
    ],
    correct: 2,
    explanation: "'Loop in' = include someone in the conversation, usually by adding them to an email CC. Very common in workplace communication."
  },
  {
    id: 8,
    scenario: "🎙️ Disagreeing professionally",
    question: "In a meeting, your colleague proposes a strategy you disagree with. The most professional response is:",
    options: [
      "\"That's wrong.\"",
      "\"No, I don't agree with that at all.\"",
      "\"That's an interesting approach. I see it slightly differently — could I share another angle?\"",
      "Stay silent and do nothing"
    ],
    correct: 2,
    explanation: "Acknowledge first, then present your view. This technique (yes-and or yes-but) shows respect while ensuring your perspective gets heard."
  }
];

// DAILY PHRASES — 30 practical phrases, rotating daily
const PHRASES = [
  { id: 1, en: "Let's circle back on that.", vn: "Hãy quay lại vấn đề đó sau.", context: "Meeting — postponing a topic", tip: "More professional than 'Let's talk about it later'" },
  { id: 2, en: "Can you get me up to speed?", vn: "Bạn có thể cập nhật tình hình cho tôi không?", context: "Rejoining a project/meeting", tip: "Use when you've missed something and need a catch-up" },
  { id: 3, en: "I'll take that offline.", vn: "Tôi sẽ xử lý việc đó ngoài buổi họp.", context: "Meeting — avoiding tangents", tip: "Politely moves a side discussion out of the meeting" },
  { id: 4, en: "Let me push back on that a little.", vn: "Cho tôi phản biện điểm đó một chút.", context: "Meeting — disagreeing professionally", tip: "'Push back' = challenge/question respectfully" },
  { id: 5, en: "We're on the same page.", vn: "Chúng ta hiểu nhau / đồng thuận rồi.", context: "Confirming agreement", tip: "Very common — means everyone understands and agrees" },
  { id: 6, en: "I'll keep you posted.", vn: "Tôi sẽ cập nhật cho bạn.", context: "Promising updates", tip: "Informal but professional — common in emails and chats" },
  { id: 7, en: "This is a bit of a gray area.", vn: "Đây là vùng xám / chưa rõ ràng.", context: "Discussing ambiguous situations", tip: "'Gray area' = unclear rules or boundaries" },
  { id: 8, en: "Let's not reinvent the wheel.", vn: "Đừng làm lại từ đầu những gì đã có.", context: "Process efficiency", tip: "Suggests using existing solutions instead of starting over" },
  { id: 9, en: "What's the ETA on this?", vn: "Khi nào xong việc này?", context: "Project management", tip: "ETA = Estimated Time of Arrival (thời gian dự kiến hoàn thành)" },
  { id: 10, en: "I'll flag this for you.", vn: "Tôi sẽ đánh dấu / nhấn mạnh việc này cho bạn.", context: "Email / calling attention to something", tip: "'Flag' = highlight something important for review" },
  { id: 11, en: "Let's sync up later.", vn: "Mình nói chuyện sau nhé.", context: "Scheduling a quick check-in", tip: "'Sync up' = meet briefly to align — very common in tech/startup culture" },
  { id: 12, en: "Could you elaborate on that?", vn: "Bạn có thể giải thích thêm không?", context: "Meetings — asking for more detail", tip: "More professional than 'What do you mean?'" },
  { id: 13, en: "Let's put a pin in it.", vn: "Hãy tạm giữ ý đó lại.", context: "Meeting — pause a topic to revisit", tip: "Similar to 'circle back' — pause without dismissing" },
  { id: 14, en: "This is a priority for us.", vn: "Đây là ưu tiên của chúng ta.", context: "Setting expectations", tip: "Direct and clear — good for alignment conversations" },
  { id: 15, en: "I'll run it by the team.", vn: "Tôi sẽ hỏi ý kiến team.", context: "Before making a decision", tip: "'Run it by' = quickly share for feedback or approval" },
  { id: 16, en: "What's our next step?", vn: "Bước tiếp theo của chúng ta là gì?", context: "Closing a meeting", tip: "Great for ensuring accountability after a discussion" },
  { id: 17, en: "On my end, everything is on track.", vn: "Phía tôi, mọi thứ đang đúng tiến độ.", context: "Status update", tip: "'On my end' = from my side / in my part of the work" },
  { id: 18, en: "I'll loop you in.", vn: "Tôi sẽ add bạn vào email / cập nhật cho bạn.", context: "Email / including someone", tip: "Common when CC-ing someone or sharing information" },
  { id: 19, en: "Bear with me for a moment.", vn: "Chờ tôi một chút / kiên nhẫn với tôi nhé.", context: "Buying time in a meeting/call", tip: "Polite way to ask for patience while you gather thoughts" },
  { id: 20, en: "Let's move the needle on this.", vn: "Hãy tạo tiến triển thực sự cho việc này.", context: "Strategy / progress", tip: "'Move the needle' = make meaningful progress, not just talk" },
  { id: 21, en: "That's outside the scope of this project.", vn: "Điều đó nằm ngoài phạm vi dự án này.", context: "Project management — scope creep", tip: "Important for managing expectations and preventing scope creep" },
  { id: 22, en: "I'll pencil that in.", vn: "Tôi sẽ ghi lịch tạm (chưa xác nhận chính thức).", context: "Scheduling", tip: "'Pencil in' = schedule tentatively (can change) vs 'pen in' = firm" },
  { id: 23, en: "We're in the weeds on this.", vn: "Chúng ta đang bị sa vào chi tiết quá.", context: "Meeting — too much detail", tip: "'In the weeds' = too deep in details, losing the big picture" },
  { id: 24, en: "This is on my radar.", vn: "Tôi đang chú ý đến việc này.", context: "Acknowledging something", tip: "'On my radar' = I'm aware of it and tracking it" },
  { id: 25, en: "Can we table this for now?", vn: "Chúng ta có thể hoãn việc này lại không? (UK: postpone)", context: "Meeting — deferring discussion", tip: "⚠️ In UK/Asian English: 'table' = postpone. In US: 'table' = bring up for discussion!" },
  { id: 26, en: "What's the bottom line?", vn: "Kết luận cuối cùng là gì? / Điểm mấu chốt?", context: "Getting to the point", tip: "Also means profit/loss in finance. In meetings = the essential point" },
  { id: 27, en: "I need a quick turnaround on this.", vn: "Tôi cần việc này hoàn thành nhanh.", context: "Urgency / deadlines", tip: "'Turnaround' = time from starting to completing a task" },
  { id: 28, en: "Let's align on expectations.", vn: "Hãy thống nhất về kỳ vọng.", context: "Project kickoff", tip: "Critical phrase for avoiding misunderstandings at the start" },
  { id: 29, en: "This falls under your purview.", vn: "Việc này thuộc phạm vi trách nhiệm của bạn.", context: "Responsibility / ownership", tip: "'Purview' = scope of authority or responsibility" },
  { id: 30, en: "I'll take ownership of that.", vn: "Tôi sẽ chịu trách nhiệm về việc đó.", context: "Accountability", tip: "Strong phrase showing initiative — much better than 'I'll try'" }
];

// Daily tip rotation
const DAILY_TIPS = [
  { icon: "🧠", title: "Consistency over intensity", body: "15 phút mỗi ngày hiệu quả hơn 2 tiếng mỗi tuần. Não bộ cần lặp lại đều đặn để hình thành long-term memory." },
  { icon: "🎯", title: "Context is everything", body: "Học từ vựng trong câu thực tế, không học riêng lẻ. Não nhớ ý nghĩa tốt hơn khi có context xung quanh." },
  { icon: "💬", title: "Output > Input", body: "Đọc và nghe là passive. Viết email thực, dùng phrases trong họp — đó là active practice tạo ra sự tiến bộ thật sự." },
  { icon: "🔄", title: "Spaced repetition", body: "Ôn lại từ vựng sau 1 ngày, 3 ngày, 1 tuần, 1 tháng. Đây là cách não chuyển từ short-term sang long-term memory." },
  { icon: "😌", title: "Mistakes are data", body: "Mỗi lần sai là thông tin quý. Người bản ngữ không judge bạn vì grammar — họ appreciate nỗ lực giao tiếp của bạn." },
  { icon: "📱", title: "Use it or lose it", body: "Thay đổi điện thoại sang tiếng Anh. Đọc 1 email/bài tiếng Anh mỗi sáng. Nhỏ nhưng consistent tạo ra sự khác biệt lớn." },
  { icon: "⚡", title: "Active recall", body: "Thay vì đọc lại notes, hãy tự test: nhìn từ tiếng Việt, recall tiếng Anh. Khó hơn nhưng hiệu quả gấp đôi." }
];
