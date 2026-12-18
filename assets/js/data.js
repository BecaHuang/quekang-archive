/* ============================================================
   阙翊不可被告资料 · 内容数据文件
   ------------------------------------------------------------
   以后加内容只改这个文件，不要动其他文件。

   栏目说明：
   - 人设（首页）：角色人设 + 真人可考据资料，两块都在首页
   - 时间线 / 物料
   - 同人文设定：AU / paro / 世界观等创作设定
   - 同人文构思框架：人物设定 / 剧情构思 / 世界观 / 整体框架 / 细节
   - 灵感：随手记下的点子、场景、台词

   用法：
   1. 把 [待补充：xxx] 替换成你的真实内容
   2. 方括号里的文字会自动变成黄色高亮，方便你检查哪些还没填
   3. 时间线的 view 只能填 que / kang / both 三选一
   4. 每加完一条，在末尾逗号后换行，别漏逗号
   ============================================================ */

window.SITE_DATA = {
  /* ---------- 站点基础信息 ---------- */
  site: {
    title: "阙翊不可被告资料",
    tagline: "阙佳慧 × 康楚翊 同人文创作资料库",
    heroImage: "",            // 顶部大图路径，例如 "assets/img/hero.jpg"；留空显示占位条
    heroCaption: "顶部图片说明",
    footerNote: "圈地自萌，请勿搬运"
  },

  /* ---------- 人设（首页） ----------
     name: 角色名
     alias: 常用称呼 / 昵称
     role: 人设定位，如 原作向 / AU
     desc: 人设描述
     traits: 性格关键词数组
     details: 人设细节数组
  */
  personas: [
    {
      name: "阙佳慧",
      alias: "灰灰",
      role: "姐姐，右位",
      desc: "回避型，天秤座，风象",
      traits: ["毒舌但是关心人", "像小孩一样"],
      details: [
        "比较利己自私",
        "爱拉黑不愿和人多说"
      ]
    },
    {
      name: "康楚翊",
      alias: "初一",
      role: "妹妹，左位",
      desc: "焦虑型，射手座，火象",
      traits: ["想很多", "骑士病", "开朗"],
      details: [
        "喜欢打圆场",
        "宁愿自己受委屈",
        "爱自己串自己"
      ]
    }
  ],

  /* ---------- 同人文设定 ----------
     title: 设定名称
     type: AU / paro / 原作向 等
     desc: 设定说明
     points: 核心要素数组
     tags: 标签数组，用于筛选
     link: 相关链接，可为空 ""
  */
  storySettings: [
    {
      title: "[待补充：设定名称]",
      type: "[待补充：原作向 / AU / paro]",
      desc: "[待补充：设定说明]",
      points: [
        "[待补充：核心要素 1]",
        "[待补充：核心要素 2]"
      ],
      tags: ["待补标签"],
      link: ""
    },
    {
      title: "[待补充：设定名称]",
      type: "[待补充：原作向 / AU / paro]",
      desc: "[待补充：设定说明]",
      points: [
        "[待补充：核心要素 1]"
      ],
      tags: ["待补标签"],
      link: ""
    }
  ],

  /* ---------- 同人文构思框架 ----------
     title: 板块名称（人物设定 / 剧情构思 / 世界观 / 整体框架 / 细节）
     desc: 板块说明
     points: 要点数组，每条一个要点
  */
  storyFramework: [
    {
      title: "人物设定",
      desc: "[待补充：这个板块的整体说明]",
      points: [
        "[待补充：要点 1]",
        "[待补充：要点 2]"
      ]
    },
    {
      title: "剧情构思",
      desc: "[待补充：这个板块的整体说明]",
      points: [
        "[待补充：要点 1]",
        "[待补充：要点 2]"
      ]
    },
    {
      title: "世界观",
      desc: "[待补充：这个板块的整体说明]",
      points: [
        "[待补充：要点 1]",
        "[待补充：要点 2]"
      ]
    },
    {
      title: "整体框架",
      desc: "[待补充：这个板块的整体说明]",
      points: [
        "[待补充：要点 1]",
        "[待补充：要点 2]"
      ]
    },
    {
      title: "细节",
      desc: "[待补充：这个板块的整体说明]",
      points: [
        "[待补充：要点 1]",
        "[待补充：要点 2]"
      ]
    }
  ],

  /* ---------- 时间线 ----------
     date: 日期字符串，建议 YYYY.MM.DD 格式（搜索按这个格式匹配）
     title: 事件标题
     desc: 事件描述，支持 \n 换行
     view: que / kang / both（对应阙视角 / 康视角 / 双人视角）
     tags: 标签数组，可为空 []
     link: 相关链接，可为空 ""
     image: 单张配图路径（相对站点根目录），可省略
     imageCaption: 单张配图说明，可省略
     images: 多张配图数组 [{src, caption}]，可省略；与 image 二选一
  */
  timeline: [
    {
      date: "2025.04.09",
      title: "康楚翊在阙佳慧口袋房间发言（61条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言61条（00:55:11–19:11:10），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:55:11 康楚翊：拜拜\n12:39:06 康楚翊：泥嚎！\n12:39:12 康楚翊：【表情图】https://source.48.cn/2024/0429/000x1adrnzattqf38iy649gv4zw.png\n12:45:34 康楚翊：你们嚎😎\n12:46:02 康楚翊：你们在干什么\n12:46:06 康楚翊：不回\n12:46:11 康楚翊：玩玩\n12:46:20 康楚翊：👀\n12:46:48 康楚翊：来！来财！\n12:46:57 康楚翊：xie教吗\n12:47:00 康楚翊：哦\n12:47:02 康楚翊：不拿\n12:47:52 康楚翊：我还没起呢！🙁\n12:47:55 康楚翊：哼\n12:48:01 康楚翊：回复是莱不是菜🍍「我也串来了回不去鸟」：不许\n12:48:06 康楚翊：❌\n12:48:20 康楚翊：回复SNH48-阙佳慧「可以一直在这里 我们都素好人捏」：你起开\n12:48:32 康楚翊：我是康楚翊 我不允许你们不回去\n12:48:41 康楚翊：回复不会爆炸的鸡米花女王「我也允许不回去」：宝宝！啊啊啊啊啊\n12:48:50 康楚翊：不干了\n12:49:06 康楚翊：我就喜欢在阙佳慧这里\n12:49:07 康楚翊：嘻嘻嘻\n12:49:13 康楚翊：我也喜欢小灰灰\n12:49:20 康楚翊：我要和小灰灰玩\n12:49:32 康楚翊：回复SNH48-阙佳慧「这么喜欢下去帮我拿外卖。」：我还没起床\n12:49:50 康楚翊：回复烤糊的面包片🍞「送给 阙佳慧 1个荧光棒-HII」：谢谢面包片的荧光棒\n12:49:53 康楚翊：啊哈哈哈哈哈哈！\n12:50:02 康楚翊：替qjh谢\n12:50:09 康楚翊：拜拜\n12:50:11 康楚翊：什么意思\n12:50:13 康楚翊：鸡米花\n12:50:18 康楚翊：什么意思 菜菜\n12:50:20 康楚翊：回家！\n12:50:29 康楚翊：我和你们生气 哼哼\n12:50:46 康楚翊：芋头！\n12:50:57 康楚翊：回复是莱不是菜🍍「菜菜是什么。。。」：莱莱啊哈哈哈哈哈！\n12:51:01 康楚翊：宝宝！\n12:51:03 康楚翊：回家！\n12:51:12 康楚翊：不干了！\n12:51:28 康楚翊：啊哈哈哈哈哈哈哈\n12:51:35 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M184NTc1YWM5YS1hYzM2LTQxODctYWMwZC1jNzUwMDYzZWU0Njc=\n12:51:42 康楚翊：【语音 6秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M19kZTc4MDI4NS05MDJiLTRiZTEtYjU1Mi03NjI2ZTVhMjUzZGU=\n12:51:47 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M19jYzllZTIzYy1jODViLTQxYTgtYjNkYi02YTRiM2Y5Y2YyN2U=\n12:52:06 康楚翊：回复任性的胡萝卜「加推加推」：？你？\n12:52:07 阙佳慧：回复SNH48-康楚翊「莱莱啊哈哈哈哈哈！」：如果我非要叫菜菜呢。不管了。\n12:52:19 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M180ZjY4ODUyYS0zM2I2LTRmYWYtOTJjZS03NjIwYTUwOGEzMTU=\n12:52:22 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M18xOGFjZTAzNC04NjA5LTQ5MDAtYTNjOC1kMTA0ZmJkNmMyMmQ=\n12:52:26 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3MzgxMDM1M19hMjJjMjM5OC0yYjQyLTQ3ZDMtYTA0Yy0yZWI5NzEwNmY3MDQ=\n12:55:23 康楚翊：【语音 2秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwOF9lYTQ0YWNmNS1mNGQ5LTQwYWQtODQ5NS0xMTNkYzNkOWRhYTc=\n12:55:27 康楚翊：【语音 2秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwOF9mMmFjMzE2Yi04YTNhLTQ2MzktODM1OS0zNzc4NGI4OTVmMGQ=\n12:55:41 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwOF8xYzhjZTJjMS00ZmI4LTQ1MjQtOWFjNi03MGE4ZGJmNzQ2YmY=\n12:55:47 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwOF8xOTVmZWMzNi0xMGJjLTRmMGItODhiMi05ZDhiMTE4YjNjZDQ=\n12:56:01 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwOF9lYjA5OGNiOS1jN2M5LTQyZTMtODc5Ni00M2M1ZjUwZThiNDM=\n12:56:14 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDQwMDYwN19kOTM4YWZkYy1hOTZlLTRjMWYtOGJjMy1hYjY2NjIyZmRmYjk=\n12:56:46 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDU3MzY5MF9mNGMyNDZmNy0xMGNjLTQwYzMtODYzYS00NmMzMTRiZTlkODc=\n12:56:51 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDU3MzY5MF9jNTc4MDkxMS1lNDFhLTRhNjItODI2Ni0yZWFjZjY1MThiZTU=\n12:56:59 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDU3MzY5MF9jNTIxMjUyOC1mZDliLTRmYTItYTM2Ny00ODUwYWVhZGQ5ZTc=\n12:57:09 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDE3NDU3MzY5MF80MDM4NDk1ZS1hZTVmLTQxZjAtOTc0OC0zODgzN2ZjZTA0NWM=\n13:10:42 康楚翊：听说我宝宝在你这里\n13:10:45 康楚翊：回复是莱不是菜🍍「快吃吧」：？\n13:10:47 康楚翊：伤心\n19:11:10 康楚翊：你好。",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.10",
      title: "康楚翊在阙佳慧口袋房间发言（17条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言17条（04:20:09–05:53:10），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n04:20:09 康楚翊：回复SNH48-阙佳慧「鱼肚」：鱼缸不我宝宝吗？\n04:20:19 康楚翊：抢人啊\n04:20:30 康楚翊：回复美味鱼肚「对不起🧎」：？\n04:20:43 康楚翊：回复SNH48-阙佳慧「等着吧迟早给她发出来」：不许😀\n04:21:28 康楚翊：yes\n04:21:33 康楚翊：我在回翻牌\n04:21:37 康楚翊：来看看\n04:21:39 康楚翊：再见\n04:21:46 康楚翊：被我逮到的宝宝们\n04:22:10 康楚翊：耗自尾汁\n04:22:12 康楚翊：好好反思\n04:22:14 康楚翊：好的\n04:22:16 康楚翊：晚安\n05:52:50 康楚翊：呵呵\n05:53:03 康楚翊：早\n05:53:09 康楚翊：你也回到这么晚\n05:53:10 康楚翊：嘻嘻",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.11",
      title: "康楚翊在阙佳慧口袋房间发言（1条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言1条（16:22:59–16:22:59），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n16:22:59 康楚翊：qjh你好👋",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.12",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（18:33:09–19:45:39），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:33:09 康楚翊：柯南叫为什么\n19:45:39 康楚翊：大姐",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.14",
      title: "康楚翊在阙佳慧口袋房间发言（76条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言76条（00:56:38–22:22:52），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:56:38 康楚翊：？\n00:56:42 康楚翊：前来吃瓜\n00:56:46 康楚翊：放个👂\n00:57:49 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU0MTEzMjczNF81ZGE4ZGNiYi03OTY0LTQyYzUtODU3Mi1lMWQ1NGY4YjgzNGM=\n00:58:31 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N19iNDVlY2QxZi1hZWIxLTRkOWYtOTFiOS1iMmE2YzZkYjhjYTM=\n00:59:09 康楚翊：6\n00:59:22 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N18yODYxNWExYS0zZjI3LTQ1MGItOWMwZS1mMmI4ODBjZGQ1Mjc=\n00:59:55 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N18xZWM3N2YzOC1kMTZhLTQ1ZTAtODZlOS04NTA0NWM4NmIyNzk=\n01:00:59 康楚翊：？\n01:01:09 康楚翊：大哥大姐们\n01:01:23 康楚翊：现在是你们家老阙在我房间骚扰我\n01:01:45 康楚翊：👎\n01:02:07 康楚翊：别惹毛我\n01:02:12 康楚翊：一会儿撕票了\n01:02:14 康楚翊：啊哈哈哈哈哈哈哈哈哈哈\n01:02:19 康楚翊：【表情图】https://source.48.cn/2024/1028/000xy68y4369znn1k7b13e23kjk.png\n01:02:43 康楚翊：【图片】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N180Mjg0MTc3Yy04NDc4LTRhOGEtOGFkOC03NTkyZTg3ZjYyNDc=\n01:02:44 康楚翊：哦\n01:02:48 康楚翊：等着吧都\n01:03:06 康楚翊：难磕\n01:03:16 康楚翊：最难磕的一对哈\n01:03:30 康楚翊：回复lend_a_pen「kcy 手好短啊」：？\n01:03:40 康楚翊：我有点那个了\n01:03:49 康楚翊：回复秋啊粥啊（只爱小灰版）「我宝宝后脑勺也好可爱」：？啥波一\n01:04:34 康楚翊：你宝宝是我粉丝放弃吧红毛\n01:04:38 康楚翊：啧啧啧\n01:04:53 康楚翊：她在录她的视频翻牌\n01:04:57 康楚翊：翻完我就撕票\n01:05:01 康楚翊：🥰\n01:05:26 康楚翊：不给\n01:05:35 康楚翊：我自己看看得了\n01:05:37 康楚翊：少破防\n01:05:44 康楚翊：【表情图】https://source.48.cn/2024/0429/000xs8r2f21913orad386f7alsu.png\n01:06:04 康楚翊：不甜\n01:06:16 康楚翊：最鹅心的一对\n01:06:21 康楚翊：【表情图】https://source.48.cn/2024/0429/000x1adrnzattqf38iy649gv4zw.png\n01:06:45 康楚翊：谁理你\n01:07:37 康楚翊：qjh装\n01:07:39 康楚翊：别太爱哈\n01:07:44 康楚翊：【表情图】https://source.48.cn/2024/0429/000x5pw1eq9pngbpovh17g8k53r.png\n01:07:53 康楚翊：又装\n01:08:10 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N18wMDU0ZWIyZS0wYWE4LTRlZTItODM5ZS01MGQ3ZTZhMTVhZjM=\n01:08:25 康楚翊：【语音 6秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N19mOWVhYzlhYS1kMmU3LTQ4ZGQtYmE3NC0xNmMzMTg0MTUyNzI=\n01:08:37 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N19lNTI3ZDVmZi1lYmUyLTQyZDUtYTdkZS01MGU1NWJmZjA1NmM=\n01:09:16 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0N19iZWU4ZjhjNC1hYTc0LTQ0MjEtYTBjNS1iNjAyMjQ2YzNjYzk=\n01:09:21 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0Nl84ZmY5NTZmMi03NDcyLTQwNWItOTUxNy1hMzg5MGUyNmI0Y2I=\n01:10:01 康楚翊：谁理你\n01:10:03 康楚翊：回你的\n01:10:08 康楚翊：我玩一会儿\n01:10:10 康楚翊：【表情图】https://source.48.cn/2024/0429/000xs8r2f21913orad386f7alsu.png\n01:11:04 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2MzQ2ODY0Nl84YWNlY2E1Yy1iODlhLTRiN2ItOTQ4OS1jNjNhZjg4NGViM2Q=\n01:11:13 康楚翊：【语音 8秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2NDI2NDM4NV9kY2I2OTNjNy1jOGFiLTRkZTItYjA5NC03NWM3NGRmMDVhM2I=\n01:11:29 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2NDI2NDM4NV9hMmMxNTFlYy02OGVhLTRiMGQtYjQ1MS03YmEzYmU2NmUwZTI=\n01:11:36 康楚翊：【语音 2秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDU2NDI2NDM4NV8zOTc0MGVlOC05NzNjLTQyYzQtYWFkOS1kMmYyYTM0MTc1Mzc=\n20:39:17 康楚翊：两个大聪明。\n20:39:52 康楚翊：我俩吃的都很少\n20:40:35 康楚翊：？\n20:40:50 康楚翊：我啥时候磕了\n20:40:53 康楚翊：能不能别造谣\n20:41:00 康楚翊：我只是说我俩吃的少罢了\n22:18:41 康楚翊：啧啧啧\n22:18:43 康楚翊：让我看看\n22:19:23 康楚翊：【调皮】\n22:19:25 康楚翊：【偷笑】\n22:19:28 康楚翊：【呲牙】\n22:19:32 康楚翊：啊哈哈哈哈哈哈！\n22:19:39 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NDYzODQ4ODAwMF8yYjM3N2E2Ny0yNDI1LTRmNTktODE0Yi1hMTZlZDk3NWEzZGQ=\n22:19:54 康楚翊：啧啧啧\n22:19:57 康楚翊：【害羞】\n22:21:20 康楚翊：？\n22:21:23 康楚翊：怎么回事\n22:21:28 康楚翊：该回家的回家！\n22:21:37 康楚翊：都回家！\n22:22:42 康楚翊：快点！\n22:22:44 康楚翊：回家！\n22:22:52 康楚翊：我走了",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.20",
      title: "康楚翊在阙佳慧口袋房间发言（62条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言62条（01:12:44–01:25:38），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:12:44 康楚翊：干啥呢你在？\n01:12:46 康楚翊：大姐\n01:12:47 康楚翊：？\n01:12:59 康楚翊：在哪呢qjh\n01:13:09 康楚翊：什么声音\n01:13:18 康楚翊：怎么感觉你在外面呢\n01:13:20 康楚翊：笑死\n01:13:25 康楚翊：神经啊\n01:13:27 康楚翊：滚\n01:13:32 康楚翊：我也是灰家军\n01:13:38 康楚翊：凭什么我不能进来\n01:13:42 康楚翊：你在房间吗\n01:13:43 康楚翊：？\n01:13:45 康楚翊：你先说\n01:13:48 康楚翊：问你\n01:13:50 康楚翊：在不在\n01:13:55 康楚翊：你在哪\n01:14:02 康楚翊：【表情图】https://source.48.cn/2024/1028/000xy155tgvev545fn9jf8xk191.png\n01:14:04 康楚翊：？\n01:14:55 康楚翊：灰指甲\n01:15:16 康楚翊：回复小火车（鸭鸭饭头版「kcy为阙佳慧的作品打出了9999分」：？\n01:15:42 康楚翊：滚\n01:16:08 康楚翊：回复D7快滚(滚滚)「送给 阙佳慧 1个荧光棒-HII」：？\n01:16:52 康楚翊：回复阿瑾「kcy这是你饭头嘛 怎么给我家宝宝送了个荧光棒啊」：滚\n01:17:33 康楚翊：回复萌萌哒口粮「kcy破防了」：你也滚\n01:17:50 康楚翊：回复秋啊粥啊（只爱小灰版）「kcy别破防了」：你仨一起\n01:18:31 康楚翊：回复小可不是塔可「康楚翊又不带我！」：你也滚\n01:18:49 康楚翊：发电\n01:19:01 康楚翊：都滚\n01:19:32 康楚翊：我wx让她滚了\n01:19:35 康楚翊：。\n01:19:48 康楚翊：回复阿瑾「你让我宝滚啊大姐 道反天罡」：爬开\n01:20:11 康楚翊：滚\n01:20:15 康楚翊：凭什么\n01:20:17 康楚翊：凭什么\n01:20:18 康楚翊：凭什么\n01:20:19 康楚翊：凭什么\n01:20:21 康楚翊：凭什么\n01:20:26 康楚翊：凭什么\n01:20:32 康楚翊：滚\n01:20:38 康楚翊：都滚\n01:20:40 康楚翊：【表情图】https://source.48.cn/2024/0429/000x56t8lum878uyxm73fcyvupq.png\n01:20:49 康楚翊：记得回去告诉我大姐\n01:20:50 康楚翊：滚\n01:20:58 康楚翊：【表情图】https://source.48.cn/2024/0429/000x0ulv6na7w8w67cidc9oq7u4.png\n01:21:09 康楚翊：回复SNH48-蒋夏羽「kcy别跟我家劳灰私联🙄」：你跟着一起滚\n01:21:29 康楚翊：全都滚\n01:22:09 康楚翊：没有啊\n01:22:12 康楚翊：啊哈哈哈哈哈哈哈\n01:22:35 康楚翊：滚\n01:22:40 康楚翊：【表情图】https://source.48.cn/2024/0429/000x306zhe4ifj6rgpl1qbabejq.png\n01:23:53 康楚翊：回复阿瑾「kcy你出去好么」：你很牛吗\n01:24:03 康楚翊：【表情图】https://source.48.cn/2021/0804/000xecxeinzeufz8syarf440cud.png\n01:24:05 康楚翊：【表情图】https://source.48.cn/2021/0804/000xecxeinzeufz8syarf440cud.png\n01:24:24 康楚翊：我没破防！！！\n01:24:38 康楚翊：不回\n01:24:47 康楚翊：因为你不告诉我\n01:24:53 康楚翊：喝喝\n01:24:56 康楚翊：没事\n01:25:03 康楚翊：开玩笑的\n01:25:37 康楚翊：谁理你\n01:25:38 康楚翊：大姐",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.21",
      title: "康楚翊在阙佳慧口袋房间发言（71条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言71条（11:05:13–18:49:49），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n11:05:13 康楚翊：啊哈哈哈哈哈哈哈哈哈\n14:57:15 康楚翊：👀\n14:57:22 康楚翊：回复SNH48-冯雪「我要吃」：我要吃\n15:14:56 康楚翊：没藏你们宝宝\n15:15:06 康楚翊：现在不和你们的宝宝在一起\n15:15:12 康楚翊：我在外面呢\n15:15:16 康楚翊：【猪头】\n15:16:44 康楚翊：回复6w「哦 无人在意kcy」：？谁问你了\n15:16:53 康楚翊：回复秋啊粥啊（只爱小灰版）「好吧好吧，kcy出门在外要注意安全」：好的小如如\n15:17:36 康楚翊：那你就哭吧\n16:46:53 康楚翊：回复爱德华「kcy，我宝宝呢？」：她应该在睡觉吧或者在练舞\n16:46:55 康楚翊：估计\n16:47:00 康楚翊：因为我现在也找不到她\n16:47:08 康楚翊：应该在睡觉\n16:47:44 康楚翊：滚吧\n16:48:23 康楚翊：回复雕龙ʕ•̫͡•ʔ「送给 阙佳慧 1个冰美式」：？\n16:48:34 康楚翊：雕龙你别回来了\n16:49:08 康楚翊：回复雕龙ʕ•̫͡•ʔ「收到」：？哦\n16:51:10 康楚翊：哦\n16:52:22 康楚翊：对呀\n16:52:27 康楚翊：我也是小煤球\n16:52:56 康楚翊：回复小叶qaq🍃「那咱俩是同担【强】」：你也滚\n16:53:33 康楚翊：回复秋啊粥啊（只爱小灰版）「官方粉丝名是小灰机！kcy你在煤球啥」：？\n16:53:40 康楚翊：还不如小煤球\n16:53:52 康楚翊：甚至不如灰指甲\n16:53:54 康楚翊：【流汗】\n16:54:14 康楚翊：回复应如是鸭10032号「那kcy你的粉丝名是啥」：这都不知道 还敢来问我？\n16:54:47 康楚翊：我意见很大的\n16:55:22 康楚翊：我不知道🤷‍♀️\n16:55:25 康楚翊：但是我开心\n16:55:26 康楚翊：嘻嘻\n16:55:29 康楚翊：【表情图】https://source.48.cn/2024/1028/000xqbj765x61266uhd6tjxk5sx.png\n16:56:00 康楚翊：现在粉丝名还能改不\n16:56:15 康楚翊：我的粉丝名以后叫翊家人\n16:56:17 康楚翊：啊哈哈哈哈哈哈哈哈\n16:56:20 康楚翊：太难听了\n16:58:36 康楚翊：【语音 6秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTE2ODE2NTk5OV9lMjE1M2ExYS1hNGJjLTQ5MjctODhlNS05OWFlOTFkNDZhZWQ=\n16:58:53 康楚翊：【语音 7秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTE2ODE2NTk5OV82ODFhNWY4Yy0yYmVlLTQ5OWItOGUyYy1kZmZkYjYyZTc0OWI=\n16:59:00 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyNTkzMzA5MF9jMjZiOGJlNi0wNjU5LTQ3NDctYjMxNS0wNDlhNzVjYzU0YTg=\n16:59:29 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyNTkzMzA5MF9mZTMyODIwNC04YTA3LTQwNTMtODU1ZS0yODE3YTQ5NzdjZTE=\n16:59:36 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyNTkzMzA5MF8wNzk0OTYyYi0wMTY5LTQ4MjktYWM3Zi1iOWRmMzg4NGJiZmQ=\n16:59:44 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyNTkzMzA5MF8yMzU5MWZjMy1mYzQzLTQ5M2YtYTljNy1mNjc0NjRjZTgxM2E=\n16:59:53 康楚翊：【语音 5秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyNTkzMzA5MF80MjVkOTI2MS1jYzljLTQ2YmEtYTkwOC1lZTY4Nzk2Mjc2MWY=\n18:00:15 康楚翊：你在干啥\n18:00:23 康楚翊：qjh\n18:00:44 康楚翊：好吧\n18:00:47 康楚翊：👀你\n18:00:56 康楚翊：想吃什么\n18:01:04 康楚翊：烧烤吃吗\n18:01:38 康楚翊：但感觉这附近没啥好吃的\n18:02:43 康楚翊：把那个蒲地兰吃了\n18:02:53 康楚翊：还感冒就吃感康\n18:02:55 康楚翊：【流汗】\n18:03:04 康楚翊：【语音 2秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV9hMDcxMmU2ZC1kNDg2LTRiNzYtOTMxMC1hZDA4N2UxYzJmMmI=\n18:04:03 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV80MDU3OWUwMi0zODBmLTQxZTctOTJmYy1mMjQ4NzdjMDNjZWM=\n18:04:49 康楚翊：【语音 3秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV9kMDNkNDcwMS1iYmU3LTQ4ZWYtOGJhNi1hMjdjNjU1NzQ2ZGY=\n18:05:48 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV84NjJiODE2OC04OWNlLTQ1OTgtOTc1Yy1hYTk1YjEyMDNiMTI=\n18:05:51 康楚翊：【猪头】\n18:05:53 康楚翊：【表情图】https://source.48.cn/2024/1028/000x3pz69p1cog4pgdtvn5p3w4r.png\n18:06:10 康楚翊：【语音 6秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV81NDM3NTRiYy03ZWY1LTRmMTAtODBmNi1hYmU0MDU0N2JiOTg=\n18:07:01 康楚翊：【语音 9秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIyODMwMDEyMV81NzExMjMxZC05MzdmLTRjMTAtYWJmNS1iNzNmYThmYjdkNWQ=\n18:07:14 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF9jMDAwNzA1OC0xYTBiLTQ3OWUtOTE0YS1hMjdjNGY2ZmJjMDk=\n18:07:29 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF9iYzZlMjRmMi0wNDA1LTRiNWMtOGRlOC1iNDkxM2VkOThjNTg=\n18:10:18 康楚翊：【视频 20秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF83YzQ0OTc4Ny03NmUyLTQ2MzgtODJjMS1mYjgwOWE0MjFjZTg=\n18:10:20 康楚翊：【语音 6秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF8wOTliYjY4YS0zNjAwLTQ0NTAtYTk5Yy04MTYzMTBhY2MwMWE=\n18:11:24 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF9iMDU0MDgyZS0xYWIyLTRjNmEtOTU3ZC1jNjc0N2ZiZmQxZGY=\n18:12:09 康楚翊：【语音 4秒】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTIzMDAyMTE1NF83NTQzMTNjNy0yNWM5LTQ5YmItODhmZS0xZjgyYTViMzI2NTg=\n18:13:31 康楚翊：回复阿瑾「kcy我该夸你还是骂你」：别破防了\n18:29:58 康楚翊：我也要吃\n18:30:03 康楚翊：讨厌\n18:49:49 康楚翊：凭什么不同意",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.23",
      title: "康楚翊在阙佳慧口袋房间发言（25条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言25条（14:39:21–14:49:11），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n14:39:21 康楚翊：37\n14:43:46 康楚翊：jm48\n14:43:48 康楚翊：来了\n14:44:19 康楚翊：hyf破如防\n14:44:34 康楚翊：六百六十六\n14:44:38 康楚翊：🧂都不🧂了\n14:44:46 康楚翊：【表情图】https://source.48.cn/2024/0429/000x56t8lum878uyxm73fcyvupq.png\n14:45:20 康楚翊：有没有xff破防fo的\n14:45:26 康楚翊：我收\n14:45:33 康楚翊：回复小菲菲吖_0803ღ「kcy你说好的呢【可爱】【可爱】【可爱】」：我没说名字\n14:45:35 康楚翊：哇哈哈哈哈哈哈！\n14:45:52 康楚翊：0.1我收\n14:45:55 康楚翊：多了不要\n14:46:11 康楚翊：回复SNH48-阙佳慧「一个棒子收」：这集贵了\n14:46:48 康楚翊：都是gl你们\n14:47:10 康楚翊：【图片】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTM4NzE1MTU5N18wNTQ3OTEzMi05ODExLTRmMzUtYTA5Ny01NWE2NDY2NjFkNmE=\n14:47:38 康楚翊：啊哈哈哈哈哈哈哈哈\n14:47:47 康楚翊：我为什么不能有啊\n14:47:49 康楚翊：啊哈哈哈哈哈\n14:48:08 康楚翊：【图片】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTM4NzE1MTU5N181ZThhYjE1Yy0xN2NjLTQyNGMtOTJiZC1kMGUyYzliZGZlN2M=\n14:48:12 康楚翊：你们的招牌\n14:48:13 康楚翊：来了\n14:48:28 康楚翊：你们才是gl\n14:49:08 康楚翊：反弹\n14:49:11 康楚翊：回复秋啊粥啊（只爱小灰版）「三个人在惊呼老康nb」：why",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.28",
      title: "康楚翊在阙佳慧口袋房间发言（66条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言66条（00:32:32–19:25:39），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:32:32 康楚翊：？\n00:32:35 康楚翊：能看到哦啊\n00:32:36 康楚翊：啊\n00:32:37 康楚翊：啊？\n00:32:40 康楚翊：【敲打】\n00:33:52 康楚翊：服了\n00:33:56 康楚翊：【冷汗】\n00:40:35 康楚翊：就坐\n00:40:38 康楚翊：【猪头】\n00:40:51 康楚翊：回复雕龙ʕ•̫͡•ʔ「qjh我替你揍红毛」：我先揍揍你好不好\n00:40:58 康楚翊：你们都谁啊\n00:41:02 康楚翊：【酷】\n00:41:14 康楚翊：回复秋啊粥啊（只爱小灰版）「我破防了呜呜呜呜呜呜呜都怪kcy」：你是她梦女嘛\n00:41:25 康楚翊：没有\n00:46:31 康楚翊：笑死\n00:47:57 康楚翊：回复小可不是塔可「康楚翊我宝宝是不是被你弄哭了（」：神经啊【流汗】\n00:48:55 康楚翊：我也要哭了呜呜\n00:49:30 康楚翊：背着镜头偷哭\n02:31:49 康楚翊：喝喝\n02:32:11 康楚翊：回复秋啊粥啊（只爱小灰版）「kcy一边玩去」：你二婚我也去当花童\n02:32:20 康楚翊：【爱情】\n02:32:44 康楚翊：啧啧啧\n02:32:57 康楚翊：红毛又和谁养猫看海在一起啊\n02:33:01 康楚翊：【表情图】https://source.48.cn/2024/1028/000x3pz69p1cog4pgdtvn5p3w4r.png\n02:33:08 康楚翊：一会儿回家\n02:33:15 康楚翊：回复秋啊粥啊（只爱小灰版）「昨天我求爷爷告奶奶给你澄清」：谢谢你红毛\n02:33:22 康楚翊：你是一个善良的红毛\n02:33:30 康楚翊：回复秋啊粥啊（只爱小灰版）「和我初恋不行吗【菜刀】」：那你怎么二婚\n02:33:45 康楚翊：红毛我允许你骑鬼火\n19:03:07 康楚翊：谁能告诉我qjh去哪了【抓狂】\n19:05:11 康楚翊：应该在排练吧\n19:05:25 康楚翊：刚她给我打了电话没接着【敲打】\n19:05:37 康楚翊：现在不鸟我了估计在忙吧\n19:05:43 康楚翊：【衰】\n19:06:46 康楚翊：我要买qjh机器人了\n19:06:47 康楚翊：【敲打】\n19:07:03 康楚翊：啊啊啊啊啊\n19:07:14 康楚翊：不爱哈\n19:07:18 康楚翊：男科\n19:09:22 康楚翊：太难磕了\n19:09:24 康楚翊：【敲打】\n19:09:49 康楚翊：好的👌\n19:11:42 康楚翊：送给阙佳慧一个用爱发电\n19:17:30 阙佳慧：回复SNH48-康楚翊「送给阙佳慧一个用爱发电」：建议转我\n19:18:03 康楚翊：没事\n19:18:16 康楚翊：wx先回了\n19:18:22 康楚翊：回复小菲菲吖_0803ღ「谁有kcy机器人」：？\n19:18:28 康楚翊：我机器人能看到什么\n19:19:03 康楚翊：我没去别人房间啊\n19:19:11 康楚翊：除了qjh房间\n19:19:27 康楚翊：下周给qjh刷发电\n19:19:50 康楚翊：假的\n19:19:52 康楚翊：【调皮】\n19:20:40 康楚翊：舍得啊\n19:21:03 康楚翊：但是能不能赚到2k都是问题\n19:21:07 康楚翊：【擦汗】\n19:21:52 康楚翊：啥时候体现啊\n19:22:08 康楚翊：会提但是不知道啥时候提\n19:22:23 康楚翊：回复003号小行星（小何）「抖音评论也看得到」：？\n19:22:27 康楚翊：哇\n19:23:46 康楚翊：啊啊啊啊\n19:23:48 康楚翊：太吓人了\n19:24:01 康楚翊：那完了我打错字撤回也能看到\n19:24:13 康楚翊：别人不会觉得我是个丈育吧\n19:24:19 康楚翊：【惊恐】\n19:24:53 康楚翊：回复SNH48-阙佳慧「月初提吧」：不是月底提吗\n19:25:39 康楚翊：行",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.04.29",
      title: "康楚翊在阙佳慧口袋房间发言（59条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言59条（03:19:24–23:55:06），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n03:19:24 康楚翊：喝喝\n03:20:20 康楚翊：我说你要那个干啥\n03:20:24 康楚翊：【流汗】\n03:22:02 康楚翊：我把票都投给你了\n03:22:09 康楚翊：我还在扒舞\n03:22:15 康楚翊：没时间睡觉了\n03:22:17 康楚翊：【敲打】\n03:22:34 康楚翊：给你们\n03:22:59 康楚翊：好了\n03:23:06 康楚翊：阅后即焚\n14:46:30 康楚翊：👀\n14:46:33 康楚翊：求原谅\n14:48:24 康楚翊：我睡觉睡太死了没回wx🤦‍♀️\n14:49:50 康楚翊：灰灰【大哭】\n14:50:50 康楚翊：再也不睡觉了【大哭】\n14:51:47 康楚翊：回复去油五花「烙灰已经和小雪甜甜蜜蜜去了，kcy真不熟」：去去去\n14:53:02 康楚翊：不理我了\n14:53:04 康楚翊：完了\n14:53:06 康楚翊：【敲打】\n14:54:03 康楚翊：不是\n14:54:07 康楚翊：她wx也不理\n14:54:20 康楚翊：王荡了\n14:55:16 康楚翊：应该吧\n14:55:19 康楚翊：【敲打】\n14:55:27 康楚翊：废话我当然不打扰她了\n14:55:27 康楚翊：hh\n14:57:34 康楚翊：啊哈哈哈哈哈\n14:59:19 康楚翊：没关系\n14:59:27 康楚翊：就算她身边女人再多\n14:59:36 康楚翊：在我心里她永远第一\n15:03:17 康楚翊：可就算沧海桑田 初心不变～\n15:03:21 康楚翊：呵呵不闹了\n15:03:23 康楚翊：拜拜\n15:03:24 康楚翊：男科\n15:04:14 康楚翊：你宝宝现在在忙呢\n15:04:19 康楚翊：一会儿上线\n15:04:20 康楚翊：拜拜\n15:12:43 康楚翊：ttl\n15:13:15 康楚翊：因为我是龙家军🔥🔥🔥\n23:48:27 康楚翊：哎哟我\n23:48:30 康楚翊：吃药没\n23:48:58 康楚翊：就是\n23:49:09 康楚翊：我们劳灰不喝🍷\n23:49:31 康楚翊：今天你早点睡觉\n23:51:31 康楚翊：？\n23:51:32 康楚翊：打死你\n23:51:46 康楚翊：别乱吃qjh\n23:53:02 康楚翊：回复为偶像而奋斗（沸羊羊版）「送给 阙佳慧 1个玫瑰花」：你好麻麻\n23:53:04 康楚翊：见面了\n23:53:21 康楚翊：这我宝宝\n23:53:24 康楚翊：哈哈哈哈哈哈哈\n23:53:30 康楚翊：不\n23:53:33 康楚翊：不\n23:53:38 康楚翊：想牢灰\n23:53:39 康楚翊：sj\n23:53:53 康楚翊：回复为偶像而奋斗（沸羊羊版）「kcy出去」：？我伤心了\n23:53:54 康楚翊：拜拜\n23:55:03 康楚翊：【图片】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NTk0MTgxODY2NV9jYjAwNjIyNy04NzU1LTQ4NGYtODkxYy1mZDY3YTNjMjBkYjQ=\n23:55:06 康楚翊：等着",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.05.02",
      title: "康楚翊在阙佳慧口袋房间发言（6条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言6条（15:06:14–15:11:14），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n15:06:14 康楚翊：【图片】https://nim-nosdn.netease.im/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0NjE2NTE0MzkwM18zN2NmNWE0Ny1kMGZlLTRmYWYtYWZiMC1jMGFlMWRhNjJhYTQ=\n15:06:21 康楚翊：给你带了麦当当\n15:06:23 康楚翊：不用谢。\n15:11:05 康楚翊：喝喝。\n15:11:12 康楚翊：回去让她给你们营业\n15:11:14 康楚翊：m",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.05.14",
      title: "康楚翊在阙佳慧口袋房间发言（4条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言4条（01:47:46–01:48:46），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:47:46 康楚翊：假发看得我眼睛流产了\n01:48:28 康楚翊：算了吧\n01:48:34 康楚翊：她现在这个穿搭\n01:48:46 康楚翊：我一般半夜在路上碰到都得一把糯米",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.05.31",
      title: "口袋直播“今天也爱我嘛”",
      desc: "口袋 48 直播合集里的一段：2025 年 5 月 31 日的直播中能听到情侣亲嘴的声音，合集标记为“今天也爱我嘛”；开头老康凑过去亲了一口，老灰冷静下来。",
      view: "both",
      tags: ["口袋直播", "直播"],
      link: "https://www.douban.com/group/topic/503483000/",
      video: "https://www.bilibili.com/video/BV1kXEgzaENL/?p=19",
    },
    {
      date: "2025.06.02",
      title: "康楚翊在阙佳慧口袋房间发言（7条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言7条（03:53:40–03:58:37），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n03:53:40 康楚翊：【语音 3秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0ODc4ODQ5OTkxMF85NjU2NWIwNS0wZjdmLTQ5NjYtOGI4MS0xMjViODllZDkwYTM=\n03:53:47 康楚翊：【语音 5秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0ODgwNzYyMDYyNl8wMDczZjMxMC03MmVkLTQ0NTgtOGVhYy1iNWNiZjlhZjI5Y2I=\n03:54:31 康楚翊：六百六十六qjh\n03:54:38 康楚翊：把手机熬走了\n03:58:26 康楚翊：能听到声音吗\n03:58:28 康楚翊：直播间\n03:58:37 康楚翊：好",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.06.05",
      title: "康楚翊在阙佳慧口袋房间发言（10条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言10条（02:40:14–02:54:36），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n02:40:14 康楚翊：出qjh和jxy互殴fo\n02:40:16 康楚翊：【视频 23秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0OTA1NTI1MTAxMl82ODhjZGQ3Ni1iNzk0LTRjYzAtYWMyNC1mMjZlNWE0NTUxMjk=\n02:41:42 康楚翊：二人已经打的不知天地为何物了\n02:42:01 康楚翊：我后面加入了\n02:42:19 康楚翊：不保护。\n02:54:24 康楚翊：明明是你欺负人家\n02:54:26 康楚翊：啊哈哈哈哈哈哈\n02:54:32 康楚翊：回复牛奶多多「？寶寶，都沒人出價你就放出來了【吓】」：哎哟我！\n02:54:34 康楚翊：忘了\n02:54:36 康楚翊：后悔",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.06.10",
      title: "康楚翊在阙佳慧口袋房间发言（4条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言4条（01:09:05–01:12:45），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:09:05 康楚翊：谁\n01:09:30 康楚翊：仗着人家不能听语音\n01:09:34 康楚翊：说人家腿短\n01:12:45 康楚翊：回复小小灰「　　 咦？（眼睛滴溜溜地转着，好奇地四处张望）刚刚发生了什么有趣的事情吗？我好像错过了好多呀。」：？",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.06.11",
      title: "康楚翊在阙佳慧口袋房间发言（6条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言6条（00:32:27–00:33:35），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:32:27 康楚翊：回复离开30就会变成迷路的小奶龙「为阙佳慧的作品计1分」：？\n00:32:37 康楚翊：回复牛奶多多「为阙佳慧的作品计9分」：？？？\n00:32:44 康楚翊：别回家了都\n00:33:13 康楚翊：回复秋啊粥啊（只爱小灰版）「收留唯E~」：。\n00:33:24 康楚翊：回复秋啊粥啊（只爱小灰版）「kcy回家吧，多多来我们家~」：。。。\n00:33:35 康楚翊：我生气了",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.06.14",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（02:17:44–02:17:47），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n02:17:44 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc0OTgyNDY1ODUyMF9hMjBmYjc2OS04MGI4LTQ3ZGMtOGYzYy1lMzYzNWI1ZGZlNWE=\n02:17:47 康楚翊：不让我投",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.06.30",
      title: "康楚翊在阙佳慧口袋房间发言（1条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言1条（00:36:45–00:36:45），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:36:45 康楚翊：？",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.04",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（01:07:38–01:10:45），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:07:38 康楚翊：回复鼠宝有力气「谁把我们的爱如火传出去了？！」：【呲牙】\n01:10:45 康楚翊：【吐】",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.19",
      title: "康楚翊在阙佳慧口袋房间发言（18条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言18条（00:04:46–00:11:43），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:04:46 康楚翊：充电器呢\n00:04:52 康楚翊：研究上股市了？\n00:05:15 康楚翊：小心我找人弄你。\n00:05:48 康楚翊：回复雕龙ʕ•̫͡•ʔ「为什么老鸭9分有语音条」：你没有吗？\n00:06:15 康楚翊：我录了【菜刀】\n00:06:34 康楚翊：回复小可不是塔可「kcy我也要」：9分\n00:08:14 康楚翊：老灰你为什么不回我的翻牌。\n00:08:17 康楚翊：耍大牌？\n00:09:26 康楚翊：回复雕龙ʕ•̫͡•ʔ「新的一天了 lkw的夏天又打板了」：搞半天是打板了？\n00:09:31 康楚翊：我还以为打饭了呢\n00:09:38 康楚翊：我还寻思lkw这么馋呢\n00:09:58 康楚翊：dl自己打错了\n00:10:22 康楚翊：给lkw吃💩\n00:10:28 康楚翊：【憨笑】\n00:10:37 康楚翊：【表情图】https://former.48.cn/meta48-ai/yingwushe-video-hunyuan/AIUGC_20250701-143437_3823294fcompress.gif\n00:11:31 康楚翊：回复雕龙ʕ•̫͡•ʔ「我还就吃这套 我现在就去看」：🎓\n00:11:37 康楚翊：回复小可不是塔可「你平常不都会来的吗」：？\n00:11:43 康楚翊：回复雕龙ʕ•̫͡•ʔ「撤回」：🎓",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.20",
      title: "康楚翊在阙佳慧口袋房间发言（64条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言64条（21:11:53–21:36:10），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n21:11:53 康楚翊：拍的像从厕所刚掏出来的\n21:12:10 康楚翊：啊哈哈哈哈哈哈哈哈哈哈！\n21:12:23 康楚翊：厕所掏出来的毛巾吗？\n21:13:20 康楚翊：【语音 4秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2Ml8wOGM0NTg4ZC01NDlmLTRkMWYtYTY4ZC1hYjlkYTQ0Njc4ODA=\n21:13:53 康楚翊：【语音 10秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV82YzYzM2M0MS1lM2U2LTRkZWEtYWMyOC0wOTRjOTIwODU0ODQ=\n21:14:43 康楚翊：确实挺好吃的\n21:14:47 康楚翊：下次不许拍了\n21:15:44 康楚翊：哇，是玫瑰荔枝味的毛巾卷！（好奇地探出头，舔了舔嘴唇）一定很好吃吧，佳慧姐姐！（开心地在原地蹦蹦跳跳）\n21:17:12 康楚翊：俺不中了。\n21:17:19 康楚翊：回复·柚阙德了·「你好歹开个手机闪光灯这么敷衍我们嘛😭」：？\n21:17:25 康楚翊：回复·柚阙德了·「返图拍的好看其实也没啥用」：？\n21:17:38 康楚翊：感觉有两个人格\n21:18:03 康楚翊：【语音 6秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV84MmI5MDdjNy1kYjQ3LTQ3NjktOGI4YS02MDExZTgxYzM0MTY=\n21:18:06 康楚翊：笑死我了\n21:18:08 康楚翊：要死啊\n21:18:40 康楚翊：【语音 4秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV8wZWJmMGM5NC00NjBiLTRlMWItYWFlZi1mNWQzY2QyNDE4NTU=\n21:19:32 康楚翊：她说你们先吃\n21:19:38 康楚翊：吃吧孩子们\n21:19:40 康楚翊：有福了\n21:19:58 康楚翊：回复小小灰「　　 大家都不吃，那佳慧姐姐会难过的。（耷拉着耳朵，有些失落）」：那你倒是吃啊\n21:20:23 康楚翊：ai都找借口不吃\n21:21:36 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV83ZjMwNzQ3Yy01OTIxLTQ5ODMtYTFmNS1lN2I5NDcyODY4ZmQ=\n21:21:39 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV80YmY3MmY0Zi1mNDI1LTRjMGItYmU1Mi1iZTg1OTAyMzdhNmM=\n21:21:45 康楚翊：二者的关系是？\n21:22:21 康楚翊：已经在打我了\n21:22:30 康楚翊：啊哈哈哈哈哈哈哈\n21:23:25 康楚翊：她薅我眼睫毛儿\n21:23:42 康楚翊：我啃她头皮\n21:24:50 康楚翊：回复SNH48-阙佳慧「只有这二百五一个人爱啃头皮」：你最好是【微笑】\n21:25:29 康楚翊：她昨天刚洗头\n21:25:32 康楚翊：无头皮\n21:25:38 康楚翊：想吃也没有你们\n21:25:41 康楚翊：没得出\n21:26:51 康楚翊：0️⃣人想吃\n21:27:28 康楚翊：【流泪】【流泪】\n21:27:30 康楚翊：？\n21:28:20 康楚翊：晚上睡觉别闭眼哈你【呲牙】\n21:28:28 康楚翊：今晚把你头皮啃光\n21:28:48 康楚翊：我去我和你们说\n21:29:05 康楚翊：她真的睁眼睛睡觉\n21:29:13 康楚翊：很吓人你们知道吗\n21:29:16 康楚翊：很诡异。\n21:29:45 康楚翊：不拍她丑照\n21:29:48 康楚翊：但是\n21:29:50 康楚翊：她真的\n21:30:09 康楚翊：那天她在去剧场的路上睡着了\n21:30:24 康楚翊：眼睛是睁着的\n21:30:26 康楚翊：吓死我了\n21:30:57 康楚翊：回复SNH48-阙佳慧「kcy你晚上最好睁眼睡觉」：没这个癖好\n21:31:11 康楚翊：而且她睡觉睡一半\n21:31:16 康楚翊：还能回答你的问题\n21:31:20 康楚翊：【衰】\n21:32:08 康楚翊：我问她明天有没有课\n21:32:13 康楚翊：我在上铺问的\n21:32:24 康楚翊：这姐在下铺还能回答我\n21:32:27 康楚翊：我：？\n21:32:35 康楚翊：我以为她没睡着\n21:32:53 康楚翊：【视频 4秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzAxNjU4OTc2MV8wMGJmNjU1NC01YjBlLTRjNzQtOGFjMS05ODI0YTk3ZDZhYTc=\n21:33:24 康楚翊：超雄qjh\n21:34:03 康楚翊：只要我以为她没睡呢\n21:34:15 康楚翊：怀民亦未寝\n21:34:31 康楚翊：下铺比格欺我老无力。\n21:34:41 阙佳慧：回复SNH48-康楚翊「下铺比格欺我老无力。」：？600号欢迎你\n21:35:44 康楚翊：老灰恶卧塌里裂\n21:36:10 康楚翊：我感觉这诗就是为她写的",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.21",
      title: "康楚翊在阙佳慧口袋房间发言（5条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言5条（03:56:01–03:57:13），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n03:56:01 康楚翊：你们谁管管她\n03:56:13 康楚翊：大姐大半夜不睡觉一直在挠我痒痒\n03:56:57 康楚翊：很诡异\n03:57:06 康楚翊：挠的我睡不着了【微笑】\n03:57:13 康楚翊：@阙佳慧",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.24",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（15:17:08–15:17:19），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n15:17:08 康楚翊：？\n15:17:19 康楚翊：深井冰啊雕龙",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.25",
      title: "康楚翊在阙佳慧口袋房间发言（18条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言18条（10:13:47–10:20:12），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n10:13:47 康楚翊：回复SNH48-阙佳慧「龙母」：？\n10:13:48 康楚翊：我不行了\n10:14:25 康楚翊：龙母\n10:14:36 康楚翊：酵龙\n10:14:40 康楚翊：酵雕\n10:14:51 康楚翊：雕母\n10:15:09 康楚翊：龙菲\n10:15:25 康楚翊：回复雕龙ʕ•̫͡•ʔ「“我的女儿，当你出生的那一天，整个嘉兴路都在低语着你的名字，小菲菲……”」：？\n10:15:44 康楚翊：母雕\n10:15:53 康楚翊：👩🦅\n10:16:18 康楚翊：回复雕龙ʕ•̫͡•ʔ「都滚」：意思破防\n10:16:27 康楚翊：回复小菲菲吖_0803ღ「都滚」：甜 w都滚\n10:17:40 康楚翊：酵母我恨你\n10:18:18 康楚翊：酵母晚上带台球出来打嫂子/.\n10:19:04 康楚翊：龙酵\n10:19:39 康楚翊：蛟龙入海\n10:19:45 康楚翊：cp名\n10:20:12 康楚翊：刚好符合一个南同一个女童身份",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.27",
      title: "康楚翊在阙佳慧口袋房间发言（8条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言8条（03:54:56–04:30:24），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n03:54:56 康楚翊：？\n03:54:57 康楚翊：我不行了\n03:58:44 康楚翊：别肘\n04:29:49 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1MzU1NDQ5NTY2NV8yOTQxODNlOS05ZmIzLTRjN2YtYWRmOC0wZGRiMDc3NWYzZDY=\n04:29:50 康楚翊：我不行了。\n04:30:08 康楚翊：老灰非要笑我把她卸妆膏扣个鸡爪形状出来\n04:30:12 康楚翊：我说这是三叶草\n04:30:24 康楚翊：给你扣了个阿迪达斯还不满意",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.07.30",
      title: "康楚翊在阙佳慧口袋房间发言（1条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言1条（02:32:10–02:32:10），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n02:32:10 康楚翊：俺不中了。",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.03",
      title: "总选完两人直播",
      desc: "总选结束后两人的第一场直播，全程很甜，被多次推荐补档；也是总选后两人同频集中的一场直播。",
      view: "both",
      tags: ["总选", "直播"],
      link: "https://www.douban.com/group/topic/335412874/",
      video: "https://www.bilibili.com/video/BV1deYzzME6R/?p=2",
    },
    {
      date: "2025.08.04",
      title: "康楚翊在阙佳慧口袋房间发言（7条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言7条（13:30:45–13:31:52），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n13:30:45 康楚翊：回复SNH48-阙佳慧「💗 滨寿司我爱你💗」：不同意\n13:30:56 康楚翊：滨寿司会窜\n13:31:23 康楚翊：放\n13:31:36 康楚翊：寿司郎没窜\n13:31:40 康楚翊：但是等了很久\n13:31:42 康楚翊：屁股痛\n13:31:52 康楚翊：对我造成伤害500点",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.08",
      title: "康楚翊在阙佳慧口袋房间发言（49条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言49条（16:26:56–23:14:18），以下为全部发言原文；阙佳慧直接回复康楚翊的2条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n16:26:56 康楚翊：👀\n16:27:01 康楚翊：她是不是睡着了\n16:27:09 康楚翊：发了800条微信没回\n16:27:20 康楚翊：希望你打开口袋可以回复我的消息。\n16:28:01 康楚翊：好吧\n16:28:11 康楚翊：我还以为我惹到她了。\n16:28:14 康楚翊：吓死我了\n16:28:21 康楚翊：行了那没事了\n16:28:28 康楚翊：等她睡醒了再说hh\n22:00:49 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1NDY0NTc2NDQ2MF82ZjVlODRiYy1mNzg5LTQ3YjEtYmJlNC04ZmE1YWU5NTZmNjU=\n22:00:53 康楚翊：完蛋了你\n22:00:56 康楚翊：罪证\n22:06:46 康楚翊：你先骂我的【大哭】\n22:07:02 康楚翊：请说明图中qjh为什么骂我250\n23:06:15 康楚翊：回复Leo丶「送给 阙佳慧 1个高级马卡龙」：6\n23:06:21 康楚翊：笑死我了\n23:06:22 康楚翊：啊哈哈哈哈哈\n23:06:26 康楚翊：圈如米\n23:06:33 康楚翊：yl对我咋没这样\n23:06:43 康楚翊：回复SNH48-阙佳慧「笑什么kcy」：？\n23:06:48 阙佳慧：回复SNH48-康楚翊「yl对我咋没这样」：圈如米\n23:06:58 康楚翊：回复SNH48-阙佳慧「等着你的面试视频吧」：别笑 你也过不了第二关\n23:07:10 康楚翊：我一直都在圈\n23:07:14 康楚翊：我直说的都\n23:07:18 康楚翊：【害羞】\n23:07:26 阙佳慧：回复SNH48-康楚翊「我直说的都」：666\n23:07:47 康楚翊：回复Leo丶「我对kcy只有爱 没有米」：臭bp（❌\n23:08:15 康楚翊：回复SNH48-阙佳慧「对我只有米也行」：这集更是捞的没边\n23:08:26 康楚翊：本性如此\n23:09:01 康楚翊：回复SNH48-阙佳慧「大哥别说二哥」：你是二哥\n23:09:07 康楚翊：我同意了✅\n23:09:19 康楚翊：要捞就做最捞的\n23:09:23 康楚翊：【憨笑】\n23:10:48 康楚翊：说到行李想起来了\n23:10:55 康楚翊：我把你港澳通行证扔了\n23:11:26 康楚翊：哇哈哈哈哈哈！\n23:11:28 康楚翊：吓你一跳\n23:11:33 康楚翊：其实没扔\n23:11:55 康楚翊：我妈看到了\n23:12:03 康楚翊：她收起来了hh\n23:12:12 康楚翊：我差点以为要丢了\n23:12:20 康楚翊：回复SNH48-阙佳慧「亏我还带了老婆饼给你吃」：我吃\n23:12:27 康楚翊：回复SNH48-阙佳慧「你吃屁吧」：不要啊【流泪】\n23:12:52 康楚翊：我妈是qjh毒唯\n23:13:02 康楚翊：她把qjh的证件收起来放好了\n23:13:09 康楚翊：把我的直接丢行李箱了\n23:13:11 康楚翊：呃\n23:13:12 康楚翊：啥意思\n23:13:58 康楚翊：阙实。\n23:14:13 康楚翊：妈咪为了我的友情着想\n23:14:18 康楚翊：妈妈我原谅你了",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.15",
      title: "康楚翊在阙佳慧口袋房间发言（22条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言22条（00:06:40–00:15:38），以下为全部发言原文；阙佳慧直接回复康楚翊的3条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:06:40 康楚翊：回复在逃阿瑶「宝宝能不能回我我是你的梦女」：？\n00:09:14 康楚翊：老灰能不能回我我是你奶奶\n00:09:45 阙佳慧：回复SNH48-康楚翊「老灰能不能回我我是你奶奶」：？滚\n00:09:57 康楚翊：盐\n00:10:10 康楚翊：给你50\n00:10:12 康楚翊：给我点一个\n00:10:58 康楚翊：老灰能不能不回我不想收到你的翻牌\n00:11:13 康楚翊：她上次说给她10块钱告诉我一个秘密\n00:11:17 康楚翊：我给了她没说\n00:11:51 阙佳慧：回复SNH48-康楚翊「她上次说给她10块钱告诉我一个秘密」：秘密就是你被骗了\n00:11:59 康楚翊：哦对她说了\n00:12:03 康楚翊：她说我是250\n00:12:08 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1NTE3OTE2ODIwNF80ZmU5MTlmOC1mNWNlLTQzNTEtOWRjYy1kZmUyMjYxMDg5MmQ=\n00:12:12 康楚翊：她还不好意思\n00:12:17 康楚翊：所以没收\n00:12:20 康楚翊：良心哈\n00:12:56 康楚翊：200我也给\n00:13:03 康楚翊：但是记得还我1000\n00:13:06 康楚翊：高利贷\n00:13:08 阙佳慧：回复SNH48-康楚翊「200我也给」：给我250我转你500\n00:13:37 康楚翊：记得还钱\n00:14:15 康楚翊：你会给我500个巴掌\n00:14:19 康楚翊：还你1000个\n00:14:38 康楚翊：圈\n00:15:38 康楚翊：回复雕龙「凭实力挣钱 什么⭕️不⭕️的」：🦵毛滚开",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.16",
      title: "康楚翊在阙佳慧口袋房间发言（5条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言5条（00:27:23–00:28:07），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:27:23 康楚翊：什么事情\n00:27:26 康楚翊：你要干啥\n00:27:31 康楚翊：虽然我知道\n00:27:42 康楚翊：她说一个马卡龙告诉你们\n00:28:07 康楚翊：送我",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.26",
      title: "康楚翊在阙佳慧口袋房间发言（8条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言8条（19:42:20–19:46:01），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n19:42:20 康楚翊：别羡慕\n19:42:26 康楚翊：回复小希.「可能是她带了铁特标签 你也带带试试」：？\n19:43:59 康楚翊：和我发的多不多有啥关系\n19:44:06 康楚翊：是我的内容好看罢了\n19:44:08 康楚翊：【流汗】\n19:45:38 康楚翊：回复雕龙「#t #le #wlw #la #s」：？\n19:45:50 康楚翊：回复雕龙「秘籍在这了 你试试」：笑死我了\n19:46:01 康楚翊：流量密码哈",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.08.28",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（05:10:41–22:13:42），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n05:10:41 康楚翊：回复SNH48-阙佳慧「好甜蜜」：回我微信\n22:13:42 康楚翊：？",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.02",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（00:55:26–00:56:26），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:55:26 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1NjczNTM1MTI2MV83NWZmMTdjZC00Yzg4LTQwMTgtYWY4Mi0yMDg3YmZkOGYzNjE=\n00:55:30 康楚翊：你们推\n00:56:26 康楚翊：🦭",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.04",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（21:10:16–21:10:20），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n21:10:16 康楚翊：背叛我\n21:10:20 康楚翊：吃寿司🍣",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.05",
      title: "无声的探戈、双人 fo",
      desc: "9 月 5 日无声的探戈、双人 fo。",
      view: "both",
      tags: ["公演", "双人舞台"],
      link: "https://weibo.com/7884767096/5207667804214567",
      images: [
        { src: "assets/img/timeline-20250905-tango-1.jpg", caption: "舞台双人合照：两人穿白色演出服面对面，一人手贴对方脸颊" },
      ],
    },
    {
      date: "2025.09.06",
      title: "联合生日公演双人读信",
      desc: "联合生日公演上两人互相读信：灰给康写信、康给灰写信，其中有“17 岁给你的最后一封信”；凌晨 5 点两人还同时醒着抠脑袋想怎么写信。两封信全文见「读信」板块。",
      view: "both",
      tags: ["生日公演", "读信"],
      link: "https://www.douban.com/group/topic/340184855/",
      video: "https://www.bilibili.com/video/BV1m1HhzBEqW/",
    },
    {
      date: "2025.09.24",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（18:43:57–18:44:05），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:43:57 康楚翊：懂的人都哭了\n18:44:00 康楚翊：太好吃了\n18:44:05 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1ODcwNTQ4MzA2Ml8wODYxYjg5Zi0zYjdiLTRlODctOTNkNy1mOTIzYzliMDYyMTU=",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.25",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（23:42:09–23:42:31），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n23:42:09 康楚翊：笑死我了\n23:42:18 康楚翊：我不行了\n23:42:31 康楚翊：我的吗天才啊",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.26",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（14:37:29–14:39:04），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n14:37:29 康楚翊：妈呀恭喜您终于醒了\n14:39:04 康楚翊：谁管【流汗】",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.09.28",
      title: "康楚翊在阙佳慧口袋房间发言（16条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言16条（21:37:49–21:43:21），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n21:37:49 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1OTA1MTU3MDMzNl9lYjVkZDIxMC0xZmFlLTRiZmYtYjFiOC1iMTdjNmM3NDVkM2M=\n21:38:55 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1OTA1MTU3MDMzNl81MjhjZDQyMC1iMWNhLTQ0ZjItOTRjNS01MjQ1NWI1MmM2OWE=\n21:39:02 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1OTA1MTU3MDMzNl9iMmMwMTMwNC00ZTM0LTQwMTgtYWMxZC0xYTgwY2I4NjA5NjQ=\n21:39:14 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1OTA1MTU3MDMzNl84ZTg3YjU3ZC1lZDI2LTQxZTUtOGVlOC02ZDRhZWZmMTY0MzI=\n21:39:38 康楚翊：寓意不好\n21:39:43 康楚翊：别叫阙老哭\n21:39:49 康楚翊：太难听了\n21:40:43 康楚翊：阙别哭\n21:41:58 康楚翊：阙哭ki\n21:42:41 康楚翊：寓意不好🙀\n21:42:50 康楚翊：就叫cookie\n21:43:02 康楚翊：不加姓\n21:43:08 康楚翊：加上姓会变成人\n21:43:12 康楚翊：变成人多难受\n21:43:16 康楚翊：😱\n21:43:21 康楚翊：还要上学上班",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.01",
      title: "康楚翊在阙佳慧口袋房间发言（18条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言18条（15:30:23–15:41:53），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n15:30:23 康楚翊：谁管管\n15:30:29 康楚翊：谁能让她起床\n15:30:38 康楚翊：出fo\n15:31:06 康楚翊：叫不起来\n15:31:46 康楚翊：摇不起来\n15:32:01 康楚翊：啥招都试了\n15:32:10 康楚翊：回复丘鹿发小财（溺爱版「把哭pigu放她脸上」：真粉丝还是👍\n15:32:33 康楚翊：她不开机\n15:33:39 康楚翊：想害死我吗都\n15:33:46 康楚翊：我怕被qjh大四了\n15:35:18 康楚翊：醒了\n15:35:21 康楚翊：很好。\n15:36:57 康楚翊：被大四了\n15:40:08 康楚翊：？\n15:40:41 康楚翊：刚打完复活赛\n15:41:23 康楚翊：🧑‍🌾与🐍\n15:41:34 康楚翊：叫她起床还大四我\n15:41:53 康楚翊：这个老鸟",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.05",
      title: "阙佳慧口袋提到老康：拉上老康和竹节虫",
      desc: "阙佳慧当晚在口袋房间聊到去足浴时亲亲，说大家都亲就不尴尬了，随后提到老康。原文节选：\n22:53:37 阙佳慧：去足浴的时候啵啵\n22:54:21 阙佳慧：大家都啵就不尴尬了\n22:54:42 阙佳慧：我拉上老康和竹节虫\n22:54:45 阙佳慧：三人一起啵\n来源：阙佳慧口袋房间导出记录（2026-12-18导出）。这是导出记录中阙佳慧文字里唯一一次直接写“老康”；未直接写过“康楚翊”或“楚翊”。",
      view: "both",
      tags: ["口袋房间", "阙佳慧提到康楚翊"],
      link: ""
    },
    {
      date: "2025.10.06",
      title: "康楚翊口袋房间：六年级变装视频“换装不给看”",
      desc: "口袋房间里，阙佳慧向康楚翊要她六年级时拍的几条变装视频，称“看过的都说好”；康楚翊回绝：“换装不给看”“不给看”，又说“一个发电才可以看”，称那是“六年级的事儿了”。",
      view: "both",
      tags: ["口袋房间", "变装视频", "康楚翊"],
      link: "https://www.douban.com/group/topic/339016872/",
      images: [
        { src: "assets/img/timeline-20251006-kang-costume-1.jpg", caption: "口袋房间截图：阙佳慧问变装视频，康楚翊说“换装不给看”" },
        { src: "assets/img/timeline-20251006-kang-costume-2.jpg", caption: "口袋房间截图：康楚翊说“一个发电才可以看”" },
        { src: "assets/img/timeline-20251006-kang-costume-3.jpg", caption: "口袋房间截图：阙佳慧问“你好变装视频呢”，康楚翊说“不给看”" }
      ]
    },
    {
      date: "2025.10.06",
      title: "康楚翊在阙佳慧口袋房间发言（8条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言8条（18:57:23–19:01:16），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:57:23 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc1OTc0NzAyMTYyN185NmE4YzY1ZC00NTc5LTQyYWItODhiYy0wNzU5NTE4MWE2NGY=\n18:57:26 康楚翊：谁家后裔\n18:57:48 康楚翊：太搞笑了\n18:58:05 康楚翊：运动会丢人现眼的事就交给你了\n18:58:07 康楚翊：我还有点事\n18:58:09 康楚翊：就先走了\n18:58:53 康楚翊：家人神图有了\n19:01:16 康楚翊：你不要脸粉丝还要的",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.07",
      title: "康楚翊在阙佳慧口袋房间发言（14条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言14条（18:04:39–20:15:07），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:04:39 康楚翊：啥意思啊\n18:04:49 康楚翊：虽然我老哭但是我不是老哭\n18:05:40 康楚翊：我不行了\n18:05:58 康楚翊：【表情图】https://former.48.cn/meta48-ai/yingwushe-video-hunyuan/AIUGC_20250809-143702_ac0111f7compress.gif\n20:11:07 康楚翊：太阴了\n20:12:36 康楚翊：qjh粉丝太吓人了👻\n20:13:05 康楚翊：她已经看到了\n20:13:15 康楚翊：老鸟要骂人了\n20:13:20 康楚翊：我还拿给qjh看了\n20:13:23 康楚翊：没招了\n20:13:55 康楚翊：别笑。你也过不了第二关\n20:14:58 康楚翊：老鸟放过我\n20:15:01 康楚翊：我不要\n20:15:07 康楚翊：我不恋🦶",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.10",
      title: "康楚翊在阙佳慧口袋房间发言（11条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言11条（00:48:09–17:21:06），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:48:09 康楚翊：如果说，珠穆朗玛峰代表一个高度，桃花潭水代表一个深度，婵娟嫦娥代表一个美度。那我说，你今生的平安好运幸福快乐就是我用心祝福的长度。特别的祝福给特别的你，祝：快乐好心情，一生幸福乐悠悠。\n17:17:27 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc2MDA4MzI2Mzc3OV85ZTBiODQyOS1kNjBkLTQ5MDctOTljNy03MDBkMTI1YTQ4ZDc=\n17:17:33 康楚翊：小心点吧你们都。\n17:18:37 康楚翊：她的妆造\n17:18:49 康楚翊：穿两条王中王在腿上\n17:19:37 康楚翊：但是看上半身还是很漂亮的\n17:19:59 康楚翊：上身基础下身就不基础\n17:20:33 康楚翊：脸还是很美萌的\n17:20:56 康楚翊：暂时不能抬高\n17:21:03 康楚翊：保密妆造\n17:21:06 康楚翊：她生日发",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.13",
      title: "灰生日：康一手操办",
      desc: "老灰生日全过程：10 月 7 日直播偷偷秀对方给自己买的生日礼物，10 月 10 日陪对方去拍生日写真，当天拍完写真后甜蜜吃饭；生日前一天两人加急收拾房间；生日当天 11 点两人分开直播，零点老康端蛋糕、切蛋糕，礼物包括能增高八厘米的鞋和一套皇帝餐具；老康是生日会主理人，第一次给阙佳慧过生日，还专门建群拉人给灰庆生。",
      view: "both",
      tags: ["生日", "老灰生日"],
      link: "https://www.douban.com/group/topic/339641625/",
      images: [
        { src: "assets/img/timeline-20251013-birthday-1.jpg", caption: "阙佳慧口袋房间截图" },
      ],
      video: ["https://douc.cc/8ecnMQ", "https://douc.cc/1rWKmZU"],
    },
    {
      date: "2025.10.30",
      title: "康楚翊在阙佳慧口袋房间发言（10条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言10条（20:42:06–20:47:58），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n20:42:06 康楚翊：老笑\n20:42:33 康楚翊：qjh别蹭！\n20:42:39 康楚翊：老笑吧\n20:43:28 康楚翊：口袋最后留念✌️\n20:43:46 康楚翊：【图片】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc2MTgyNTk5MTk5NF9kYmUzMGJiMC02ZWRiLTRlNDMtOWFkNC01YzMxY2EyNzMzNTg=\n20:43:47 康楚翊：笑死我了\n20:43:56 康楚翊：已经在搜道歉文案了\n20:44:43 康楚翊：阙佳慧的口袋房间 被 【袋王】关闭了 2025.4.7-2025.10.30\n20:46:06 康楚翊：广场黑通稿位招租\n20:47:58 康楚翊：手机膜烂成这样新膜放了几百年懒得换\n20:48:54 阙佳慧：回复楚门之神康楚翊「手机膜烂成这样新膜放了几百年懒得换」：没钱",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.10.31",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（18:53:40–18:53:50），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:53:40 康楚翊：哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈哈\n18:53:50 康楚翊：好意思发过来",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.11.06",
      title: "康楚翊在阙佳慧口袋房间发言（8条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言8条（00:16:55–00:18:57），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:16:55 康楚翊：退游\n00:17:01 康楚翊：不玩了\n00:17:05 康楚翊：【发怒】\n00:17:40 康楚翊：【发怒】\n00:17:58 康楚翊：唉这不是我口袋房间\n00:18:08 康楚翊：我去点错了\n00:18:45 康楚翊：我忘了\n00:18:57 康楚翊：【发呆】",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.11.14",
      title: "康楚翊在阙佳慧口袋房间发言（8条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言8条（20:57:12–23:35:03），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n20:57:12 康楚翊：你很美\n23:29:23 康楚翊：奶奶【流泪】\n23:34:23 康楚翊：姥姥\n23:34:25 康楚翊：奶奶\n23:34:31 康楚翊：妈妈\n23:34:40 康楚翊：姥姥奶\n23:35:00 康楚翊：grandmother\n23:35:03 康楚翊：👵",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.11.15",
      title: "康楚翊在阙佳慧口袋房间发言（1条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言1条（01:48:39–01:48:39），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:48:39 康楚翊：晚安宝贝早点睡",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.11.20",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（20:41:56–20:41:57），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n20:41:56 康楚翊：哈哈哈哈哈哈哈哈哈\n20:41:57 康楚翊：我肚肚",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.11.25",
      title: "康 18 岁生日直播",
      desc: "康 18 岁生日直播回放：零点老灰端蛋糕唱生日歌、第一个送上“生日快乐”，切蛋糕时说“好了，第一块给你”；小康念信“我们一定是彼此的最佳拍档吧”，老灰问是不是暗示要参加最佳拍档；老灰全程切蛋糕分发，听到小康叫龚晨美“老龚”就“哦”了一下；小康心疼老灰说“辛苦了我的蛋糕分发员”。",
      view: "both",
      tags: ["生日", "康楚翊生日"],
      link: "https://www.douban.com/group/topic/343806045/"
    },
    {
      date: "2025.11.30",
      title: "h 周年守护天使揭晓",
      desc: "h 周年守护天使揭晓：康的守护天使是灰，玄学再次发力。",
      view: "both",
      tags: ["守护天使", "周年"],
      link: "https://www.douban.com/group/topic/340184855/",
      video: "https://weibo.com/7884767096/5344053804809011",
    },
    {
      date: "2025.12.05",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（18:40:51–18:41:00），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n18:40:51 康楚翊：？\n18:41:00 康楚翊：别发了我不吃了",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.12.08",
      title: "康楚翊在阙佳慧口袋房间发言（2条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言2条（20:22:07–20:22:12），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n20:22:07 康楚翊：最美刘禅\n20:22:12 康楚翊：比我打的好",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2025.12.18",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（23:38:34–23:45:48），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n23:38:34 康楚翊：回复在逃阿瑶「如此高端 不得给粉丝也发一个」：🩲\n23:38:40 康楚翊：发你\n23:45:48 康楚翊：回复亞克力「要kcy有吗」：上门",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.01.02",
      title: "赫兹共振公演 MC4",
      desc: "赫兹共振公演 MC4，ing 时期的阙翊不可：老灰谈到自己很重视的一段感情遭到了背叛，老康没懂老灰积累的情绪，老灰也没把“有话一定要说出来，不要等最后大爆发”听进去，直到大爆发；辩论环节老康站“恨海情天”一边。",
      view: "both",
      tags: ["公演", "MC"],
      link: "https://www.douban.com/group/topic/503368775/",
      video: "https://www.bilibili.com/video/BV1BqiFB9E2i/?p=5",
    },
    {
      date: "2026.01.04",
      title: "老哭寄养，老灰一提老哭就哭",
      desc: "去重庆排练前把老哭寄养在 yky 处，阙佳慧一提老哭就哭出来，康楚翊录音哄她“你别哭了，好吗”；老灰不是第一次哭，中报时感动哭过，结果老康在旁边哇哇哭反而把她逗笑了。",
      view: "both",
      tags: ["老哭", "语音"],
      link: "https://www.douban.com/group/topic/357935945/"
    },
    {
      date: "2026.01.05",
      title: "康楚翊在阙佳慧口袋房间发言（1条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言1条（01:00:34–01:00:34），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n01:00:34 康楚翊：【语音 2秒】https://kd48-nosdn.yunxinsvr.com/NDA5MzEwOA==/bmltYV8zMDAzNzMzNDg0OTdfMTc2NzUzODI3NTA1NF9iMjZhMDE3OS02NjBiLTRmMzUtYjJlZS04ZDFjNGQyODU0NmE=",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.01.06",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（23:35:22–23:36:03），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n23:35:22 康楚翊：我第一次见到\n23:35:33 康楚翊：抬头量身高的人\n23:35:50 阙佳慧：回复楚门之神康楚翊「抬头量身高的人」：去去去\n23:36:03 康楚翊：脖子伸出二里地了拍了一张",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.01.09",
      title: "康楚翊在阙佳慧口袋房间发言（7条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言7条（23:55:07–23:56:31），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n23:55:07 康楚翊：我都讲了！\n23:55:11 康楚翊：咋不记得\n23:55:25 康楚翊：李敖前女友把她痘扣了！\n23:56:15 康楚翊：回复慕晚皖qaq「！我刚跟李熬说可以让qjh问你你怎么就来了」：因为她刚问完我\n23:56:20 康楚翊：她在回翻牌\n23:56:22 康楚翊：笑炸了\n23:56:31 康楚翊：她现在已经笑炸了",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.01.10",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（00:01:51–00:02:06），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n00:01:51 康楚翊：唉\n00:01:58 康楚翊：都对李敖差点吧！\n00:02:06 康楚翊：这样就有奔驰开了！\n00:08:32 阙佳慧：回复楚门之神康楚翊「这样就有奔驰开了！」：先接奔驰",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.01.13",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（02:09:27–02:09:35），以下为全部发言原文；阙佳慧直接回复康楚翊的1条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n02:09:27 康楚翊：这拍的什么东西\n02:09:30 康楚翊：裤头呢\n02:09:35 康楚翊：哭头呢\n02:16:40 阙佳慧：回复楚门之神康楚翊「裤头呢」：什么裤头",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.02.09",
      title: "分手前最后一场直播",
      desc: "新春公演结束后的直播，也是分手前最后一场直播：两人同桌吃饭，创造“我感觉你没有什么缺点”名场面；老康点了一杯喝的，老灰说我也想喝，老康说“你喝我的不就好了”，两人喝同一杯饮料，老灰给老康夹肉吃；不出意外是她俩最后一次可以坐在对方旁边吃饭。",
      view: "both",
      tags: ["直播", "同桌吃饭"],
      link: "https://www.douban.com/group/topic/505392855/"
    },
    {
      date: "2026.02.10",
      title: "康楚翊在阙佳慧口袋房间发言（3条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言3条（21:01:15–21:01:22），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n21:01:15 康楚翊：咋你不回我\n21:01:20 康楚翊：还盗我图\n21:01:22 康楚翊：何意味",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.02.12",
      title: "康楚翊在阙佳慧口袋房间发言（10条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言10条（21:05:16–21:06:18），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n21:05:16 康楚翊：哇\n21:05:18 康楚翊：一个鸡腿\n21:05:31 康楚翊：啥意思\n21:05:43 康楚翊：qjh给我发个\n21:05:46 康楚翊：你啥意思\n21:05:49 康楚翊：可以\n21:05:52 康楚翊：那也太多了\n21:06:10 康楚翊：我去\n21:06:16 康楚翊：1个鸡腿也没有\n21:06:18 康楚翊：啥意思呢",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.02.14",
      title: "情人节大卖 · 发合照",
      desc: "情人节大卖，两人发合照。在口袋空间互发鸡腿红包：阙佳慧在康楚翊的口袋房间发 8888，康楚翊在阙佳慧的房间发 10013。前一天 2 月 13 日也发过红包。",
      view: "both",
      tags: ["情人节", "合照", "红包"],
      link: ""
    },
    {
      date: "2026.02.14",
      title: "康楚翊在阙佳慧口袋房间发言（9条）",
      desc: "康楚翊当天在阙佳慧口袋房间共发言9条（22:41:23–22:42:35），以下为全部发言原文；阙佳慧直接回复康楚翊的0条一并按时间插入。来源：阙佳慧口袋房间导出记录（2026-12-18导出）。\n22:41:23 康楚翊：【红包】好运都给你\n22:41:32 康楚翊：发错了\n22:41:34 康楚翊：等下\n22:42:11 康楚翊：【红包】好运都给你\n22:42:17 康楚翊：不是\n22:42:24 康楚翊：这个有点容易弄错\n22:42:27 康楚翊：界面\n22:42:29 康楚翊：有点\n22:42:35 康楚翊：难搞【坏笑】",
      view: "both",
      tags: ["口袋房间", "康楚翊发言", "阙佳慧房间"],
      link: ""
    },
    {
      date: "2026.02.15",
      title: "康楚翊口袋取关阙佳慧，随后又重新关注",
      desc: "康楚翊在口袋取关阙佳慧，不久后又重新关注。",
      view: "kang",
      tags: ["口袋空间", "取关", "康楚翊"],
      link: ""
    },
    {
      date: "2026.02.15",
      title: "康楚翊关房间，在口袋房间发文",
      desc: "康楚翊关闭房间，并在口袋房间发文：\n「我真的恨你们这些挑拨离间的」\n「我真的恨死你们了」\n「生日直播的时候因为我和那位粉丝送了一样的礼物就破防骂我」",
      view: "kang",
      tags: ["口袋空间", "关房间", "康楚翊"],
      link: "",
      image: "assets/img/timeline-20260215-kang-room.jpg",
      imageCaption: "口袋房间发文截图"
    },
    {
      date: "2026.02.16",
      title: "阙佳慧发文回应",
      desc: "阙佳慧发文回应 14 日以来的风波：称与康楚翊的事已私下解决，原因是双方对事情见解看法不同，并向受影响的人致歉。承认对 14 日的事考虑不周，也因没处理好朋友和粉丝之间的关系、部分粉丝对康楚翊有言行冒犯，向康楚翊本人道歉。表示不会再因照顾谁的体面而忍耐，若再发生类似事情会直接点名挂黑。随后在口袋房间发言：希望以全新状态与大家见面，称 2026 对自己很差，希望大家尊重和理解她的想法、多听她说的话，会带着坚定的想法继续走下去。",
      view: "que",
      tags: ["发文回应", "口袋房间", "阙佳慧"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260216-que-statement.png", caption: "发文回应全文" },
        { src: "assets/img/timeline-20260216-que-room-1.png", caption: "口袋房间发言（一）" },
        { src: "assets/img/timeline-20260216-que-room-2.png", caption: "口袋房间发言（二）" }
      ]
    },
    {
      date: "2026.02.22",
      title: "康楚翊发文回应",
      desc: "康楚翊发文回应 16 日以来的风波：称以后不会在任何关系里让自己卑微，自己认为的忍让换来的却是被伤害、被骂幼稚，到最后伤害她的人还想让她先做坏人。表示没有收到对方的道歉，受到的伤害也没有最终解释，不想再忍受、也不想再卑微地祈求，直言「私下没有解决」「我的委屈是可以被视之不见的」；强调没有冲动，是为自己发声，也是双方协商后的结果，积压这些情绪已经很久。凌晨 2:15 又在口袋房间补充：所说的「没有道歉」不是指对方没替粉丝道歉，而是指没有因不作为对她造成的伤害道歉；粉丝对她做的事是粉丝的事，对方对她造成的伤害另论。",
      view: "kang",
      tags: ["发文回应", "口袋房间", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-statement-1.jpg", caption: "发文回应" },
        { src: "assets/img/timeline-20260222-kang-statement-2.png", caption: "口袋房间补充发言（凌晨 2:15）" }
      ]
    },
    {
      date: "2026.02.22 02:26",
      title: "阙佳慧小号发文",
      desc: "阙佳慧用小号发文（发布于四川）：不说不等于不存在，自己的情绪和委屈同样重要，受到的伤害不会因为没说就不是伤害；为自己说话不是错，对自己好也不是错，爱人先爱己；请以理智的态度和我沟通。并补充：两个人都有错的事情没必要争论谁对谁错，没意义，望周知。",
      view: "que",
      tags: ["小号发文", "阙佳慧"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-que-alt.png", caption: "小号发文截图" }
      ]
    },
    {
      date: "2026.02.22 02:49",
      title: "康楚翊小号发文",
      desc: "康楚翊用小号发文（发布于山西）：回应对方「爱人先爱己」的说法，称自己的爱在对方那里就是可以随时被抛弃；质疑对方要求尊重却从未尊重过自己——明知她有精神基础病还伤害她、吵架时说她是神经病、把她最不堪的一面说给别人听、把朋友带回房间说「我要去死 我不要了 我要不起了」。反驳「委屈同等重要」的说法，称每次自己说明受的委屈更多时都被反驳。指责对方遇到问题就逃避：自己因她被骂在房间里哭时不管，仅有的几次维护都是逼出来的，冷漠看着她发疯难过还说「你能不能冷静点」，对她伸出的求助双手视而不见，事后只说「我不是说了吗 还要我怎么样」。自认「我是坏人」，反思台上台下分清楚是自己没做到、不因粉丝影响关系对方没做到，最后说「累了 也够了」。",
      view: "kang",
      tags: ["小号发文", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-alt.png", caption: "小号发文截图" }
      ]
    },
    {
      date: "2026.02.22 02:56",
      title: "康楚翊小号发文（续）",
      desc: "康楚翊小号继续发文（发布于山西）：称至今仍被认为不理智、幼稚，自己忍了那么多，只是没办法再欺骗自己；不明白为什么模棱两可的态度才算成熟，认真思考为自己反击的人反而被说幼稚，反问「那被伤害的我呢 是活该吗」。表示不要再被 pua、别想评价她——不在事件里的人感受不到痛苦，直言「我真的累了」。",
      view: "kang",
      tags: ["小号发文", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-alt-2.png", caption: "小号发文截图（02:56）" }
      ]
    },
    {
      date: "2026.02.22 03:09",
      title: "康楚翊小号在微博下评论",
      desc: "康楚翊用小号在自己微博下评论（发布于山西）：「我再说一遍 我就是不想伤害我自己了 我的身体状况也没办法承受了 别绑架我」。配图为受伤手指的照片。",
      view: "kang",
      tags: ["小号发文", "微博评论", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-comment-0309.png", caption: "微博评论截图（03:09）" }
      ]
    },
    {
      date: "2026.02.22 03:16",
      title: "康楚翊小号在微博下评论",
      desc: "康楚翊用小号在自己微博下评论（发布于山西）：「是我想先撕的 我被你逼得没有办法了 你也同意了」。配图为聊天记录截图——「别留了」「我不爱你了」「快撕好吗」，以及两人合照。",
      view: "kang",
      tags: ["小号发文", "微博评论", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-comment-photo.png", caption: "两人合照" },
        { src: "assets/img/timeline-20260222-kang-comment-text.png", caption: "微博评论与聊天记录截图（03:16）" }
      ]
    },
    {
      date: "2026.02.22 03:20",
      title: "阙佳慧小号发博与评论回应",
      desc: "阙佳慧用小号（小灰小灰灰灰灰-）发博「等着」，并在自己微博下连续评论回应（发布于四川，03:20–03:24）：「既然我想要的体面得不到那就算了」「从头到尾我没想过下场对你说什么做什么 连我发的声明也是在给你体面」「我得到了什么？」「你想过其他人吗」「那就一条一条来吧❤️」。",
      view: "que",
      tags: ["小号发文", "微博评论", "阙佳慧"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-que-reply-main.png", caption: "小号主博与评论截图（03:20 / 03:21）" },
        { src: "assets/img/timeline-20260222-que-reply-1.png", caption: "评论截图（03:20）" },
        { src: "assets/img/timeline-20260222-que-reply-2.png", caption: "评论截图（03:23 / 03:24）" }
      ]
    },
    {
      date: "2026.02.22 03:25",
      title: "康楚翊小号发博与评论回应",
      desc: "康楚翊用小号发博（发布于山西，03:25）：「睡了 / 我言尽于此 / 骂我你赚不到钱🐶」。随后在评论区回应（03:31–03:32）：「那我又得到了什么呢 不想说了」「谁要你的体面 之前和你一起的时候你就体面 体面你粉丝让我委屈 我不理解 我真的不理解 你的体面只存在于大家面前 不是我这里 我是为了体面受伤害的人」。03:55 又连发两条：「真的真的睡了 我看谁假寐」「最最最后说一句 我从来没有因为任何人产生放弃你的想法 出道这么久也没舍得让任何人说你一句 到最后我还在祈求 我尊重明白你更看重事业 但是你食言了 不过这件事情上是我太幼稚 晚安哈」。",
      view: "kang",
      tags: ["小号发文", "微博评论", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260222-kang-reply-main.png", caption: "小号主博截图（03:25）" },
        { src: "assets/img/timeline-20260222-kang-reply-comments.png", caption: "评论区回应截图（03:31 / 03:32）" },
        { src: "assets/img/timeline-20260222-kang-reply-0355-1.png", caption: "评论截图（03:55）" },
        { src: "assets/img/timeline-20260222-kang-reply-0355-2.png", caption: "评论截图（03:55，最最最后说一句）" }
      ]
    },
    {
      date: "2026.03.17",
      title: "阙口袋说要连夜搬房间",
      desc: "3 月 17 日 22 点多，阙佳慧在口袋说要连夜搬房间；过完年就该搬，拖到 3 月 17 日深夜才搬。证据在原帖第 1 页评论约第 75 条。",
      view: "que",
      tags: ["口袋房间", "搬房间"],
      link: "https://www.douban.com/group/topic/481249638/"
    },
    {
      date: "2026.03.18 00:36:50",
      title: "双方互取关房间",
      desc: "状态消息：康楚翊取关了阙佳慧的房间（00:36:50）；约 25 分钟后，阙佳慧也取关了康楚翊的房间（01:01:55）。",
      view: "both",
      tags: ["取关房间", "康楚翊", "阙佳慧"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260318-unfollow-kang.png", caption: "康楚翊取关阙佳慧房间（00:36:50）" },
        { src: "assets/img/timeline-20260318-unfollow-que.png", caption: "阙佳慧取关康楚翊房间（01:01:55）" }
      ]
    },
    {
      date: "2026.03.18 01:08",
      title: "康楚翊口袋房间发言",
      desc: "凌晨 01:08 前后，康楚翊在口袋房间连续发言：「我就一句话 我要对伤害我的人感恩戴德吗」「和某地偶说我要zc的时候不是你了🙂」，并附手臂照片称「无zc痕迹」；随后又说「我好想看看你那天一条一条说是要说什么呢」「我好想看看你要怎么伤害我 你才满意」。",
      view: "kang",
      tags: ["口袋房间", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260318-kang-room-1.jpg", caption: "口袋房间发言截图（01:08）" },
        { src: "assets/img/timeline-20260318-kang-room-2.png", caption: "口袋房间发言截图（续）" }
      ]
    },
    {
      date: "2026.03.18 01:33",
      title: "康楚翊小号连续发文回应",
      desc: "康楚翊用小号在微博连续发文（发布于上海，01:33–01:57）：称「就是想把长久以来收到的伤害说清楚」，强调就事论事不带任何感情色彩，否认 zc（「我最后说一次 我没有 zc」），反驳被安上「青春疼痛文学小女孩人设」。指对方和别人说自己的隐私（且不属实）、朋友管不住嘴、伤害了她转头不认；列举出道一年以来被对方粉丝握手队列翻白眼、车窗拍照、叫她滚、跳她击掌、线下贴脸造谣，质问对方是否在乎过。称想解决问题却得到回避和删除，长久以来的精神困扰让她没办法了；附聊天截图「没话和你讲」「凭什么就这样」「你理亏你就这样了？」。又说「不需要任何人的心疼」，指责对方默许粉丝攻击、总用事业理由搪塞、不作为令她痛苦；澄清不是把对方和粉丝混为一谈，提到粉丝开小号发来录音、她没敢听完、因害怕而删除；强调「这里说的提也不是提分手什么的 别乱猜」；反问换成任何队友被这样冒犯正主是否该下场解决、是否因为是 cp 就可以不被当成正常人对待；最后说不需要任何舆论偏向，只是把长久以来受到的屈辱说出来，不是撕，借这个机会说明自己不是奇怪的人。",
      view: "kang",
      tags: ["小号发文", "微博", "康楚翊"],
      link: "",
      images: [
        { src: "assets/img/timeline-20260318-kang-long-01.png", caption: "小号发文截图（01:33，附聊天记录）" },
        { src: "assets/img/timeline-20260318-kang-long-02.png", caption: "小号发文截图（01:33）" },
        { src: "assets/img/timeline-20260318-kang-long-03.png", caption: "小号发文截图（01:39，否认 zc）" },
        { src: "assets/img/timeline-20260318-kang-long-04.png", caption: "小号发文截图（01:37）" },
        { src: "assets/img/timeline-20260318-kang-long-05.png", caption: "小号发文截图（01:44）" },
        { src: "assets/img/timeline-20260318-kang-long-06.png", caption: "聊天记录截图（01:44 附）" },
        { src: "assets/img/timeline-20260318-kang-long-07.png", caption: "小号发文截图（01:45）" },
        { src: "assets/img/timeline-20260318-kang-long-08.png", caption: "小号发文截图（01:46）" },
        { src: "assets/img/timeline-20260318-kang-long-09.png", caption: "小号发文截图（01:53）" },
        { src: "assets/img/timeline-20260318-kang-long-10.png", caption: "小号发文截图（01:56）" },
        { src: "assets/img/timeline-20260318-kang-long-11.png", caption: "小号发文截图（01:54）" },
        { src: "assets/img/timeline-20260318-kang-long-12.png", caption: "小号发文截图（01:57）" }
      ]
    },
    {
      date: "2026.03.21",
      title: "广巡：老灰染红发、双双搬离房间",
      desc: "3 月 21 日广巡，老灰把头发染成红色；两人双双搬离房间，却买了同一种床单，“她们铺好了床单，然后老康在床单上爆出了著名的[床照]”；“离婚分割财产却忘了一起躺过的床单”，老阙看完连夜换床单。",
      view: "both",
      tags: ["广巡", "染发", "床单"],
      link: "https://www.douban.com/group/topic/481640153/",
      images: [
        { src: "assets/img/timeline-20260321-redhair-1.jpg", caption: "长红发女孩视频截图：黑单肩上衣，背景写满签名的白板" },
        { src: "assets/img/timeline-20260321-redhair-2.jpg", caption: "四帧拼图：“我最希望我最想让她染那种紫红色的头发”" },
      ],
    },
    {
      date: "2026.03.28",
      title: "mc4：一个人能爱我一次就能爱我第二次",
      desc: "3 月 28 日 mc4 上，老康说出“一个人能爱我一次就能爱我第二次”。证据在原帖第 4 条评论下的楼中楼回复里。",
      view: "kang",
      tags: ["MC", "康楚翊"],
      link: "https://www.douban.com/group/topic/500907665/"
    },
    {
      date: "2026.04.07",
      title: "老灰回应、qjh 切割 cpf",
      desc: "4 月 7 日凌晨，老灰回应，引用名言“不说不代表不存在”，两人隔空互甩名言金句；同一天 qjh 切割 cpf：吵架期间 qjh 粉丝建立水泥唯超话带 cpf 下场，cpf 找 qjh 沟通希望挂黑骂 kcy 的粉丝无果，qjh 表示 cpf 歪屁股、kcy 不在意她，拒绝切割，并在房间为自己的粉丝说话、切割发卖 cpf。",
      view: "que",
      tags: ["回应", "切割 cpf"],
      link: "https://www.douban.com/group/topic/483325467/",
      images: [
        { src: "assets/img/timeline-20260407-response-1.jpg", caption: "阙佳慧口袋房间截图（00:41）前半段" },
        { src: "assets/img/timeline-20260407-response-2.jpg", caption: "阙佳慧口袋房间截图（00:41）后半段" },
      ],
    },
    {
      date: "2026.10.02",
      title: "小号互取关",
      desc: "10 月 2 日下午到 10 月 3 日早上，两人小号互取关；10 月 2 日老康删了一条老灰躺她后面的抖音，直播说“头号新闻的一切都不想要再回去了”；10 月 3 日 22:30 截图时合照还在，10 月 4 日已删。",
      view: "both",
      tags: ["取关", "小号"],
      link: "https://www.douban.com/group/topic/501527363/",
      images: [
        { src: "assets/img/timeline-20261002-unfollow-1.jpg", caption: "云握排队截图：康楚翊队列 71 人，阙佳慧 49 人" },
      ],
    },
    {
      date: "2026.10.12",
      title: "老灰生日直播：分蛋糕给前妻？（存疑）",
      desc: "10 月 12 日晚老灰 22 岁生日直播，有人听到“分蛋糕给前妻”，但存疑：也有人听成黄紫怡，还有人说那个人说的是 lt，发音到底指谁没有定论；10 月 14 日老康电台说她晚上只吃了老龚点的水果，被当成暗戳戳澄清；同一时期老康刚切完息肉住院。楼主后来在评论里说其实是听错了，根本没有这件事。",
      view: "que",
      tags: ["生日直播", "存疑"],
      link: "https://www.douban.com/group/topic/502370998/",
      video: ["https://www.bilibili.com/video/BV1egp16kEu3/", "https://douc.cc/hbV45"],
    },
    {
      date: "2026.10.20",
      title: "老灰口袋为前妻发声",
      desc: "10 月 20 日晚，老灰在口袋为前妻发声：“老灰郑重声明！前妻老康不丑！”",
      view: "que",
      tags: ["口袋房间", "阙佳慧"],
      link: "https://www.douban.com/group/topic/503119968/",
      images: [
        { src: "assets/img/timeline-20261020-speakup-1.jpg", caption: "阙佳慧口袋房间截图" },
      ],
    },
    {
      date: "2026.11.02",
      title: "两人发口袋发言只差一分钟",
      desc: "11 月 2 日 16:17 左右，两人发口袋发言甚至只差一分钟。",
      view: "both",
      tags: ["口袋房间", "共脑"],
      link: "https://www.douban.com/group/topic/504390970/",
      images: [
        { src: "assets/img/timeline-20261102-pocket-1.jpg", caption: "康楚翊口袋房间截图（16:17）：“我画地为牢”" },
        { src: "assets/img/timeline-20261102-pocket-2.jpg", caption: "阙佳慧口袋房间截图（16:16）：“太好磕了”" },
      ],
    },
    {
      date: "2026.11.22",
      title: "公演：老康今日之星，老灰下台",
      desc: "11 月 22 日公演，老康是今日之星；今日之星一公布老灰就下台，15 人合唱时老灰不在，谢幕时老灰才走上来；老康谢幕时问“离场之人回来没”。",
      view: "both",
      tags: ["公演", "今日之星"],
      link: "https://www.douban.com/group/topic/506455839/"
    },
    {
      date: "2026.11.25",
      title: "康 19 岁生日直播、老灰半夜开电台",
      desc: "11 月 25 日凌晨，康 19 岁生日直播，称想让 18 岁快点过去、人生中最糟糕的 18 岁；老灰半夜十二点开电台，“前妻直播，我开电台”，“为了证明没和前妻一起过生日，半夜十二点开电台也挺浪漫的”；这是两人两次生日都搞出的蛋糕误会（老灰 10 月生日、老康 11 月生日）。",
      view: "both",
      tags: ["生日", "直播", "电台"],
      link: "https://www.douban.com/group/topic/506717499/"
    },
    {
      date: "2026.12.02",
      title: "小舰公演同台同框、两人开麦",
      desc: "12 月 2 日晚小舰公演，两人同台同框，只有两口子开麦，像合唱、二重唱，“两口子天天都在开麦比赛”“把公演当成 KTV 唱了”。",
      view: "both",
      tags: ["公演", "同台"],
      link: "https://www.douban.com/group/topic/507514621/"
    },
    {
      date: "2026.12.03",
      title: "扎伤共感：一个被扎，另一个出现伤口",
      desc: "“不是，你们真共享一个身体啊”：一个被扎，另一个莫名其妙出现伤口；评论调侃“分手的时候 kcy 在 qjh 身上下了共感身体咒”，还和《九号房间》的共感设定对上了；同一时期口袋房间多次同时共脑（12 月 2 日、3 日）。",
      view: "both",
      tags: ["共感", "共享身体"],
      link: "https://www.douban.com/group/topic/507568630/",
      images: [
        { src: "assets/img/timeline-20261203-empathy-1.jpg", caption: "康楚翊口袋房间截图（00:42）：手指扎破流血" },
        { src: "assets/img/timeline-20261203-empathy-2.jpg", caption: "阙佳慧口袋房间截图（12:50）：“手上又莫名其妙多两个口子”" },
      ],
    },
    {
      date: "2026.12.04",
      title: "情侣裤照片出图",
      desc: "12 月 3 日推上讨论情侣装，12 月 4 日照片出图：两人裤子鞋子很像，评论纠正不是同一条裤子，是“急急忙忙睡完穿错了”“两人没睡醒起来穿错对方衣服了”，也可能是共用衣柜或以前一块买的。",
      view: "both",
      tags: ["情侣裤", "穿错"],
      link: "https://www.douban.com/group/topic/507723862/",
      images: [
        { src: "assets/img/timeline-20261204-pants-1.jpg", caption: "B 站直播截图：两人躺地板抬腿对比裤子" },
        { src: "assets/img/timeline-20261204-pants-2.jpg", caption: "红发黑上衣黄色手机壳自拍近照" },
        { src: "assets/img/timeline-20261204-pants-3.jpg", caption: "第一视角拍自己穿破洞牛仔裤的双腿，手拿柚子乌龙饮料" },
        { src: "assets/img/timeline-20261204-pants-4.jpg", caption: "戴黑色 FILA 鸭舌帽、穿破洞阔腿牛仔裤蹲着举手机挡脸自拍" },
        { src: "assets/img/timeline-20261204-pants-5.jpg", caption: "全身镜面自拍：黑毛线帽、黑上衣红十字、破洞阔腿牛仔裤、银色运动鞋" },
      ],
    },
    {
      date: "2026.12.04",
      title: "老哭生日、两人同日发“分手文案”",
      desc: "12 月 4 日是老哭生日，“又是初一（康楚翊）又是老哭生日”，“贴一个今年的幸福的一家三口呀”；同日两人发了相似的“分手文案”，评论称共脑帖多为同一天发生；当晚老灰直播，谈放手与优柔寡断，称“每一次放手都是解脱”。",
      view: "both",
      tags: ["老哭生日", "分手文案", "直播"],
      link: "https://www.douban.com/group/topic/507709099/",
      images: [
        { src: "assets/img/timeline-20261204-laoku-birthday-1.jpg", caption: "阙佳慧口袋房间截图（20:21）：“我们哭哭都要两岁了”" },
      ],
      video: ["https://video.weibo.com/show?fid=1034:5263479427235945", "https://douc.cc/ep0vsa"],
    },
    {
      date: "2026.12.06",
      title: "康直播讲中考卷子事件",
      desc: "12 月 6 日晚，康直播讲中考卷子事件：中考前一天发的复习卷子上面压中了很多中考题，康妈收拾书包把卷子收没了，老康在家崩溃；她觉得自己没被选择，老灰又直接说不爱了；还说不会向父母索要情感支持，把她养大就够了，过年回家都不能哭或者表达委屈。",
      view: "kang",
      tags: ["直播", "康楚翊"],
      link: "https://www.douban.com/group/topic/507939482/"
    },
    {
      date: "2026.12.07",
      title: "大合影“离婚照”",
      desc: "12 月 7 日，“阙翊合影营业”：大合影被称为“qybk 离婚照”（上次是 kiyomi 结婚照）；大合影要先翻牌问、成员同意才拍；照片原主在抖音，之前广巡时两人也合影过。",
      view: "both",
      tags: ["大合影", "合影"],
      link: "https://www.douban.com/group/topic/508042867/",
      images: [
        { src: "assets/img/timeline-20261207-group-1.jpg", caption: "SNH48 剧场幕布前大合影" },
        { src: "assets/img/timeline-20261207-group-2.jpg", caption: "“Another Season”边框舞台大合影：中间举牌“只要！纯真双人”" },
        { src: "assets/img/timeline-20261207-group-3.jpg", caption: "同场另一张：举牌“只要！纯真双人”" },
      ],
    },
    {
      date: "2026.12.08",
      title: "语音厅相遇",
      desc: "12 月 8 日，两个人在小厨的语音厅相遇，评论确认第二个声音是“真姐姐”；视频 21:52 发帖，22:42 才发出去。",
      view: "both",
      tags: ["语音厅", "相遇"],
      link: "https://www.douban.com/group/topic/508148904/"
    }
  ],

  /* ---------- 物料 ----------
     type: 类型，如 图片 / 视频 / 音频 / 文字
     title / desc / tags / link 同上
  */
  materials: [
    {
      type: "同人文",
      title: "九号房间",
      desc: "发布平台：LOFTER",
      tags: ["自产"],
      link: "https://www.lofter.com/front/blog/collection/share?collectionId=30288186&incantation=hjAds55mo5bJ"
    },
    {
      type: "视频",
      title: "[待补充：物料名称]",
      desc: "[待补充：物料说明]",
      tags: ["待分类"],
      link: ""
    }
  ],

  /* ---------- 人物资料（展示在首页「人设」区块内） ----------
     name / role / desc / facts（可考据事实数组）
     注意：这里放真人资料，创作设定请写在 personas / storySettings
  */
  profiles: [
    {
      name: "阙佳慧",
      role: "[待补充：身份 / 出处]",
      desc: "[待补充：人物简介]",
      facts: [
        "2004 年出生，四川成都人"
      ]
    },
    {
      name: "康楚翊",
      role: "[待补充：身份 / 出处]",
      desc: "[待补充：人物简介]",
      facts: [
        "2007 年出生，山西太原人"
      ]
    }
  ],


  /* ---------- 读信 ----------
     2025.09.06 联合生日公演，两人互相读信
     from / to / date / occasion / context / text（全文，待补）
     全文按 B 站视频 BV1m1HhzBEqW 音频+字幕整理，个别存疑处用［］标出
  */
  letters: [
    {
      from: "阙佳慧",
      to: "康楚翊",
      date: "2025.09.06",
      occasion: "联合生日公演",
      title: "阙佳慧写给康楚翊的信",
      context: "2025 年 9 月 6 日联合生日公演上，阙佳慧读给康楚翊的信。",
      text: "（读信前：两人先争“右脸好看”、站位。阙佳慧说，写这封信的时候，两个人正在面对面抠头，谁也没有写出来，但是她还写出来了，要给自己鼓个掌。）\n\n你好，17 岁的康楚翊，这是写给你的第一封信，不出意外的话，也是你 17 岁的最后一封信。我并不是什么爱煽情的人，所以这一封信，还会变成 17 岁的康楚翊的吐槽大会。\n\n首先我要吐槽，17 岁的康楚翊是全世界最幼稚的小孩。他总是会因为一些特别特别小的事情而闹别扭，一言不合就生气。我们两人日均吵架闹别扭应该有 800 回。\n\n康楚翊不生气挑战，只能维持一天就彻底失败。这个挑战我要声明一下，这个挑战是我们俩真的做过的，就是挑战康楚翊能不能一天不生气。真的，然后过了一个小时我就生气了。（插话：我惹康楚翊生气，仅需 0.01 秒。）\n\n其次，17 岁的康楚翊是世界上话最多的小孩。我自认为我是一个超绝话多之人，在康楚翊这里我要甘拜下风。（对方插话：算了吧，还是我甘拜下风，你也没好哪儿去。）在我晚上说我要睡觉了之后，大概说了这话要一百遍之后，康楚翊还能再滔滔不绝地［再讲］一个小时，一直不停，中间夹杂着一些对世界的看法、对动物的模仿，以及一些文明语言。在你要睡着的时候，还有一些互动环节等你来配合。你不配合的时候，我们康楚翊要准备生气了。大概就是这么一个流程。有时候我就真的感觉，自己像孙悟空一样，就求师父，我说师父别念了，师父别念了。就这样啊，话真的很多。\n\n最后我要说，17 岁的康楚翊，是一个超能力小孩。为什么这么说呢？第一个超能力是超大力，掐我一下，我直接开始［通通通……］，咬我一下更是不得了，感觉像吃人了，就比如刚刚那种变异形态，就这样的，反正特别吓人，感觉有时候还要美国山海经呢（画面字幕如此，疑为口误或 AI 字幕错误）。第三个是超级破坏力，我第一次见到，有人能把铺好的床单直接睡歪掉的，就也不知道怎么睡的，在床上可能就这么扭吧。床单不是正常这么正的吗，它床单是这么斜过来的，铺好了之后，它能把［床单］睡斜过来。（随后又说）超能力是超没耐心，这个就不说了……每次生气都没耐心，这个我就不说了，绝对不是因为我不敢说的。（注：现场她把“超级破坏力”和“超没耐心”都说成了“第三个”，疑似口误/跳号，第二项没有单独命名。）\n\n说了这么多吐槽，其实 17 岁的康楚翊是世界上最成熟的小孩。吵架很多时候其实是关心我、为了我好，偶尔也是无理取闹，但是没关系，所有吵架都不会影响我们的感情。我们都是话特别多的人，每天凑在一起都有说不完的话，躺在床上两个人能从陆地聊到宇宙，意思就是天南海北，不知道在聊些什么的意思。对于一些莫名其妙的东西，我们总是能很快地 get 到对方的意思。力气大，会给我抠易拉罐，睡歪的床会好好地铺回去，虽然没耐心，但是也会骂骂咧咧地等我。生病的时候，也是你一直照顾我。和你相处的时候，似乎你才是姐姐，是照顾人的一方。我们是大小孩和小大孩子组合，也是欢喜冤家，是最了解彼此的人。\n\n好，煽情的话，我要留到后面说，因为还有生公，［这个我］到时候后面再写。现在我想说，17 岁的你是世界上最棒的小孩，小小的你来到这里，辛苦了，小小的你来到这里，有彼此的陪伴才不孤单，以后也一起走下去吧。\n\n好，最后的最后，上面的话，［都］别当真，回去要生气你就等死吧。",
      note: "全文按 B 站视频 BV1m1HhzBEqW（UP 主先过好今天hhh，2025-09-11 上传）音频+画面字幕整理；个别词句听不清或疑为 AI 字幕错误，已用［］标出。"
    },
    {
      from: "康楚翊",
      to: "阙佳慧",
      date: "2025.09.06",
      occasion: "联合生日公演",
      title: "康楚翊写给阙佳慧的信",
      context: "2025 年 9 月 6 日联合生日公演上，康楚翊读给阙佳慧的信。其中一封提到“17 岁给你的最后一封信”，暂未能确认出自哪一封。",
      text: "（阙佳慧读完后两人拥抱，主持人说“我最磕的一对”。康楚翊说“一会儿我也要骂你呢”，“你准备个盆接着一下吧”，随后开始读第二封。）\n\n你好，小灰灰，这是第一次给你写信。其实真到了这个时候，我还真的不知道该给你写点什么，那就简单说一点。剩下的留到等你自己的生公再和你说吧。\n\n怎么说呢，遇到你是非常开心的事情。在来到这里之前，我从来没有想过，会找到一个灵魂这么相契合的人，有的时候总让我恍神，是不是上辈子我们是真正的姐妹。两个人总有一些奇奇怪怪的默契，就像我现在在给你写这封信的时候，现在是凌晨五点，我感觉背后一凉，于是我试探性开口：你还醒着吗？没睡呢。你不会在想怎么写信吗？我去，你怎么知道。好吧，因为我也在想怎么写信。好吧，其实我们三点就说好了晚安的，结果又笑了二十分钟，没有睡觉。\n\n不过有的时候，我又觉得你是一个很无法让我理解的人，总是惹得我生气很久，但你给出的理由，让我觉得很有道理，又没有办法跟你生气。就像你上次趁我不在家，把我的隐形眼镜护理液全都混进了你的起泡胶里，你还给我炫耀你的起泡胶，加上我的隐形眼镜护理液成型得非常快。（对方插话：并没有，你的隐形眼镜护理液没有用，我后面拿肥皂水弄的。）因为我一直只用那个牌子的护理液，而且是最后一瓶的最后一点点，你全都混进去了。主要是最让我生气的是，你用的起泡胶还是我给你买的。好吧，我发火了整整一分钟，你突然开口：不知者无罪哈，反正这瓶量最少我就用这个了，不然以后我们两个就分开用。（插话：你要只发火了一分钟……我发火了一个小时还不行。好吧，你说多少就多少，因为我忘记了，我来得快去得也快。）然后呢，我感觉你说得很有道理，但是我思考了半天还是很生气。不过没关系，我总会原谅你的调皮任性。\n\n但你也总会为我考虑一切。你会因为我生病时刻陪在我身边照顾我，会因为我爱吃烤肉而放弃你想吃的寿司。我学舞学得慢，你就陪我一起练到凌晨。你还会在我最难受的时候，给我最及时的安慰。记得有一天晚上，我突然觉得非常非常的难过，因为我觉得不明白，为什么我明明还没准备好长大，一些人就用一些成年人的眼光来批判我、看待我，总觉得我做得不够好。但是你和我说，是因为你什么事情都做得很完美，所以没有人把你当成一个小孩。没关系，你真的超级超级棒。好吧，虽然不想承认，但是这句话让我记了非常非常久。\n\n你总是包容我的小脾气，久而久之，我也学会了照顾关于你的一切。奶茶爱喝少冰七分糖，一点点一定要点五分糖，最爱喝瑞幸的葡萄柠檬茶，不喜欢吃葱和香菜，所以每次点外卖，我都去掉这些。你记性很差，总是忘记自己的东西放在哪里，所以出门之前，我会帮你收拾好你需要的一切东西。\n\n所以我有的时候觉得，你有一句话说得很对：我们除了对方，还有谁可以在最难受的时候互相照顾、互相倾诉呢？我们一定是彼此永远的最佳拍档吧。我知道有很多人一直想看我们 be，想看我们［大吵/分开］，虽然我不明白这些人是什么心理，但是我想说，想看到这个剧情的人，你们这辈子都看不到咯，［等死吧］，我会［一直］缠着你永远的。\n\n前段时间，你总说《双生花》这首歌很适合我们，我用这段歌词来形容我们的关系：（歌词第一句听感不清，疑为“人嘛，或许……”），相互嫌弃一下，要好过犯了错都不说吧。有时候庆幸你在身边，随心而动就是说我嘛，而你稳重不慌张，天使魔鬼一体的双生花。而我们呀，就是这个样，其实还好吧，虽然有点点怪咖，但欢喜冤家这设定很有趣呀。（信中唱《双生花》那一段，她现场承认“因为我根本就没学，我直接截图复制展示”。）\n\n好了，就说到这里了，因为我们以后还有很多很多次读信的机会，等到你的生公再说。最后我想说，遇到你是非常非常幸福的事情，未来的路我们也一起一直走下去吧，永远都不要分开呀，永远都不要分开呀。",
      note: "全文按 B 站视频 BV1m1HhzBEqW（UP 主先过好今天hhh，2025-09-11 上传）音频+画面字幕整理；个别词句听不清或疑为 AI 字幕错误，已用［］标出。"
    }
  ],

  /* ---------- 灵感 ----------
     title: 灵感标题
     desc: 灵感内容（支持 \n 换行）
     tags: 标签数组，用于筛选
     link: 相关链接，可为空 ""
  */
  inspirations: [
    {
      title: "[待补充：灵感标题]",
      desc: "[待补充：想到的场景 / 台词 / 梗，随手写下来就行]",
      tags: ["待分类"],
      link: ""
    },
    {
      title: "[待补充：灵感标题]",
      desc: "[待补充：灵感内容]",
      tags: ["待分类"],
      link: ""
    }
  ]
};
