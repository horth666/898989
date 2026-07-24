(function () {
  "use strict";

  window.PERSONA_RESULTS = {
    night: {
      name: "夜晚观察者",
      en: "THE NIGHT OBSERVER",
      symbol: "N",
      keywords: ["敏感", "细腻", "深度"],
      summary: "你不是不合群，\n只是更珍惜值得打开的关系。",
      moments: "你很少把完整情绪直接放在人群中央。歌、夜色、看似无意的一句话，都是你留给懂你的人的暗号。你的朋友圈有留白，也有只有少数人能读懂的深度。",
      impression: "初见时安静而有距离，熟悉后却会发现你拥有柔软、丰沛的内心。你不轻易介入别人的世界，但一旦认真靠近，就会记得那些没被说出口的感受。",
      strength: "你对气氛和情绪有近乎本能的感知。那些别人匆匆略过的微小变化，会被你看见、理解，并转化成恰到好处的体谅。",
      growth: "不必等到表达足够完美，才允许别人靠近。偶尔把暗号说得直白一点，真正关心你的人会很愿意接住。",
      share: "原来我的安静，也是一种表达。",
      baseMetrics: { expression: 54, observation: 94, sensitivity: 92 },
      colors: { accent: "#aa9aae", ink: "#262329", secondary: "#c5ad82" }
    },
    collector: {
      name: "生活收藏家",
      en: "THE LIFE COLLECTOR",
      symbol: "C",
      keywords: ["记录", "温柔", "治愈"],
      summary: "你把普通日子认真收好，\n也让时间有了可以回看的形状。",
      moments: "你的分享不一定宏大，却总有具体的温度：一顿饭、一束光、一段路。你用记录对抗遗忘，也悄悄提醒身边的人，值得珍惜的生活从来不只发生在远方。",
      impression: "你身上有一种让人放松的生活感。朋友会觉得你真诚、柔软，也很会从重复的日常里发现新鲜。和你相处，平凡时刻常常会变得值得纪念。",
      strength: "你擅长保存幸福的证据，也擅长把温柔落在具体行动里。你对生活细节的珍惜，会成为自己和身边人的稳定能量。",
      growth: "记录生活时，也别忘了先完整地身处其中。不必让每个瞬间都成为素材，有些快乐只需要被你亲自拥有。",
      share: "我收藏的不是日常，是生活回应我的方式。",
      baseMetrics: { expression: 76, observation: 72, sensitivity: 78 },
      colors: { accent: "#bd9f85", ink: "#2d2723", secondary: "#8f9b8b" }
    },
    quiet: {
      name: "安静发光者",
      en: "THE QUIET LIGHT",
      symbol: "Q",
      keywords: ["独立", "稳定", "克制"],
      summary: "你不急着被所有人看见，\n却一直清楚自己要去哪里。",
      moments: "你不依赖频繁分享确认存在感。出现时有自己的节奏，离开时也安然自洽。你的朋友圈不喧闹，却像一组准确的坐标，记录着真正重要的选择。",
      impression: "你给人的第一感觉常常是稳定、清醒、有分寸。你不轻易承诺，也不制造过度热络，但熟悉你的人知道，你的可靠从来不需要热闹来证明。",
      strength: "你有稳定的内在秩序，能够在外界嘈杂时仍保留自己的判断。你不被即时反馈轻易推着走，这是一种少见的自由。",
      growth: "独立并不意味着所有事都要自己消化。允许自己偶尔需要别人，不会削弱你的力量，反而会让关系更真实。",
      share: "我不追逐光，我自有自己的亮度。",
      baseMetrics: { expression: 39, observation: 77, sensitivity: 61 },
      colors: { accent: "#8e9791", ink: "#242825", secondary: "#b8a57b" }
    },
    atmosphere: {
      name: "氛围创造者",
      en: "THE MOOD MAKER",
      symbol: "M",
      keywords: ["表达", "感染力", "热情"],
      summary: "你走进人群时，\n也把空气调成了更明亮的频道。",
      moments: "你的朋友圈有鲜活的在场感。你愿意分享快乐，也善于把普通话题变得有趣。对你而言，表达不是表演，而是邀请大家一起进入当下。",
      impression: "很多人记住你，是因为和你相处时的感受：轻松、热烈、不怕冷场。你能敏锐地照顾氛围，让原本陌生的人也愿意打开自己。",
      strength: "你拥有让情绪流动起来的能力。你的热情不是浅薄的喧闹，而是一种社会性的创造力，能够连接原本没有交集的人。",
      growth: "不需要一直负责让所有人开心。停下来、安静下来，甚至暂时没有能量，也不会减少别人对你的喜欢。",
      share: "我分享快乐，也在创造我们共同的记忆。",
      baseMetrics: { expression: 94, observation: 61, sensitivity: 68 },
      colors: { accent: "#b4876c", ink: "#2e2521", secondary: "#9a91a6" }
    },
    artist: {
      name: "隐藏艺术家",
      en: "THE HIDDEN ARTIST",
      symbol: "A",
      keywords: ["审美", "想象", "独特"],
      summary: "你没有刻意与众不同，\n只是忠于自己看世界的方式。",
      moments: "你的朋友圈像一本不定期更新的独立刊物。画面、文字、音乐都有自己的语法。你分享的不只是发生了什么，更是在递出一种观看世界的角度。",
      impression: "你有鲜明却不张扬的个人质地。别人会被你的审美吸引，也会好奇你那些意料之外的联想。你总能让熟悉的事物显出另一层意思。",
      strength: "你擅长把感受变成形式，把混沌变成表达。独特的审美判断与想象力，让你拥有创造新叙事的能力。",
      growth: "不要让高标准变成迟迟不开始的理由。先让作品和想法出现，再慢慢接近理想，比等待完美更有生命力。",
      share: "世界给我素材，我还它一种新的观看方式。",
      baseMetrics: { expression: 69, observation: 86, sensitivity: 82 },
      colors: { accent: "#9e8ea7", ink: "#29242d", secondary: "#b8a070" }
    },
    guardian: {
      name: "关系守护者",
      en: "THE BOND KEEPER",
      symbol: "G",
      keywords: ["可靠", "真诚", "陪伴"],
      summary: "你相信真正的关系，\n藏在一次次没有缺席的时刻里。",
      moments: "你的分享里常常有“我们”。你记得共同经历，也在意互动背后的心意。朋友圈对你而言不只是展示自己，更是一条维系关系温度的线。",
      impression: "你是那个很容易被想起的人，尤其在人需要安定和理解的时候。你的认真、耐心与不敷衍，让朋友知道自己被放在心上。",
      strength: "你有让关系长久的能力。你记得细节、兑现承诺，也愿意在热闹散去后继续陪伴。这种稳定的真诚十分稀有。",
      growth: "照顾关系时，也把自己的感受放进等式里。好的关系不需要靠单方面用力维持，你同样值得被主动关心。",
      share: "我珍惜的关系，都有被认真放在心上。",
      baseMetrics: { expression: 68, observation: 73, sensitivity: 91 },
      colors: { accent: "#a78d80", ink: "#2c2523", secondary: "#86978f" }
    },
    explorer: {
      name: "自由探索者",
      en: "THE FREE EXPLORER",
      symbol: "E",
      keywords: ["独立", "成长", "好奇"],
      summary: "你不急着成为某一种人，\n更愿意一直走在新的路上。",
      moments: "你的朋友圈带着移动感：新的地点、新的体验、新的阶段。你不太沉迷于维护固定印象，因为真实的你本来就在持续变化。",
      impression: "你给人开放、轻盈、不容易被框住的感觉。和你在一起，总会多一点临时起意的可能，也会被你对世界的好奇心感染。",
      strength: "你拥有很强的适应与更新能力。陌生不会轻易吓退你，变化也常常被你转化为成长的入口。",
      growth: "向前走的时候，也给重要的人一个能够跟上你的信号。自由与稳定并不冲突，好的关系会让远方更辽阔。",
      share: "我不定义终点，只认真回应每一次出发。",
      baseMetrics: { expression: 82, observation: 56, sensitivity: 47 },
      colors: { accent: "#7f9691", ink: "#232a29", secondary: "#bb9c6c" }
    },
    observer: {
      name: "社交观察家",
      en: "THE SOCIAL ANALYST",
      symbol: "O",
      keywords: ["理性", "洞察", "思考"],
      summary: "你站在人群之中，\n也始终保留一双清醒的眼睛。",
      moments: "你不一定频繁参与，却很少错过真正重要的信息。你的朋友圈克制、准确，更多是思考后的选择，而不是即时情绪的堆积。",
      impression: "别人会觉得你有判断力，也有一点难被糊弄的清醒。你善于看见话语背后的逻辑，在关键时刻给出直接而有效的回应。",
      strength: "你擅长识别关系里的模式与边界。冷静让你能从复杂情绪中提取真正的问题，洞察则帮助你避免无效消耗。",
      growth: "不是所有关系都需要先被分析清楚，才值得进入。给直觉和偶然多一点空间，有些答案只会在靠近之后出现。",
      share: "我不是置身事外，只是在看见更多以后再靠近。",
      baseMetrics: { expression: 43, observation: 97, sensitivity: 72 },
      colors: { accent: "#87929d", ink: "#22272c", secondary: "#b19b73" }
    }
  };
})();
