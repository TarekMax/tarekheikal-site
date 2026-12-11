/* Smart MedSummary — Created by Dr. Tarek Heikal */
(function () {
  "use strict";
  var CONTACT_EMAIL = "Tariq.m.heikal@gmail.com";
  var WHATSAPP = "201200372590";
  var APP_VERSION = "1.0.1";

  // ---------- storage (wrapped: may be unavailable) ----------
  var mem = {};
  function sget(k, d) { try { var v = localStorage.getItem("sms_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } }
  function sset(k, v) { try { localStorage.setItem("sms_" + k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }

  // ---------- i18n ----------
  var T = {
    en: { nav_home: "Home", nav_practice: "Practice", nav_exams: "Exams", nav_about: "About",
      growing: "Increasing every day & updated daily", hero_t: "Smart MedSummary", hero_p: "Guideline-based disease summaries and original exam-style MCQs for Gulf, Egyptian, UK, US and French licensing exams.",
      diseases: "Diseases", mcqs: "MCQs", specialties: "Specialties", search_ph: "Search diseases…",
      under_review: "Under medical review", coming_soon: "Coming soon", topics_ready: "ready", of: "of",
      summary: "Summary", questions: "Questions", start_quiz: "Start questions", next: "Next", check: "Check answer", finish: "Finish",
      correct: "Correct!", incorrect: "Not quite.", your_score: "Your score", retry: "Try again", back_summary: "Back to summary",
      select_all: "Select ALL that apply", select_n: "Select {n}", question: "Question", case_label: "Clinical case",
      report: "Report an error", units: "Units", both: "Both", theme: "Theme", light: "Light", dark: "Dark", language: "Language",
      settings: "Settings", practice_t: "Practice session", practice_p: "Random questions from the available diseases.", specialty: "Specialty", all: "All", exam: "Exam", count: "Number of questions", start: "Start",
      exams_t: "Licensing exams", exams_p: "Format, eligibility and blueprint of each exam (always confirm on the official website).",
      about_t: "About", disclaimer_t: "Important", disclaimer: "Educational content only — not a substitute for clinical judgment or local protocols. All entries are drafts currently under review by physicians. Always confirm with current guidelines.",
      agree: "I understand", draft_note: "Draft — this entry is under physician review. Please report any error you find.",
      high_yield: "High-yield", not_available: "This topic is not written yet.", no_results: "No results", best: "Best", explanation: "Explanation",
      sec: { definition: "Definition", etiology_risk_factors: "Causes & risk factors", pathophysiology: "Pathophysiology", clinical_features: "Clinical features", investigations: "Investigations", lab_values: "Key lab values", differential_diagnosis: "Differential diagnosis", management: "Management", complications: "Complications", red_flags: "Red flags", high_yield_points: "High-yield points", mnemonics: "Mnemonics", guidelines: "Guidelines & sources", see_also: "See also" },
      th_test: "Test", th_cond: "Condition", th_feat: "Distinguishing features", th_key: "Key test",
      created_by: "Created by Dr. Tarek Heikal", contact: "Contact", version: "Version", tested_with: "Testers: thank you for helping review the content!", indep: "Independent educational app. Not affiliated with, endorsed by or connected to SCFHS, DHA, DOH, MOHAP, QCHP, the GMC, the MRCP(UK) Federation, USMLE/NBME/FSMB, the CNG or any Egyptian examining body. Exam names belong to their owners.", more_soon: "More specialties coming soon" },
    ar: { nav_home: "الرئيسية", nav_practice: "تدريب", nav_exams: "الامتحانات", nav_about: "عن التطبيق",
      growing: "يزداد كل يوم ويُحدَّث يوميًا", hero_t: "Smart MedSummary", hero_p: "ملخصات للأمراض مبنية على أحدث الإرشادات وأسئلة أصلية بنمط امتحانات الخليج ومصر وبريطانيا وأمريكا وفرنسا.",
      diseases: "مرض", mcqs: "سؤال", specialties: "التخصصات", search_ph: "ابحث عن مرض…",
      under_review: "تحت المراجعة", coming_soon: "قريبًا", topics_ready: "جاهز", of: "من",
      summary: "الملخص", questions: "الأسئلة", start_quiz: "ابدأ الأسئلة", next: "التالي", check: "تحقق", finish: "إنهاء",
      correct: "إجابة صحيحة!", incorrect: "إجابة غير صحيحة.", your_score: "نتيجتك", retry: "أعد المحاولة", back_summary: "العودة للملخص",
      select_all: "اختر كل الإجابات الصحيحة", select_n: "اختر {n}", question: "سؤال", case_label: "حالة مرضية",
      report: "أبلغ عن خطأ", units: "الوحدات", both: "الاثنين", theme: "المظهر", light: "فاتح", dark: "داكن", language: "اللغة",
      settings: "الإعدادات", practice_t: "جلسة تدريب", practice_p: "أسئلة عشوائية من الأمراض المتاحة.", specialty: "التخصص", all: "الكل", exam: "الامتحان", count: "عدد الأسئلة", start: "ابدأ",
      exams_t: "امتحانات الترخيص", exams_p: "نظام كل امتحان وشروطه وتوزيع الأسئلة (تأكد دائمًا من الموقع الرسمي).",
      about_t: "عن التطبيق", disclaimer_t: "تنبيه مهم", disclaimer: "المحتوى تعليمي فقط ولا يغني عن الحكم السريري أو البروتوكولات المحلية. كل الملخصات مسودات تحت مراجعة الأطباء حاليًا. تأكد دائمًا من الإرشادات الحالية.",
      agree: "فهمت", draft_note: "مسودة — هذا الملخص تحت مراجعة الأطباء. من فضلك أبلغنا عن أي خطأ.",
      high_yield: "مهم جدًا", not_available: "هذا الموضوع لم يُكتب بعد.", no_results: "لا توجد نتائج", best: "أفضل نتيجة", explanation: "الشرح",
      sec: { definition: "التعريف", etiology_risk_factors: "الأسباب وعوامل الخطورة", pathophysiology: "الفيزيولوجيا المرضية", clinical_features: "الأعراض والعلامات", investigations: "الفحوصات", lab_values: "قيم التحاليل المهمة", differential_diagnosis: "التشخيص التفريقي", management: "العلاج", complications: "المضاعفات", red_flags: "علامات الخطر", high_yield_points: "نقاط مهمة للامتحان", mnemonics: "طرق للحفظ", guidelines: "الإرشادات والمصادر", see_also: "انظر أيضًا" },
      th_test: "التحليل", th_cond: "الحالة", th_feat: "ما يميزها", th_key: "الفحص الحاسم",
      created_by: "Created by Dr. Tarek Heikal", contact: "تواصل", version: "الإصدار", tested_with: "للمختبرين: شكرًا لمساعدتكم في مراجعة المحتوى!", indep: "تطبيق تعليمي مستقل، غير تابع ولا معتمد من الهيئة السعودية للتخصصات الصحية أو هيئة الصحة بدبي أو دائرة الصحة بأبوظبي أو وزارة الصحة الإماراتية أو قطر أو المجلس الطبي البريطاني أو اتحاد MRCP أو USMLE أو أي جهة امتحانات مصرية أو فرنسية. أسماء الامتحانات ملك لأصحابها.", more_soon: "تخصصات جديدة قريبًا" },
    fr: { nav_home: "Accueil", nav_practice: "Entraînement", nav_exams: "Examens", nav_about: "À propos",
      growing: "En augmentation chaque jour · mis à jour quotidiennement", hero_t: "Smart MedSummary", hero_p: "Résumés de maladies fondés sur les recommandations et QCM originaux pour les examens du Golfe, d'Égypte, du Royaume-Uni, des États-Unis et de France.",
      diseases: "Maladies", mcqs: "QCM", specialties: "Spécialités", search_ph: "Rechercher une maladie…",
      under_review: "En cours de relecture", coming_soon: "Bientôt", topics_ready: "prêts", of: "sur",
      summary: "Résumé", questions: "Questions", start_quiz: "Commencer", next: "Suivant", check: "Vérifier", finish: "Terminer",
      correct: "Correct !", incorrect: "Pas tout à fait.", your_score: "Votre score", retry: "Recommencer", back_summary: "Retour au résumé",
      select_all: "Cochez TOUTES les bonnes réponses", select_n: "Choisissez {n}", question: "Question", case_label: "Cas clinique",
      report: "Signaler une erreur", units: "Unités", both: "Les deux", theme: "Thème", light: "Clair", dark: "Sombre", language: "Langue",
      settings: "Paramètres", practice_t: "Session d'entraînement", practice_p: "Questions aléatoires parmi les maladies disponibles.", specialty: "Spécialité", all: "Toutes", exam: "Examen", count: "Nombre de questions", start: "Commencer",
      exams_t: "Examens d'autorisation", exams_p: "Format, conditions et répartition de chaque examen (vérifiez toujours sur le site officiel).",
      about_t: "À propos", disclaimer_t: "Important", disclaimer: "Contenu éducatif uniquement — ne remplace pas le jugement clinique ni les protocoles locaux. Toutes les fiches sont des brouillons en cours de relecture médicale.",
      agree: "J'ai compris", draft_note: "Brouillon — fiche en cours de relecture médicale. Merci de signaler toute erreur.",
      high_yield: "À retenir", not_available: "Ce sujet n'est pas encore rédigé.", no_results: "Aucun résultat", best: "Meilleur", explanation: "Explication",
      sec: { definition: "Définition", etiology_risk_factors: "Causes et facteurs de risque", pathophysiology: "Physiopathologie", clinical_features: "Clinique", investigations: "Examens complémentaires", lab_values: "Valeurs biologiques clés", differential_diagnosis: "Diagnostic différentiel", management: "Prise en charge", complications: "Complications", red_flags: "Signes d'alarme", high_yield_points: "Points clés", mnemonics: "Moyens mnémotechniques", guidelines: "Recommandations et sources", see_also: "Voir aussi" },
      th_test: "Analyse", th_cond: "Diagnostic", th_feat: "Éléments distinctifs", th_key: "Examen clé",
      created_by: "Created by Dr. Tarek Heikal", contact: "Contact", version: "Version", tested_with: "Testeurs : merci de nous aider à relire le contenu !", indep: "Application éducative indépendante, sans lien ni approbation de la SCFHS, DHA, DOH, MOHAP, QCHP, du GMC, de la Fédération MRCP(UK), de l'USMLE/NBME/FSMB, du CNG ni d'aucun organisme d'examen égyptien. Les noms des examens appartiennent à leurs propriétaires.", more_soon: "D'autres spécialités bientôt" }
  };
  var state = { lang: sget("lang", (navigator.language || "en").slice(0, 2) === "ar" ? "ar" : ((navigator.language || "").slice(0, 2) === "fr" ? "fr" : "en")),
    theme: sget("theme", (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light"),
    units: sget("units", "both"), catalog: null, cache: {} };
  function t(k) { var v = (T[state.lang] || T.en)[k]; return v === undefined ? (T.en[k] || k) : v; }
  function secName(k) { var s = (T[state.lang] || T.en).sec; return s[k] || T.en.sec[k] || k.replace(/_/g, " "); }

  function applyPrefs() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.setAttribute("data-theme", state.theme);
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
  }

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel) { return document.querySelector(sel); }
  var view = $("#view");
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toast._t); toast._t = setTimeout(function () { el.classList.remove("show"); }, 2200); }
  function stars(n) { n = n || 1; return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var ICONS = { oncology: "🎗️", "internal-medicine": "🩺", obgyn: "🤰", paediatrics: "🧸", surgery: "🔪", emergency: "🚑", psychiatry: "🧠", dermatology: "🧴", ophthalmology: "👁️", ent: "👂", orthopaedics: "🦴", urology: "💧", radiology: "🩻", "clinical-pathology": "🧪" };

  function fetchJSON(url) { return fetch(url, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function loadCatalog() { return state.catalog ? Promise.resolve(state.catalog) : fetchJSON("content/catalog.json").then(function (c) { state.catalog = c; return c; }); }
  function loadDisease(id) { return state.cache[id] ? Promise.resolve(state.cache[id]) : fetchJSON("content/d/" + encodeURIComponent(id) + ".json").then(function (d) { state.cache[id] = d; return d; }); }
  function specOf(id) { var s = state.catalog.specialties; for (var i = 0; i < s.length; i++) for (var j = 0; j < s[i].topics.length; j++) if (s[i].topics[j].id === id) return s[i]; return null; }
  function specName(s) { return s.name[state.lang] || s.name.en; }

  function reportLink(ctx) {
    var text = "Smart MedSummary — error report\nItem: " + ctx + "\nDetails: ";
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
  }

  // ---------- renderers ----------
  function renderValue(v, key) {
    if (v == null || v === "") return "";
    if (typeof v === "string" || typeof v === "number") return "<p>" + esc(v) + "</p>";
    if (Array.isArray(v)) {
      if (!v.length) return "";
      if (typeof v[0] === "object" && v[0] !== null) {
        return v.map(function (o) { return "<div class='card' style='margin:8px 0;padding:10px 12px'>" + renderValue(o) + "</div>"; }).join("");
      }
      return "<ul>" + v.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    }
    if (typeof v === "object") {
      return Object.keys(v).map(function (k) {
        var inner = v[k];
        if (inner == null || inner === "" || (Array.isArray(inner) && !inner.length)) return "";
        if (typeof inner === "string" || typeof inner === "number") return "<p><b>" + esc(k.replace(/_/g, " ")) + ":</b> " + esc(inner) + "</p>";
        return "<h5>" + esc(k.replace(/_/g, " ")) + "</h5>" + renderValue(inner);
      }).join("");
    }
    return esc(v);
  }
  function unitCells(lv) {
    if (state.units === "si") return "<td>" + esc(lv.si) + "</td>";
    if (state.units === "us") return "<td>" + esc(lv.conventional) + "</td>";
    return "<td>" + esc(lv.si) + "</td><td>" + esc(lv.conventional) + "</td>";
  }
  function unitHeads() {
    if (state.units === "si") return "<th>SI</th>";
    if (state.units === "us") return "<th>US</th>";
    return "<th>SI</th><th>US</th>";
  }
  function labTable(rows) {
    if (!rows || !rows.length) return "";
    return "<div class='tblwrap'><table class='tbl'><tr><th>" + esc(t("th_test")) + "</th>" + unitHeads() + "</tr>" +
      rows.map(function (lv) { return "<tr><td>" + esc(lv.test) + "</td>" + unitCells(lv) + "</tr>"; }).join("") + "</table></div>";
  }
  function unitsSwitch() {
    return "<div class='seg' role='group' aria-label='" + esc(t("units")) + "'>" +
      [["si", "SI"], ["us", "US"], ["both", t("both")]].map(function (u) { return "<button data-units='" + u[0] + "' class='" + (state.units === u[0] ? "on" : "") + "'>" + esc(u[1]) + "</button>"; }).join("") + "</div>";
  }
  function bindUnits(rerender) {
    view.querySelectorAll("[data-units]").forEach(function (b) { b.onclick = function () { state.units = b.getAttribute("data-units"); sset("units", state.units); rerender(); }; });
  }

  // ---------- views ----------
  function viewHome() {
    var c = state.catalog;
    var html = "<section class='hero'><h1>" + esc(t("hero_t")) + "</h1><p>" + esc(t("hero_p")) + "</p>" +
      "<div class='stats'><div class='stat'><b>" + c.totals.diseases + "</b>" + esc(t("diseases")) + "</div><div class='stat'><b>" + c.totals.mcqs + "</b>" + esc(t("mcqs")) + "</div><div class='stat'><b>" + c.specialties.filter(function (s) { return s.topics.some(function (x) { return x.available; }); }).length + "</b>" + esc(t("specialties")) + "</div></div><div class='growing'>📈 " + esc(t("growing")) + "</div></section>" +
      "<div class='search'><input id='q' type='search' placeholder='" + esc(t("search_ph")) + "' autocomplete='off'></div><div id='results'></div>" +
      "<div class='section-title'>" + esc(t("specialties")) + "</div><div class='grid'>";
    var soonList = [];
    c.specialties.forEach(function (s) {
      var ready = s.topics.filter(function (x) { return x.available; }).length;
      var soon = ready === 0;
      if (soon) { soonList.push(specName(s)); return; }
      html += "<a class='card spec" + (soon ? " soon" : "") + "' href='#/s/" + s.id + "'><div class='ic'>" + (ICONS[s.id] || "📘") + "</div><h3>" + esc(specName(s)) + "</h3>" +
        (soon ? "<small>" + esc(t("coming_soon")) + "</small><div class='badges'><span class='badge gray'>" + esc(t("coming_soon")) + "</span></div>"
          : "<small>" + ready + " " + esc(t("of")) + " " + s.topics.length + " " + esc(t("topics_ready")) + "</small><div class='badges'><span class='badge'>" + esc(t("under_review")) + "</span></div>") + "</a>";
    });
    html += "</div>" + (soonList.length ? "<p class='small muted center'>🕒 " + esc(t("more_soon")) + ": " + esc(soonList.join(" · ")) + "</p>" : "") + "<div class='footer-sig'>" + esc(t("created_by")) + "</div>";
    view.innerHTML = html;
    var q = $("#q");
    q.oninput = function () {
      var term = q.value.trim().toLowerCase(), out = "";
      if (term.length < 2) { $("#results").innerHTML = ""; return; }
      var hits = [];
      c.specialties.forEach(function (s) { s.topics.forEach(function (tp) { if (tp.available && tp.title.toLowerCase().indexOf(term) >= 0 || (tp.system || "").toLowerCase().indexOf(term) >= 0) hits.push([s, tp]); }); });
      out = hits.length ? "<div class='list' style='margin-top:10px'>" + hits.slice(0, 30).map(function (h) { return topicItem(h[1], h[0]); }).join("") + "</div>" : "<p class='muted'>" + esc(t("no_results")) + "</p>";
      $("#results").innerHTML = out;
    };
  }
  function topicItem(tp, s) {
    var best = sget("best_" + tp.id, null);
    return "<a class='card item' href='#/d/" + encodeURIComponent(tp.id) + "'><div class='txt'><h4>" + esc(tp.title) + "</h4><small>" + esc(s ? specName(s) + " · " : "") + esc(tp.system || "") + "</small>" +
      "<div class='badges'>" + (tp.available ? "<span class='badge'>" + esc(t("under_review")) + "</span>" + (tp.mcq_count ? "<span class='badge blue'>" + tp.mcq_count + " " + esc(t("mcqs")) + "</span>" : "") + (best != null ? "<span class='badge ok'>" + esc(t("best")) + " " + best + "%</span>" : "") : "<span class='badge gray'>" + esc(t("coming_soon")) + "</span>") + "</div></div>" +
      "<div class='hy' title='" + esc(t("high_yield")) + "'>" + stars(tp.high_yield) + "</div></a>";
  }
  function viewSpecialty(sid) {
    var s = state.catalog.specialties.filter(function (x) { return x.id === sid; })[0];
    if (!s) return viewHome();
    var html = "<div class='section-title'><span>" + (ICONS[s.id] || "") + " " + esc(specName(s)) + "</span>" + (s.topics.some(function (x) { return x.available; }) ? "<span class='badge'>" + esc(t("under_review")) + "</span>" : "") + "</div>";
    var shown = s.topics.filter(function (x) { return x.available; });
    if (!shown.length) {
      html += "<div class='card center'><p style='font-size:40px;margin:6px'>" + (ICONS[s.id] || "📘") + "</p><p><b>" + esc(t("coming_soon")) + "</b></p></div>";
    } else {
      var sys = null; html += "<div class='list'>";
      shown.forEach(function (tp) {
        if (tp.system !== sys) { sys = tp.system; html += "<div class='sys-head'>" + esc(sys || "") + "</div>"; }
        html += topicItem(tp, null);
      });
      html += "</div>";
    }
    view.innerHTML = html;
  }

  var SECTIONS = ["definition", "etiology_risk_factors", "pathophysiology", "clinical_features", "investigations", "lab_values", "differential_diagnosis", "management", "complications", "red_flags", "high_yield_points", "mnemonics", "guidelines", "see_also"];
  function viewDisease(id, tab) {
    var tp = null, s = specOf(id);
    if (s) tp = s.topics.filter(function (x) { return x.id === id; })[0];
    if (tp && !tp.available) { view.innerHTML = "<div class='card center'><h3>" + esc(tp.title) + "</h3><p class='muted'>" + esc(t("not_available")) + "</p><span class='badge gray'>" + esc(t("coming_soon")) + "</span></div>"; return; }
    view.innerHTML = "<p class='muted center'>…</p>";
    loadDisease(id).then(function (d) {
      function draw() {
        var nq = (d.mcqs || []).length + (d.case_sets || []).reduce(function (a, c) { return a + c.questions.length; }, 0);
        var html = "<h2 class='ctitle' style='margin:4px 2px 6px'>" + esc(d.title) + "</h2><div class='badges'><span class='badge'>" + esc(t("under_review")) + "</span><span class='badge blue'>" + esc(d.system || "") + "</span><span class='badge gray'>" + stars(d.high_yield) + "</span></div>" +
          "<div class='badges'>" + (d.exam_tags || []).map(function (e) { return "<span class='chip' style='padding:3px 9px;font-size:11px'>" + esc(e) + "</span>"; }).join("") + "</div>" +
          "<div class='tabs'><button data-tab='sum' class='" + (tab !== "q" ? "on" : "") + "'>" + esc(t("summary")) + "</button><button data-tab='q' class='" + (tab === "q" ? "on" : "") + "'>" + esc(t("questions")) + " (" + nq + ")</button></div>";
        if (tab === "q") {
          html += "<div class='card center'><p class='muted'>" + nq + " " + esc(t("mcqs")) + "</p>" + (sget("best_" + id, null) != null ? "<p><span class='badge ok'>" + esc(t("best")) + " " + sget("best_" + id) + "%</span></p>" : "") + "<button class='btn block' id='go'>" + esc(t("start_quiz")) + "</button></div>";
        } else {
          html += "<div class='notice'>⚠️ " + esc(t("draft_note")) + "</div><div class='row' style='justify-content:space-between;align-items:center'><span class='muted small'>" + esc(t("units")) + "</span>" + unitsSwitch() + "</div>";
          SECTIONS.forEach(function (k, i) {
            var v = d[k]; if (v == null || (Array.isArray(v) && !v.length) || v === "") return;
            var body;
            if (k === "lab_values") body = labTable(v);
            else if (k === "differential_diagnosis" && Array.isArray(v)) body = "<div class='tblwrap'><table class='tbl'><tr><th>" + esc(t("th_cond")) + "</th><th>" + esc(t("th_feat")) + "</th><th>" + esc(t("th_key")) + "</th></tr>" + v.map(function (r) { return "<tr><td><b>" + esc(r.condition) + "</b></td><td>" + esc(r.distinguishing_features) + "</td><td>" + esc(r.key_test) + "</td></tr>"; }).join("") + "</table></div>";
            else if (k === "guidelines" && Array.isArray(v)) body = "<ul>" + v.map(function (g) { return "<li>" + (g.url ? "<a href='" + esc(g.url) + "' target='_blank' rel='noopener'>" : "") + esc(g.name) + (g.url ? "</a>" : "") + " — " + esc(g.body || "") + (g.year ? " (" + esc(g.year) + ")" : "") + "</li>"; }).join("") + "</ul>";
            else body = renderValue(v, k);
            html += "<details class='sec'" + (i < 4 || k === "high_yield_points" ? " open" : "") + "><summary>" + esc(secName(k)) + "</summary><div class='body'>" + body + "</div></details>";
          });
          html += "<p class='small muted'>" + esc(d.disclaimer || t("disclaimer")) + (d.last_reviewed ? " · " + esc(d.last_reviewed) : "") + "</p>" +
            "<div class='row'><button class='btn block' id='go'>" + esc(t("start_quiz")) + " (" + nq + ")</button><a class='btn ghost block' target='_blank' rel='noopener' href='" + reportLink(d.id) + "'>🚩 " + esc(t("report")) + "</a></div>";
        }
        view.innerHTML = html;
        view.querySelectorAll("[data-tab]").forEach(function (b) { b.onclick = function () { location.hash = "#/d/" + encodeURIComponent(id) + (b.getAttribute("data-tab") === "q" ? "/q" : ""); }; });
        bindUnits(draw);
        var go = $("#go"); if (go) go.onclick = function () { startQuiz(buildQuestions(d), { title: d.title, bestKey: "best_" + id }); };
      }
      draw();
    }).catch(function () { view.innerHTML = "<div class='card center'><p>⚠️ Could not load this topic. Check your connection.</p></div>"; });
  }

  function buildQuestions(d) {
    var qs = (d.mcqs || []).map(function (q) { return { q: q, disease: d.title }; });
    (d.case_sets || []).forEach(function (cs) { cs.questions.forEach(function (q, i) { qs.push({ q: q, disease: d.title, cs: cs, ci: i }); }); });
    return qs;
  }

  // ---------- quiz ----------
  function startQuiz(items, opts) {
    var i = 0, score = 0, answered = false, chosen = [];
    function isMulti(q) { return q.format === "multi_select" || Array.isArray(q.answer); }
    function correctSet(q) { return Array.isArray(q.answer) ? q.answer.slice().sort() : [q.answer]; }
    function draw() {
      var it = items[i], q = it.q, multi = isMulti(q);
      var html = "<div class='quiz'><div class='qhead'><span>" + esc(opts.title || "") + "</span><span>" + esc(t("question")) + " " + (i + 1) + "/" + items.length + "</span></div><div class='progress'><i style='width:" + Math.round(i / items.length * 100) + "%'></i></div>";
      if (it.cs) {
        html += "<div class='case'><b>🩺 " + esc(t("case_label")) + "</b> <span class='muted small'>(" + (it.ci + 1) + "/" + it.cs.questions.length + ")</span><p style='margin:6px 0'>" + esc(it.cs.case_stem) + "</p>" + labTable(it.cs.case_labs) + "</div>";
      }
      html += "<div class='badges'>" + (q.units ? "<span class='badge gray'>" + esc(q.units === "SI" ? "SI units" : (q.units === "conventional" ? "US units" : q.units)) + "</span>" : "") + (q.difficulty ? "<span class='badge blue'>" + esc(q.difficulty) + "</span>" : "") + "</div>";
      html += "<div class='stem'>" + esc(q.stem) + "</div>";
      if (multi) html += "<p class='muted small'>" + esc(q.select_count ? t("select_n").replace("{n}", q.select_count) : t("select_all")) + "</p>";
      var keys = Object.keys(q.options);
      keys.forEach(function (k) {
        var cls = "opt" + (multi ? " multi" : "") + (chosen.indexOf(k) >= 0 ? " sel" : "");
        if (answered) { var cs = correctSet(q); if (cs.indexOf(k) >= 0) cls += " right"; else if (chosen.indexOf(k) >= 0) cls += " wrong"; }
        html += "<button class='" + cls + "' data-k='" + k + "'" + (answered ? " disabled" : "") + "><span class='k'>" + k + "</span><span>" + esc(q.options[k]) + "</span></button>";
      });
      if (answered) {
        var ok = sameSet(chosen, correctSet(q)), ex = q.explanation || {};
        html += "<div class='expl " + (ok ? "good" : "badx") + "'><b>" + esc(ok ? t("correct") : t("incorrect")) + "</b><p style='margin:6px 0'>" + esc(ex.correct || "") + "</p>";
        var per = ex.per_option || ex.wrong;
        if (per) html += "<ul>" + Object.keys(per).sort().map(function (k) { return "<li><b>" + esc(k) + ":</b> " + esc(per[k]) + "</li>"; }).join("") + "</ul>";
        if (q.guideline_ref) html += "<p class='small muted' style='margin:4px 0 0'>📚 " + esc(q.guideline_ref) + "</p>";
        html += "</div><div class='row'><button class='btn block' id='nx'>" + esc(i + 1 < items.length ? t("next") : t("finish")) + "</button><a class='btn ghost' target='_blank' rel='noopener' href='" + reportLink(q.id || "") + "'>🚩</a></div>";
      } else {
        html += "<button class='btn block' id='ck' " + (chosen.length ? "" : "disabled") + ">" + esc(t("check")) + "</button>";
      }
      html += "</div>";
      view.innerHTML = html; window.scrollTo(0, 0);
      view.querySelectorAll(".opt").forEach(function (b) {
        b.onclick = function () {
          var k = b.getAttribute("data-k");
          if (multi) { var p = chosen.indexOf(k); if (p >= 0) chosen.splice(p, 1); else chosen.push(k); }
          else chosen = [k];
          draw();
        };
      });
      var ck = $("#ck"); if (ck) ck.onclick = function () { answered = true; if (sameSet(chosen, correctSet(q))) score++; draw(); };
      var nx = $("#nx"); if (nx) nx.onclick = function () { if (i + 1 < items.length) { i++; answered = false; chosen = []; draw(); } else done(); };
    }
    function done() {
      var pct = Math.round(score / items.length * 100);
      if (opts.bestKey) { var b = sget(opts.bestKey, null); if (b == null || pct > b) sset(opts.bestKey, pct); }
      view.innerHTML = "<div class='card center' style='padding:26px'><p class='muted'>" + esc(t("your_score")) + "</p><div class='score'>" + pct + "%</div><p>" + score + " / " + items.length + "</p>" +
        "<div class='row' style='justify-content:center'><button class='btn' id='again'>" + esc(t("retry")) + "</button><button class='btn ghost' id='bk'>" + esc(t("back_summary")) + "</button></div></div>";
      $("#again").onclick = function () { startQuiz(opts.reshuffle ? shuffle(items) : items, opts); };
      $("#bk").onclick = function () { history.back(); };
    }
    function sameSet(a, b) { a = a.slice().sort(); return a.length === b.length && a.every(function (x, j) { return x === b[j]; }); }
    draw();
  }

  function viewPractice() {
    var c = state.catalog, sel = sget("practice", { spec: "all", exam: "all", n: 10 });
    var avail = c.specialties.filter(function (s) { return s.topics.some(function (x) { return x.available; }); });
    var examTags = {}; avail.forEach(function (s) { s.topics.forEach(function (x) { if (x.available) (x.exam_tags || []).forEach(function (e) { examTags[e] = 1; }); }); });
    var html = "<div class='section-title'>" + esc(t("practice_t")) + "</div><p class='muted'>" + esc(t("practice_p")) + "</p>" +
      "<div class='field'><label>" + esc(t("specialty")) + "</label><select id='ps'><option value='all'>" + esc(t("all")) + "</option>" + avail.map(function (s) { return "<option value='" + s.id + "'" + (sel.spec === s.id ? " selected" : "") + ">" + esc(specName(s)) + "</option>"; }).join("") + "</select></div>" +
      "<div class='field'><label>" + esc(t("exam")) + "</label><div class='chips' id='pe'><button class='chip" + (sel.exam === "all" ? " on" : "") + "' data-e='all'>" + esc(t("all")) + "</button>" + Object.keys(examTags).sort().map(function (e) { return "<button class='chip" + (sel.exam === e ? " on" : "") + "' data-e='" + esc(e) + "'>" + esc(e) + "</button>"; }).join("") + "</div></div>" +
      "<div class='field'><label>" + esc(t("count")) + "</label><div class='chips' id='pn'>" + [10, 20, 40].map(function (n) { return "<button class='chip" + (sel.n === n ? " on" : "") + "' data-n='" + n + "'>" + n + "</button>"; }).join("") + "</div></div>" +
      "<button class='btn warm block' id='pgo'>" + esc(t("start")) + "</button><div class='notice'>⚠️ " + esc(t("draft_note")) + "</div>";
    view.innerHTML = html;
    $("#ps").onchange = function () { sel.spec = this.value; sset("practice", sel); };
    view.querySelectorAll("#pe .chip").forEach(function (b) { b.onclick = function () { sel.exam = b.getAttribute("data-e"); sset("practice", sel); viewPractice(); }; });
    view.querySelectorAll("#pn .chip").forEach(function (b) { b.onclick = function () { sel.n = +b.getAttribute("data-n"); sset("practice", sel); viewPractice(); }; });
    $("#pgo").onclick = function () {
      var topics = []; avail.forEach(function (s) { if (sel.spec === "all" || sel.spec === s.id) s.topics.forEach(function (x) { if (x.available && (sel.exam === "all" || (x.exam_tags || []).indexOf(sel.exam) >= 0)) topics.push(x.id); }); });
      if (!topics.length) { toast(t("no_results")); return; }
      view.innerHTML = "<p class='muted center'>…</p>";
      Promise.all(shuffle(topics).slice(0, Math.min(topics.length, sel.n)).map(loadDisease)).then(function (ds) {
        var pool = []; ds.forEach(function (d) { (d.mcqs || []).forEach(function (q) { if (sel.exam === "all" || !q.exam_tags || q.exam_tags.indexOf(sel.exam) >= 0) pool.push({ q: q, disease: d.title }); }); });
        if (!pool.length) ds.forEach(function (d) { (d.mcqs || []).forEach(function (q) { pool.push({ q: q, disease: d.title }); }); });
        startQuiz(shuffle(pool).slice(0, sel.n), { title: t("practice_t"), reshuffle: true });
      }).catch(function () { toast("⚠️ offline"); viewPractice(); });
    };
  }

  function viewExams() {
    var c = state.catalog;
    view.innerHTML = "<div class='section-title'>" + esc(t("exams_t")) + "</div><p class='muted'>" + esc(t("exams_p")) + "</p><div class='list'>" +
      c.exams.map(function (e) { return "<a class='card item' href='#/exam/" + e.id + "'><div class='txt'><h4>" + esc(e.short_name) + "</h4><small>" + esc(e.country) + "</small></div><span class='badge blue'>›</span></a>"; }).join("") + "</div>";
  }
  function viewExam(id) {
    view.innerHTML = "<p class='muted center'>…</p>";
    fetchJSON("content/exams/" + encodeURIComponent(id) + ".json").then(function (e) {
      var html = "<h2 style='margin:4px 2px'>" + esc(e.short_name) + "</h2><p class='muted'>" + esc(e.full_name || "") + "</p>";
      Object.keys(e).forEach(function (k) {
        if (["id", "short_name", "full_name"].indexOf(k) >= 0) return;
        html += "<details class='sec' open><summary>" + esc(k.replace(/_/g, " ")) + "</summary><div class='body'>" + renderValue(e[k]) + "</div></details>";
      });
      view.innerHTML = html;
    }).catch(function () { view.innerHTML = "<p>⚠️</p>"; });
  }
  function viewAbout() {
    var c = state.catalog;
    view.innerHTML = "<div class='hero' style='text-align:center'><img src='icons/icon-192.png' alt='' style='width:84px;height:84px;border-radius:22px;background:#fff'><h1 style='margin-top:10px'>Smart MedSummary</h1><p>" + esc(t("created_by")) + "</p></div>" +
      "<div class='notice'><b>" + esc(t("disclaimer_t")) + ":</b> " + esc(t("disclaimer")) + "</div>" +
      "<div class='notice'>" + esc(t("indep")) + "</div>" +
      "<div class='card'><p>" + esc(t("tested_with")) + "</p><p><b>" + esc(t("contact")) + ":</b> <a href='mailto:" + CONTACT_EMAIL + "'>" + CONTACT_EMAIL + "</a> · <a href='https://wa.me/" + WHATSAPP + "' target='_blank' rel='noopener'>WhatsApp</a></p>" +
      "<p class='small muted'>" + esc(t("version")) + " " + APP_VERSION + " · content " + esc(c.version) + " · " + c.totals.diseases + " " + esc(t("diseases")) + " · " + c.totals.mcqs + " " + esc(t("mcqs")) + "</p>" +
      "<p class='small'>More apps: <a href='https://tarekheikal.com' target='_blank' rel='noopener'>tarekheikal.com</a> — Smart Oncotools · Acute Care Kit · coming soon: Smart MedCalc</p><p class='small'><a href='privacy.html' target='_blank' rel='noopener'>Privacy policy</a></p></div>";
  }
  function openSettings() {
    var m = document.createElement("div"); m.className = "modal";
    function draw() {
      m.innerHTML = "<div class='sheet'><h3 style='margin-top:0'>" + esc(t("settings")) + "</h3>" +
        "<div class='field'><label>" + esc(t("language")) + "</label><div class='chips'>" + [["en", "English"], ["ar", "العربية"], ["fr", "Français"]].map(function (l) { return "<button class='chip" + (state.lang === l[0] ? " on" : "") + "' data-l='" + l[0] + "'>" + l[1] + "</button>"; }).join("") + "</div></div>" +
        "<div class='field'><label>" + esc(t("theme")) + "</label><div class='chips'>" + [["light", t("light")], ["dark", t("dark")]].map(function (l) { return "<button class='chip" + (state.theme === l[0] ? " on" : "") + "' data-th='" + l[0] + "'>" + esc(l[1]) + "</button>"; }).join("") + "</div></div>" +
        "<div class='field'><label>" + esc(t("units")) + "</label>" + unitsSwitch() + "</div>" +
        "<button class='btn block' id='close'>OK</button></div>";
      m.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { state.lang = b.getAttribute("data-l"); sset("lang", state.lang); applyPrefs(); draw(); route(); }; });
      m.querySelectorAll("[data-th]").forEach(function (b) { b.onclick = function () { state.theme = b.getAttribute("data-th"); sset("theme", state.theme); applyPrefs(); draw(); }; });
      m.querySelectorAll("[data-units]").forEach(function (b) { b.onclick = function () { state.units = b.getAttribute("data-units"); sset("units", state.units); draw(); route(); }; });
      m.querySelector("#close").onclick = function () { m.remove(); };
    }
    m.onclick = function (e) { if (e.target === m) m.remove(); };
    draw(); document.body.appendChild(m);
  }
  function showDisclaimerOnce() {
    if (sget("agreed", false)) return;
    var m = document.createElement("div"); m.className = "modal";
    m.innerHTML = "<div class='sheet'><h3 style='margin-top:0'>⚠️ " + esc(t("disclaimer_t")) + "</h3><p style='line-height:1.6'>" + esc(t("disclaimer")) + "</p><button class='btn block' id='ag'>" + esc(t("agree")) + "</button></div>";
    document.body.appendChild(m);
    m.querySelector("#ag").onclick = function () { sset("agreed", true); m.remove(); };
  }

  // ---------- router ----------
  function route() {
    var h = location.hash.replace(/^#\/?/, ""), p = h.split("/");
    document.querySelectorAll(".bottombar a").forEach(function (a) { a.classList.toggle("active", (a.getAttribute("data-nav") === (p[0] || "home")) || (p[0] === "" && a.getAttribute("data-nav") === "home")); });
    $("#btnBack").style.visibility = h ? "visible" : "hidden";
    if (!state.catalog) return;
    if (p[0] === "s") viewSpecialty(p[1]);
    else if (p[0] === "d") viewDisease(decodeURIComponent(p[1] || ""), p[2]);
    else if (p[0] === "practice") viewPractice();
    else if (p[0] === "exams") viewExams();
    else if (p[0] === "exam") viewExam(p[1]);
    else if (p[0] === "about") viewAbout();
    else viewHome();
    view.focus({ preventScroll: true });
  }
  $("#btnBack").onclick = function () { if (history.length > 1) history.back(); else location.hash = "#/"; };
  $("#btnHome").onclick = function () { location.hash = "#/"; };
  $("#btnSettings").onclick = openSettings;
  window.addEventListener("hashchange", route);

  applyPrefs();
  loadCatalog().then(function (c) { route(); setTimeout(function () { if (!navigator.onLine) return; c.specialties.forEach(function (s) { s.topics.forEach(function (x) { if (x.available) fetch("content/d/" + encodeURIComponent(x.id) + ".json").catch(function () {}); }); }); }, 4000); }).catch(function () { view.innerHTML = "<div class='card center'><p>⚠️ Please connect to the internet the first time you open the app.</p></div>"; })
    .then(function () { setTimeout(function () { $("#splash").classList.add("hide"); showDisclaimerOnce(); }, 900); });

  if ("serviceWorker" in navigator) { window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); }); }
})();
