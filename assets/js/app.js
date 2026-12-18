/* ============================================================
   阙翊不可被告资料 · 渲染与交互
   一般不需要改这个文件，内容都在 data.js
   ============================================================ */

(function () {
  "use strict";

  var D = window.SITE_DATA;
  if (!D) {
    document.body.innerHTML =
      '<p style="padding:2rem;color:#fde68a;text-align:center">数据文件未加载，请检查 assets/js/data.js 是否正确引入。</p>';
    return;
  }

  var page = document.body.dataset.page || "personas";
  var base = document.body.dataset.base || "";
  var app = document.getElementById("app");

  /* ---------- 工具函数 ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // 把 [xxx] 变成黄色高亮，把 \n 变成换行
  function fmt(value) {
    return esc(value)
      .replace(/【语音 (\d+)秒】(https?:\/\/[^\s<]+)/g,
        '<span class="voice-msg">语音$1秒 <audio controls preload="none" src="$2"></audio></span>')
      .replace(/【表情图】(https?:\/\/[^\s<]+)/g,
        '<img class="expr-img" src="$1" alt="表情图" loading="lazy">')
      .replace(/【图片】(https?:\/\/[^\s<]+)/g,
        '<a href="$1" target="_blank" rel="noopener noreferrer"><img class="room-img" src="$1" alt="图片" loading="lazy"></a>')
      .replace(/【视频 (\d+)秒】(https?:\/\/[^\s<]+)/g,
        '<span class="voice-msg">视频$1秒 <video class="room-video" controls preload="none" src="$2"></video></span>')
      .replace(/\[([^\]]+)\]/g, '<span class="todo">[$1]</span>')
      .replace(/\n/g, "<br>");
  }

  function linkHtml(url, label) {
    if (!url) return "";
    return '<a class="item-card__link" href="' + esc(url) +
      '" target="_blank" rel="noopener noreferrer">' + esc(label || "查看原文") + " ↗</a>";
  }

  // 视频：B 站直接嵌播放器，抖音 / 微博给直达链接；支持单个 URL 或数组
  function videoHtml(video) {
    if (!video) return "";
    var list = Array.isArray(video) ? video : [video];
    return list.map(function (url) {
      if (!url) return "";
      var m = String(url).match(/BV[0-9A-Za-z]{10}/);
      if (m) {
        return '<div class="timeline-video" style="position:relative;width:100%;padding-top:56.25%;margin:0.75rem 0;">' +
          '<iframe style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" ' +
          'src="https://player.bilibili.com/player.html?bvid=' + m[0] +
          '&page=1&high_quality=1&danmaku=0" scrolling="no" frameborder="no" ' +
          'allowfullscreen="true"></iframe></div>' +
          linkHtml(url, "在 B 站观看");
      }
      return linkHtml(url, "观看视频");
    }).join("");
  }

  function tagsHtml(tags, view) {
    if (!tags || !tags.length) return "";
    var cls = view ? " tag tag--" + esc(view) : " tag";
    return '<div class="timeline-meta">' + tags.map(function (t) {
      return '<span class="' + cls + '">' + esc(t) + "</span>";
    }).join("") + "</div>";
  }

  function listHtml(items) {
    if (!items || !items.length) return "";
    return '<ul class="fact-list">' + items.map(function (i) {
      return "<li>" + fmt(i) + "</li>";
    }).join("") + "</ul>";
  }

  // 时间线配图：兼容单张 image + imageCaption，也支持多张 images 数组
  function timelineFigures(item) {
    function figure(src, caption) {
      if (!src) return "";
      return '<figure class="timeline-figure"><img src="' + base + esc(src) +
        '" alt="' + esc(caption || item.title) + '" loading="lazy">' +
        (caption ? "<figcaption>" + esc(caption) + "</figcaption>" : "") +
        "</figure>";
    }
    if (item.images && item.images.length) {
      return item.images.map(function (img) {
        if (typeof img === "string") return figure(img, "");
        return figure(img.src, img.caption);
      }).join("");
    }
    return figure(item.image, item.imageCaption);
  }

  /* ---------- 导航与页脚 ---------- */

  var NAV = [
    { key: "personas", label: "人设", href: "index.html" },
    { key: "timeline", label: "时间线", href: "page/Timeline.html" },
    { key: "letters", label: "读信", href: "page/Letters.html" },
    { key: "materials", label: "物料", href: "page/Materials.html" },
    { key: "settings", label: "同人文设定", href: "page/StorySettings.html" },
    { key: "framework", label: "构思框架", href: "page/StoryFramework.html" },
    { key: "inspiration", label: "灵感", href: "page/Inspiration.html" }
  ];

  function renderNav() {
    var nav = document.getElementById("bottomNav");
    if (!nav) return;
    nav.innerHTML = '<ul class="nav-list">' + NAV.map(function (item) {
      var active = item.key === page ? " active" : "";
      return '<li><a class="nav-link' + active + '" href="' + base + item.href +
        '">' + esc(item.label) + "</a></li>";
    }).join("") + "</ul>";
  }

  function renderFooter() {
    var footer = document.getElementById("siteFooter");
    if (!footer) return;
    footer.innerHTML = fmt(D.site.footerNote);
  }

  /* ---------- 页面：人设（首页） ---------- */

  function renderPersonas() {
    var hero = D.site.heroImage
      ? '<img class="hero-image" src="' + base + esc(D.site.heroImage) + '" alt="' +
        esc(D.site.heroCaption || "") + '">'
      : '<div class="hero-banner">' +
        '<h1 class="hero-banner__title">' + esc(D.site.title) + "</h1>" +
        '<div class="hero-banner__sub">QUEYI BUKE · DEFENSE FILES</div>' +
        "</div>";

    var cards = (D.personas || []).map(function (p) {
      var traits = (p.traits || []).map(function (t) {
        return '<span class="trait">' + esc(t) + "</span>";
      }).join("");

      return '<article class="persona-card">' +
        '<div class="persona-card__head">' +
        '<h3 class="persona-card__name">' + esc(p.name) + "</h3>" +
        '<span class="persona-card__alias">' + fmt(p.alias) + "</span>" +
        "</div>" +
        '<div class="persona-card__role">' + fmt(p.role) + "</div>" +
        '<p class="persona-card__desc">' + fmt(p.desc) + "</p>" +
        (traits ? '<div class="trait-list">' + traits + "</div>" : "") +
        listHtml(p.details) +
        "</article>";
    }).join("");

    var profileCards = (D.profiles || []).map(function (p) {
      return '<article class="profile-card">' +
        '<h3 class="profile-card__name">' + esc(p.name) + "</h3>" +
        '<div class="profile-card__role">' + fmt(p.role) + "</div>" +
        '<p class="profile-card__desc">' + fmt(p.desc) + "</p>" +
        listHtml(p.facts) +
        "</article>";
    }).join("");

    return hero +
      '<div class="content-wrap"><div class="stack">' +
      '<div class="content-card">' +
      '<p class="prose" style="text-align:center">' + fmt(D.site.tagline) + "</p>" +
      "</div>" +
      '<h2 class="section-title">人设</h2>' +
      '<div class="stack">' + cards + "</div>" +
      (profileCards
        ? '<div class="card-grid">' + profileCards + "</div>"
        : "") +
      "</div></div>";
  }

  /* ---------- 页面：时间线（搜索 + 视角切换） ---------- */

  var timelineState = { view: "all", query: "" };

  function renderTimeline() {
    var views = [
      { key: "all", label: "全部" },
      { key: "both", label: "双人" },
      { key: "que", label: "阙视角" },
      { key: "kang", label: "康视角" }
    ];

    return '<div class="content-wrap"><div class="stack">' +
      '<h1 class="section-title">时间线</h1>' +
      '<div class="control-panel">' +
      '<input class="search-box" id="timelineSearch" type="search" placeholder="搜索关键词 / 日期，如 2024.01.01" autocomplete="off">' +
      '<div class="view-tabs" id="viewTabs">' + views.map(function (v) {
        return '<button class="tab' + (v.key === "all" ? " active" : "") +
          '" data-view="' + v.key + '">' + v.label + "</button>";
      }).join("") + "</div>" +
      '<div class="result-count" id="timelineCount"></div>' +
      "</div>" +
      '<ul class="timeline-list" id="timelineList"></ul>' +
      "</div></div>";
  }

  function updateTimelineList() {
    var list = document.getElementById("timelineList");
    var count = document.getElementById("timelineCount");
    if (!list) return;

    var q = timelineState.query.trim().toLowerCase();
    var items = (D.timeline || []).filter(function (item) {
      // 单人视角包含双人事件：阙视角 = que + both，康视角 = kang + both；
      // “双人”标签只显示 both
      if (timelineState.view === "que" && item.view !== "que" && item.view !== "both") return false;
      if (timelineState.view === "kang" && item.view !== "kang" && item.view !== "both") return false;
      if (timelineState.view === "both" && item.view !== "both") return false;
      if (!q) return true;
      var haystack = [item.date, item.title, item.desc, (item.tags || []).join(" ")]
        .join(" ").toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (count) count.textContent = "共 " + items.length + " 条记录";

    if (!items.length) {
      list.innerHTML = '<li class="empty-state">没有匹配的记录，换个关键词试试。</li>';
      return;
    }

    list.innerHTML = items.map(function (item) {
      return '<li class="timeline-item">' +
        '<div class="timeline-date">' + esc(item.date) + "</div>" +
        '<h3 class="timeline-title">' + fmt(item.title) + "</h3>" +
        '<p class="timeline-desc">' + fmt(item.desc) + "</p>" +
        timelineFigures(item) +
        videoHtml(item.video) +
        linkHtml(item.link, "相关链接") +
        "</li>";
    }).join("");
  }

  function bindTimeline() {
    var input = document.getElementById("timelineSearch");
    var tabs = document.getElementById("viewTabs");
    if (input) {
      input.addEventListener("input", function () {
        timelineState.query = this.value;
        updateTimelineList();
      });
    }
    if (tabs) {
      tabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-view]");
        if (!btn) return;
        timelineState.view = btn.dataset.view;
        tabs.querySelectorAll(".tab").forEach(function (t) { t.classList.remove("active"); });
        btn.classList.add("active");
        updateTimelineList();
      });
    }
    updateTimelineList();
  }

  /* ---------- 页面：物料 / 同人文设定（标签筛选） ---------- */

  function makeFilterPage(config) {
    var state = { tag: "all" };
    var data = D[config.key] || [];
    var allTags = [];
    data.forEach(function (item) {
      (item.tags || []).forEach(function (t) {
        if (allTags.indexOf(t) === -1) allTags.push(t);
      });
    });

    var chips = ['<button class="chip active" data-tag="all">全部</button>']
      .concat(allTags.map(function (t) {
        return '<button class="chip" data-tag="' + esc(t) + '">' + esc(t) + "</button>";
      })).join("");

    var html = '<div class="content-wrap"><div class="stack">' +
      '<h1 class="section-title">' + esc(config.title) + "</h1>" +
      '<div class="filter-chips" id="filterChips">' + chips + "</div>" +
      '<div class="card-grid" id="cardGrid"></div>' +
      "</div></div>";

    return {
      render: function () { return html; },
      bind: function () {
        var chipBox = document.getElementById("filterChips");
        var grid = document.getElementById("cardGrid");
        function draw() {
          var items = data.filter(function (item) {
            return state.tag === "all" || (item.tags || []).indexOf(state.tag) !== -1;
          });
          if (!items.length) {
            grid.innerHTML = '<div class="empty-state">这里还没有内容，等我来填。</div>';
            return;
          }
          grid.innerHTML = items.map(function (item) { return config.card(item); }).join("");
        }
        if (chipBox) {
          chipBox.addEventListener("click", function (e) {
            var btn = e.target.closest("[data-tag]");
            if (!btn) return;
            state.tag = btn.dataset.tag;
            chipBox.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
            btn.classList.add("active");
            draw();
          });
        }
        draw();
      }
    };
  }

  function materialCard(item) {
    return '<article class="item-card">' +
      '<div class="item-card__type">' + esc(item.type) + "</div>" +
      '<h3 class="item-card__title">' + fmt(item.title) + "</h3>" +
      '<p class="item-card__desc">' + fmt(item.desc) + "</p>" +
      '<div class="timeline-meta">' + (item.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      }).join("") + "</div>" +
      linkHtml(item.link, "查看物料") +
      "</article>";
  }

  function storySettingCard(item) {
    return '<article class="item-card">' +
      '<div class="item-card__type">' + fmt(item.type) + "</div>" +
      '<h3 class="item-card__title">' + fmt(item.title) + "</h3>" +
      '<p class="item-card__desc">' + fmt(item.desc) + "</p>" +
      listHtml(item.points) +
      '<div class="timeline-meta">' + (item.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      }).join("") + "</div>" +
      linkHtml(item.link, "相关链接") +
      "</article>";
  }

  /* ---------- 页面：同人文构思框架 ---------- */

  function renderFramework() {
    var cards = (D.storyFramework || []).map(function (f) {
      return '<article class="item-card">' +
        '<h3 class="item-card__title">' + fmt(f.title) + "</h3>" +
        '<p class="item-card__desc">' + fmt(f.desc) + "</p>" +
        listHtml(f.points) +
        "</article>";
    }).join("");
    return '<div class="content-wrap"><div class="stack">' +
      '<h1 class="section-title">同人文构思框架</h1>' +
      '<div class="card-grid">' + cards + "</div>" +
      "</div></div>";
  }

  /* ---------- 页面：灵感 ---------- */

  function inspirationCard(item) {
    return '<article class="item-card">' +
      '<h3 class="item-card__title">' + fmt(item.title) + "</h3>" +
      '<p class="item-card__desc">' + fmt(item.desc) + "</p>" +
      '<div class="timeline-meta">' + (item.tags || []).map(function (t) {
        return '<span class="tag">' + esc(t) + "</span>";
      }).join("") + "</div>" +
      linkHtml(item.link, "相关链接") +
      "</article>";
  }

  /* ---------- 页面：读信 ---------- */

  function renderLetters() {
    var cards = (D.letters || []).map(function (l) {
      return '<article class="item-card">' +
        '<h3 class="item-card__title">' + esc(l.title) + "</h3>" +
        '<p class="item-card__desc">' + fmt(l.context || "") + "</p>" +
        (l.text ? '<p class="item-card__desc">' + fmt(l.text) + "</p>"
          : '<p class="item-card__desc">[全文待补]</p>') +
        (l.note ? '<p class="item-card__desc">' + fmt(l.note) + "</p>" : "") +
        "</article>";
    }).join("");

    return '<div class="content-wrap"><div class="stack">' +
      '<h1 class="section-title">读信</h1>' +
      '<div class="content-card">' +
      '<p class="prose">2025 年 9 月 6 日联合生日公演，两人互相读信。BE 之前，她们只给对方写过这一次信。</p>' +
      '<p class="prose">“我们是大小孩和小大孩的组合，也是欢喜冤家，是最了解彼此的人，我们一定会是彼此的最佳拍档吧。”</p>' +
      '<p class="prose">视频 2025-09-11 上传（UP 主先过好今天hhh）；两封信里都说，更煽情的部分留到各自的生公再说。</p>' +
      videoHtml("https://www.bilibili.com/video/BV1m1HhzBEqW/") +
      "</div>" +
      '<div class="stack">' + cards + "</div>" +
      "</div></div>";
  }

  /* ---------- 启动 ---------- */

  var pages = {
    personas: { render: renderPersonas },
    timeline: { render: renderTimeline, bind: bindTimeline },
    letters: { render: renderLetters },
    materials: makeFilterPage({
      key: "materials", title: "物料", card: materialCard
    }),
    settings: makeFilterPage({
      key: "storySettings", title: "同人文设定", card: storySettingCard
    }),
    framework: { render: renderFramework },
    inspiration: makeFilterPage({
      key: "inspirations", title: "灵感", card: inspirationCard
    })
  };

  var current = pages[page] || pages.personas;
  if (app) app.innerHTML = current.render();
  renderNav();
  renderFooter();
  if (current.bind) current.bind();
})();
