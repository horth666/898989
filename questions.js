(function () {
  "use strict";

  window.QUIZ_QUESTIONS = [
    {
      question: "你发出一条朋友圈后，通常会？",
      options: [
        { text: "隔一会儿回来看看谁有回应", types: { atmosphere: 3, guardian: 1 }, traits: { expression: 84, observation: 66, sensitivity: 72 } },
        { text: "发完就离开，想起时再看", types: { explorer: 3, quiet: 2 }, traits: { expression: 58, observation: 48, sensitivity: 45 } },
        { text: "反复确认措辞和画面是否合适", types: { artist: 3, night: 2 }, traits: { expression: 62, observation: 88, sensitivity: 86 } },
        { text: "很少主动发，更习惯安静浏览", types: { observer: 3, night: 2 }, traits: { expression: 26, observation: 94, sensitivity: 71 } }
      ]
    },
    {
      question: "什么最容易触发你的分享欲？",
      options: [
        { text: "一个漂亮到舍不得独享的瞬间", types: { artist: 3, collector: 2 }, traits: { expression: 76, observation: 73, sensitivity: 79 } },
        { text: "和喜欢的人一起发生的小事", types: { guardian: 3, collector: 2 }, traits: { expression: 73, observation: 55, sensitivity: 83 } },
        { text: "突然想通了一件事", types: { night: 3, observer: 2 }, traits: { expression: 57, observation: 91, sensitivity: 82 } },
        { text: "新鲜、好玩、值得立刻出发的体验", types: { explorer: 3, atmosphere: 2 }, traits: { expression: 91, observation: 52, sensitivity: 48 } }
      ]
    },
    {
      question: "情绪低落时，你更接近哪种状态？",
      options: [
        { text: "用一首歌或一句话留个暗号", types: { night: 3, artist: 2 }, traits: { expression: 60, observation: 82, sensitivity: 96 } },
        { text: "只告诉那个最信任的人", types: { guardian: 3, quiet: 2 }, traits: { expression: 44, observation: 61, sensitivity: 88 } },
        { text: "照常生活，不太让人看出来", types: { quiet: 3, observer: 2 }, traits: { expression: 24, observation: 79, sensitivity: 64 } },
        { text: "找人聊天或出门，让情绪流动起来", types: { atmosphere: 3, explorer: 2 }, traits: { expression: 92, observation: 42, sensitivity: 70 } }
      ]
    },
    {
      question: "刚认识的人想看你的朋友圈，你会？",
      options: [
        { text: "没关系，朋友圈本来就是认识我的入口", types: { atmosphere: 3, collector: 1 }, traits: { expression: 91, observation: 43, sensitivity: 48 } },
        { text: "先保留一点，熟悉以后再慢慢打开", types: { guardian: 3, night: 2 }, traits: { expression: 43, observation: 76, sensitivity: 84 } },
        { text: "会在意对方如何理解那些内容", types: { artist: 2, observer: 3 }, traits: { expression: 55, observation: 92, sensitivity: 82 } },
        { text: "不太在意，线上印象不能定义我", types: { explorer: 3, quiet: 2 }, traits: { expression: 57, observation: 45, sensitivity: 39 } }
      ]
    },
    {
      question: "一条很用心的分享几乎没人回应，你会？",
      options: [
        { text: "有一点失落，但很快就过去", types: { collector: 3, guardian: 1 }, traits: { expression: 72, observation: 62, sensitivity: 77 } },
        { text: "开始猜大家是不是没看懂", types: { night: 3, observer: 2 }, traits: { expression: 52, observation: 92, sensitivity: 94 } },
        { text: "觉得完成表达本身就已经足够", types: { quiet: 3, artist: 2 }, traits: { expression: 66, observation: 53, sensitivity: 49 } },
        { text: "下次换个更有趣的方式分享", types: { atmosphere: 3, explorer: 2 }, traits: { expression: 93, observation: 64, sensitivity: 45 } }
      ]
    },
    {
      question: "朋友深夜发来一句“在吗”，你的第一反应是？",
      options: [
        { text: "立刻回复，怕对方正在经历什么", types: { guardian: 3, night: 1 }, traits: { expression: 72, observation: 66, sensitivity: 94 } },
        { text: "先问怎么了，再判断要聊多久", types: { observer: 3, quiet: 1 }, traits: { expression: 56, observation: 88, sensitivity: 67 } },
        { text: "如果还醒着，很愿意陪对方聊", types: { collector: 2, guardian: 3 }, traits: { expression: 77, observation: 54, sensitivity: 88 } },
        { text: "第二天再认真回复，不勉强当下状态", types: { explorer: 2, quiet: 3 }, traits: { expression: 42, observation: 56, sensitivity: 51 } }
      ]
    },
    {
      question: "一个完全属于自己的周末，你更想？",
      options: [
        { text: "整理房间、做饭，把生活过得具体", types: { collector: 3, guardian: 1 }, traits: { expression: 49, observation: 63, sensitivity: 69 } },
        { text: "不设计划，临时决定去哪里", types: { explorer: 3, atmosphere: 1 }, traits: { expression: 78, observation: 48, sensitivity: 38 } },
        { text: "看电影、听歌，沉进自己的世界", types: { artist: 3, night: 2 }, traits: { expression: 45, observation: 78, sensitivity: 91 } },
        { text: "独处充电，顺便想清楚最近的事", types: { quiet: 3, observer: 2 }, traits: { expression: 28, observation: 91, sensitivity: 65 } }
      ]
    },
    {
      question: "挑选一张照片发布时，你最看重？",
      options: [
        { text: "画面是否有我喜欢的质感", types: { artist: 3, collector: 2 }, traits: { expression: 67, observation: 88, sensitivity: 78 } },
        { text: "它是否忠实记录了当时的快乐", types: { collector: 3, atmosphere: 1 }, traits: { expression: 81, observation: 55, sensitivity: 68 } },
        { text: "照片背后那段只有我懂的故事", types: { night: 3, guardian: 1 }, traits: { expression: 48, observation: 83, sensitivity: 93 } },
        { text: "不用太精致，自然就好", types: { explorer: 3, quiet: 2 }, traits: { expression: 64, observation: 43, sensitivity: 40 } }
      ]
    },
    {
      question: "哪一种夸奖更容易真正打动你？",
      options: [
        { text: "“你总能让身边的人开心起来”", types: { atmosphere: 3, guardian: 1 }, traits: { expression: 93, observation: 51, sensitivity: 66 } },
        { text: "“你的审美和想法很特别”", types: { artist: 3, explorer: 1 }, traits: { expression: 69, observation: 77, sensitivity: 65 } },
        { text: "“有你在，我会觉得很安心”", types: { guardian: 3, collector: 2 }, traits: { expression: 58, observation: 67, sensitivity: 88 } },
        { text: "“你看事情总是很准”", types: { observer: 3, night: 2 }, traits: { expression: 43, observation: 96, sensitivity: 71 } }
      ]
    },
    {
      question: "在一个热闹的群聊里，你通常是？",
      options: [
        { text: "自然接住话题，让气氛继续", types: { atmosphere: 3, guardian: 1 }, traits: { expression: 96, observation: 57, sensitivity: 62 } },
        { text: "偶尔冒泡，只回应感兴趣的部分", types: { explorer: 2, artist: 2 }, traits: { expression: 62, observation: 64, sensitivity: 49 } },
        { text: "大多围观，但记得很多细节", types: { observer: 3, night: 2 }, traits: { expression: 27, observation: 97, sensitivity: 74 } },
        { text: "更喜欢结束后和某个人单独聊", types: { guardian: 3, quiet: 2 }, traits: { expression: 51, observation: 71, sensitivity: 85 } }
      ]
    },
    {
      question: "面对一段不远不近的关系，你会？",
      options: [
        { text: "主动找机会，让关系再向前一点", types: { atmosphere: 2, guardian: 3 }, traits: { expression: 86, observation: 59, sensitivity: 76 } },
        { text: "维持舒服的距离，不急着定义", types: { quiet: 3, explorer: 2 }, traits: { expression: 41, observation: 57, sensitivity: 45 } },
        { text: "观察对方的回应，再决定靠近多少", types: { observer: 3, night: 2 }, traits: { expression: 38, observation: 96, sensitivity: 83 } },
        { text: "相信真正合拍的人会自然留下", types: { collector: 2, artist: 2 }, traits: { expression: 54, observation: 66, sensitivity: 69 } }
      ]
    },
    {
      question: "偶然翻到几年前的朋友圈，你更可能？",
      options: [
        { text: "觉得可爱，那些都是生活的标本", types: { collector: 3, guardian: 1 }, traits: { expression: 71, observation: 61, sensitivity: 74 } },
        { text: "想删掉几条不再代表自己的内容", types: { artist: 2, quiet: 3 }, traits: { expression: 46, observation: 68, sensitivity: 58 } },
        { text: "重新读懂当时没说出口的心情", types: { night: 3, observer: 1 }, traits: { expression: 44, observation: 86, sensitivity: 96 } },
        { text: "看完一笑，更在意接下来会去哪里", types: { explorer: 3, atmosphere: 1 }, traits: { expression: 70, observation: 47, sensitivity: 38 } }
      ]
    },
    {
      question: "朋友和你意见不同时，你更常？",
      options: [
        { text: "先理解对方为什么这样想", types: { observer: 3, guardian: 2 }, traits: { expression: 53, observation: 93, sensitivity: 80 } },
        { text: "直接说出立场，但不把分歧变成输赢", types: { explorer: 3, quiet: 1 }, traits: { expression: 85, observation: 57, sensitivity: 46 } },
        { text: "用轻松的方式化开紧张", types: { atmosphere: 3, collector: 1 }, traits: { expression: 94, observation: 61, sensitivity: 64 } },
        { text: "暂时沉默，等情绪过去再沟通", types: { night: 2, quiet: 3 }, traits: { expression: 31, observation: 77, sensitivity: 89 } }
      ]
    },
    {
      question: "你心里最理想的朋友关系是？",
      options: [
        { text: "随时可以分享，也随时接得住彼此", types: { guardian: 3, atmosphere: 2 }, traits: { expression: 87, observation: 61, sensitivity: 87 } },
        { text: "不用常联系，但重要时刻一定在", types: { quiet: 3, guardian: 2 }, traits: { expression: 43, observation: 67, sensitivity: 70 } },
        { text: "能一起去看更大的世界", types: { explorer: 3, collector: 1 }, traits: { expression: 82, observation: 52, sensitivity: 45 } },
        { text: "能聊别人很难理解的那一部分", types: { night: 3, artist: 2 }, traits: { expression: 55, observation: 87, sensitivity: 95 } }
      ]
    },
    {
      question: "如果朋友圈是一面橱窗，你希望里面陈列什么？",
      options: [
        { text: "认真生活过的细碎证据", types: { collector: 3, guardian: 1 }, traits: { expression: 73, observation: 68, sensitivity: 74 } },
        { text: "只属于我的审美与想象", types: { artist: 3, night: 1 }, traits: { expression: 68, observation: 83, sensitivity: 79 } },
        { text: "不断变化、不断出发的人生", types: { explorer: 3, atmosphere: 2 }, traits: { expression: 91, observation: 48, sensitivity: 42 } },
        { text: "少而准确，真正代表我的部分", types: { quiet: 3, observer: 2 }, traits: { expression: 37, observation: 91, sensitivity: 62 } }
      ]
    }
  ];
})();
