(function () {
  var NIGHTS = [
    { n:1,  title:"Entregando o dia que passou", min:6, verse:"Salmos 4:8" },
    { n:2,  title:"Quando a mente não desliga", min:6, verse:"Filipenses 4:7" },
    { n:3,  title:"Medo do amanhã", min:5, verse:"Isaías 41:10" },
    { n:4,  title:"Preocupação com os filhos", min:7, verse:"Salmos 121:8" },
    { n:5,  title:"Oração pela família", min:6, verse:"Josué 24:15" },
    { n:6,  title:"Contas e falta de dinheiro", min:5, verse:"Filipenses 4:19" },
    { n:7,  title:"Saúde e medo de doença", min:6, verse:"Jeremias 30:17" },
    { n:8,  title:"Solidão dentro de casa", min:7, verse:"Deuteronômio 31:8" },
    { n:9,  title:"Casamento e conflitos", min:6, verse:"Eclesiastes 4:12" },
    { n:10, title:"Perdão para dormir leve", min:5, verse:"Colossenses 3:13" },
    { n:11, title:"Culpa e arrependimento", min:6, verse:"1 João 1:9" },
    { n:12, title:"Luto e saudade", min:7, verse:"Salmos 34:18" },
    { n:13, title:"Cansaço de cuidar de todos", min:6, verse:"Mateus 11:28" },
    { n:14, title:"Quando Deus parece em silêncio", min:5, verse:"Salmos 42:11" },
    { n:15, title:"Medo de não dar conta", min:6, verse:"2 Coríntios 12:9" },
    { n:16, title:"Proteção da casa durante a noite", min:5, verse:"Salmos 91:1" },
    { n:17, title:"Gratidão antes de dormir", min:6, verse:"1 Tessalonicenses 5:18" },
    { n:18, title:"Confiança nos planos de Deus", min:7, verse:"Provérbios 3:5" },
    { n:19, title:"Paz no meio da espera", min:6, verse:"Salmos 27:14" },
    { n:20, title:"Entregando o que não posso controlar", min:5, verse:"1 Pedro 5:7" },
    { n:21, title:"Dormindo nos braços do Pai", min:7, verse:"Deuteronômio 33:27" }
  ];
  var WEEKS = [
    { label:"Semana 1", theme:"Acalmar a mente", from:1, to:7 },
    { label:"Semana 2", theme:"Entregar a família e as preocupações", from:8, to:14 },
    { label:"Semana 3", theme:"Descansar e confiar", from:15, to:21 }
  ];
  var PAINS = [
    { pain:"Minha mente não desliga", night:2 },
    { pain:"Preocupação com os filhos", night:4 },
    { pain:"Preocupação com dinheiro", night:6 },
    { pain:"Medo pela saúde", night:7 },
    { pain:"Solidão dentro de casa", night:8 },
    { pain:"Conflito no casamento", night:9 },
    { pain:"Culpa e arrependimento", night:11 },
    { pain:"Luto e saudade", night:12 },
    { pain:"Cansaço de cuidar de todos", night:13 },
    { pain:"Parece que Deus está em silêncio", night:14 }
  ];
  var MORNING = [
    { title:"Começar o dia com Deus", time:"4min16" },
    { title:"Mente calma para o dia", time:"4min11" },
    { title:"Oração pela família de manhã", time:"4min11" },
    { title:"Trabalho e contas sem desespero", time:"3min59" },
    { title:"Saúde e forças para hoje", time:"3min59" },
    { title:"Direção nas decisões do dia", time:"3min59" },
    { title:"Gratidão e confiança para a semana", time:"4min04" }
  ];
  var BONUS = [
    { key:"manha", title:"7 orações da manhã", text:"Uma oração curta para começar cada dia entregando tudo a Deus. Toque para ver as 7.", meta:"7 áudios · cerca de 4 minutos cada", total:"7 áudios", icon:"sun" },
    { key:"familia", title:"Oração pela família", text:"Para ouvir e compartilhar, pedindo a proteção de Deus sobre a sua casa. Toque para saber mais.", meta:"4min19 · Josué 24:15", total:"4:19", icon:"heart" },
    { key:"cartoes", title:"21 cartões de versículos", text:"Um cartão para cada noite, em formato 4:5, para compartilhar no Instagram e no WhatsApp. Toque para saber mais.", meta:"21 imagens 4:5 · Instagram e WhatsApp", total:"4:5", icon:"card" }
  ];
  var playSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor"/></svg>';
  var selectedNight = 1;
  var selectedBonus = -1;
  var currentWeek = 0;

  function setPlayer(title, meta, total) {
    document.getElementById("playerTitle").textContent = title;
    document.getElementById("playerMeta").textContent = meta;
    document.getElementById("playerTotal").textContent = total;
  }
  function selectNight(night, switchWeek) {
    selectedNight = night.n;
    selectedBonus = -1;
    if (switchWeek) {
      currentWeek = night.n <= 7 ? 0 : (night.n <= 14 ? 1 : 2);
      renderWeek();
    } else {
      markSelected();
    }
    setPlayer("Noite " + night.n + ": " + night.title, night.min + " minutos · " + night.verse, night.min + ":00");
  }
  function markSelected() {
    var rows = document.querySelectorAll(".night-row");
    rows.forEach(function (row) {
      row.classList.toggle("selected", Number(row.getAttribute("data-night")) === selectedNight);
    });
    var bonusRows = document.querySelectorAll(".bonus-row");
    bonusRows.forEach(function (row, index) {
      var open = index === selectedBonus;
      row.classList.toggle("selected", open);
      row.setAttribute("aria-expanded", open ? "true" : "false");
      var detail = document.getElementById(row.getAttribute("aria-controls"));
      if (detail) { detail.hidden = !open; }
    });
  }
  function renderWeek() {
    var week = WEEKS[currentWeek];
    document.querySelectorAll(".week-chip").forEach(function (chip, index) {
      chip.setAttribute("aria-pressed", index === currentWeek ? "true" : "false");
    });
    document.getElementById("weekTheme").innerHTML = week.label + ": <span>" + week.theme + "</span>";
    var list = document.getElementById("nightList");
    list.innerHTML = "";
    for (var n = week.from; n <= week.to; n++) {
      (function (night) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "night-row";
        btn.setAttribute("data-night", night.n);
        btn.setAttribute("aria-label", "Ver a prévia da Noite " + night.n + ": " + night.title);
        btn.innerHTML =
          '<span class="num">' + night.n + '</span>' +
          '<span class="info"><span class="title">Noite ' + night.n + ': ' + night.title + '</span>' +
          '<span class="meta">' + night.min + ' minutos · ' + night.verse + '</span></span>' +
          '<span class="play-dot" aria-hidden="true">' + playSvg + '</span>';
        btn.addEventListener("click", function () { selectNight(night, false); });
        list.appendChild(btn);
      })(NIGHTS[n - 1]);
    }
    markSelected();
  }

  document.querySelectorAll(".week-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      currentWeek = Number(chip.getAttribute("data-week"));
      renderWeek();
    });
  });

  var painChoices = document.getElementById("painChoices");
  PAINS.forEach(function (item) {
    var night = NIGHTS[item.night - 1];
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pain-choice";
    btn.setAttribute("aria-label", item.pain + ". Ver a Noite " + night.n + ": " + night.title);
    btn.innerHTML =
      '<span class="info"><span class="pain">' + item.pain + '</span>' +
      '<span class="goes">Ouvir: <strong>Noite ' + night.n + ': ' + night.title + '</strong> · ' + night.min + ' minutos</span></span>' +
      '<span class="play-dot" aria-hidden="true">' + playSvg + '</span>';
    btn.addEventListener("click", function () {
      selectNight(night, true);
      activateTab(document.getElementById("tab-noites"));
    });
    painChoices.appendChild(btn);
  });

  function bonusIcon(kind) {
    if (kind === "sun") {
      return '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="14" r="4.5" fill="#e3cb9a"/><path d="M12 4v2.5M4.9 7.9l1.8 1.8M19.1 7.9l-1.8 1.8M3 20h18" stroke="#e3cb9a" stroke-width="2" stroke-linecap="round"/></svg>';
    }
    if (kind === "heart") {
      return '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20.5C6 16.5 3.5 13.4 3.5 10.2 3.5 7.6 5.5 5.8 7.8 5.8c1.7 0 3.3 1 4.2 2.5.9-1.5 2.5-2.5 4.2-2.5 2.3 0 4.3 1.8 4.3 4.4 0 3.2-2.5 6.3-8.5 10.3Z" fill="#e3cb9a"/></svg>';
    }
    return '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="2.5" stroke="#e3cb9a" stroke-width="2"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4.5" stroke="#e3cb9a" stroke-width="2" stroke-linecap="round"/></svg>';
  }
  var chevronSvg = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 9 7 7 7-7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function bonusDetail(bonus) {
    var detail = document.createElement("div");
    detail.className = "bonus-detail";
    detail.id = "bonus-detail-" + bonus.key;
    detail.hidden = true;
    if (bonus.key === "manha") {
      var list = document.createElement("ol");
      list.className = "morning-list";
      MORNING.forEach(function (item, i) {
        var li = document.createElement("li");
        li.innerHTML =
          '<span><span class="m-num">Manhã ' + (i + 1) + ':</span> ' + item.title + '</span>' +
          '<span class="m-time">' + item.time + '</span>';
        list.appendChild(li);
      });
      detail.appendChild(list);
      var note = document.createElement("p");
      note.className = "detail-note";
      note.textContent = "Demonstração: os áudios completos são liberados após a compra.";
      detail.appendChild(note);
    } else if (bonus.key === "familia") {
      detail.innerHTML = "<p>Um áudio de <strong>4min19</strong> para ouvir e enviar para alguém da família, pedindo a proteção de Deus sobre a casa. Liberado após a compra.</p>";
    } else {
      detail.innerHTML = "<p>São 21 cartões em formato 4:5, um para cada noite. Veja 3 exemplos logo abaixo. Todos são liberados após a compra.</p>";
    }
    return detail;
  }
  var bonusList = document.getElementById("bonusList");
  BONUS.forEach(function (bonus, index) {
    var item = document.createElement("div");
    item.className = "bonus-item";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bonus-row";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "bonus-detail-" + bonus.key);
    btn.setAttribute("aria-label", "Abrir os detalhes do bônus: " + bonus.title);
    btn.innerHTML =
      '<span class="icon" aria-hidden="true">' + bonusIcon(bonus.icon) + '</span>' +
      '<span class="info"><h3>' + bonus.title + '</h3><p>' + bonus.text + '</p></span>' +
      '<span class="chevron" aria-hidden="true">' + chevronSvg + '</span>';
    btn.addEventListener("click", function () {
      var opening = selectedBonus !== index;
      selectedBonus = opening ? index : -1;
      if (opening) {
        selectedNight = 0;
        setPlayer(bonus.title, bonus.meta, bonus.total);
      }
      markSelected();
    });
    item.appendChild(btn);
    item.appendChild(bonusDetail(bonus));
    bonusList.appendChild(item);
  });

  function activateTab(tab) {
    document.querySelectorAll(".proto-tab").forEach(function (item) {
      var selected = item === tab;
      item.setAttribute("aria-selected", selected ? "true" : "false");
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    });
  }
  document.querySelectorAll(".proto-tab").forEach(function (tab) {
    tab.addEventListener("click", function () { activateTab(tab); });
  });
  renderWeek();

  var bar = document.getElementById("stickyBar");
  var cta = document.getElementById("stickyCta");
  var price = document.getElementById("comprar");
  var pastHero = false, priceVisible = false;
  function updateSticky() {
    var show = pastHero && !priceVisible;
    bar.classList.toggle("show", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
    cta.tabIndex = show ? 0 : -1;
  }
  var scrollTicking = false;
  window.addEventListener("scroll", function () {
    if (scrollTicking) { return; }
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      pastHero = window.scrollY > window.innerHeight * 0.85;
      updateSticky();
      scrollTicking = false;
    });
  }, { passive: true });
  if ("IntersectionObserver" in window && price) {
    new IntersectionObserver(function (entries) {
      priceVisible = entries[0].isIntersecting;
      updateSticky();
    }, { threshold: 0.12 }).observe(price);
  }
})();
