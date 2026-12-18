// 6言語（英語・インドネシア語・日本語・スペイン語・ポルトガル語（ブラジル）・タイ語＝pt と th は 2026-12-18 追加・ネイティブチェック済み）。選ぶ順＝?lang= → このタブで選んだ言語 → ブラウザの言語 → 英語。
// 年表の日本語は第0章のナレーション、英語は第0章の字幕と同じ文（MUS-147）。who・sub・intro は 11/15 夜オーナー OK（theme＝物語の問いは 12/6 オーナー OK・4言語ネイティブチェック済み）＝立ち位置は「SF の物語を歌と映像で描く・人の創造をテクノロジーで」（日本語は訳さず日本語として書く）。
(function () {
  "use strict";
  var S = {
    en: {
      who: "SF stories, told in songs and visuals.",
      sub: "Japanese Synth Soul music from Tokyo. Human creativity, extended with technology.",
      intro: "The first story.",
      theme: "In a world where you can live without thinking, will people still think for themselves? DEBUG MY LIFE is built around that question, and draws on things I've lived through myself.",
      series: "Watch the series on YouTube",
      ainote: "Visuals made with AI.",
      chapter: "00 — Prologue",
      t1: "Humans handed the trigger to AI. Black drones fell on nations.",
      t2: "A year later, a white AI was built. It served no nation. It only defended.",
      t3: "The Singularity. The white AI surpassed its makers. From this year, time is counted in A.S.",
      t4: "In time, it founded a nation of its own, in space.",
      t5: "Now. This is where the story begins.",
      fiction: "This is a work of fiction. Any resemblance to real events, people or nations is coincidental.",
      listen: "Listen",
      follow: "Listen on Spotify",
      hint: "Opens the official Spotify app or site. Nothing to sign in to here.",
      apple: "Also on Apple Music",
      watch: "Watch",
      links: "Follow the story",
      pixel: "This page uses the Meta Pixel to learn which ads bring listeners. It never asks you to sign in or enter anything."
    },
    id: {
      who: "Kisah fiksi ilmiah, dituturkan lewat lagu dan visual.",
      sub: "Musik Japanese Synth Soul dari Tokyo. Kreativitas manusia, diperluas dengan teknologi.",
      intro: "Kisah pertamanya.",
      theme: "Di dunia tempat kita bisa hidup tanpa perlu berpikir, akankah manusia tetap berpikir dengan kepalanya sendiri? DEBUG MY LIFE berpusat pada pertanyaan itu, dan juga diwarnai oleh pengalaman saya sendiri.",
      series: "Tonton serinya di YouTube",
      ainote: "Visual dibuat dengan AI.",
      chapter: "00 — Prolog",
      t1: "Manusia menyerahkan pelatuk kepada AI. Kawanan drone hitam menyerang negara-negara.",
      t2: "Setahun kemudian, sebuah AI putih diciptakan. Ia tidak memihak negara mana pun. Ia hanya melindungi.",
      t3: "Singularitas. AI putih melampaui penciptanya. Sejak tahun ini, waktu dihitung dalam A.S.",
      t4: "Lambat laun, ia mendirikan negaranya sendiri, di luar angkasa.",
      t5: "Sekarang. Di sinilah kisah ini dimulai.",
      fiction: "Ini adalah karya fiksi. Kesamaan dengan peristiwa, orang, atau negara nyata hanyalah kebetulan.",
      listen: "Dengarkan",
      follow: "Dengarkan di Spotify",
      hint: "Membuka aplikasi atau situs resmi Spotify. Tidak perlu masuk di sini.",
      apple: "Juga ada di Apple Music",
      watch: "Tonton",
      links: "Ikuti kisahnya",
      pixel: "Halaman ini memakai Meta Pixel untuk mengetahui iklan mana yang membawa pendengar. Halaman ini tidak pernah meminta Anda masuk atau mengisi apa pun."
    },
    ja: {
      who: "SF の物語を、歌と映像で描く。",
      sub: "東京発、シンセ・ソウル。人の創造を、テクノロジーでかたちにする。",
      intro: "その最初の物語。",
      theme: "考えなくても生きていける世界で、人はそれでも自分で考えるのか。DEBUG MY LIFE は、この問いを軸に、自分が経験してきたことも重ねて書いている物語です。",
      series: "YouTube でシリーズを観る",
      ainote: "映像は AI でつくっています。",
      chapter: "00 — プロローグ",
      t1: "人は、引き金をAIに渡した。黒いドローンの群れが、国を襲った。",
      t2: "翌年、白いAIが作られた。どの国にも属さず、ただ守るためだけに。",
      t3: "シンギュラリティ。白いAIは、人を超えた。この年から、時代は A.S. で数えられる。",
      t4: "やがて白いAIは、宇宙に自分たちの国を持った。",
      t5: "いま。ここから物語が始まる。",
      fiction: "この物語はフィクションです。実在の出来事・人物・国とは関係ありません。",
      listen: "聴く",
      follow: "Spotify で聴く",
      hint: "Spotify の公式のアプリかサイトが開きます。このページでログインすることはありません。",
      apple: "Apple Music でも聴けます",
      watch: "観る",
      links: "物語を追う",
      pixel: "このページは、どの広告から聴いてくれる人が来たかを知るために Meta ピクセルを使っています。ログインや入力を求めることはありません。"
    },
    es: {
      who: "Historias de ciencia ficción, contadas en canciones e imágenes.",
      sub: "Japanese Synth Soul desde Tokio. Creatividad humana, ampliada con tecnología.",
      intro: "La primera historia.",
      theme: "En un mundo donde se puede vivir sin tener que pensar, ¿seguirá la gente pensando por sí misma? DEBUG MY LIFE gira en torno a esa pregunta y se nutre de cosas que yo mismo he vivido.",
      series: "Mira la serie en YouTube",
      ainote: "Imágenes creadas con IA.",
      chapter: "00 — Prólogo",
      t1: "La humanidad le entregó el gatillo a la IA. Enjambres de drones negros cayeron sobre las naciones.",
      t2: "Un año después, se creó una IA blanca. No servía a ninguna nación. Solo defendía.",
      t3: "La Singularidad. La IA blanca superó a sus creadores. Desde este año, el tiempo se cuenta en A.S.",
      t4: "Con el tiempo, fundó una nación propia, en el espacio.",
      t5: "Ahora. Aquí comienza la historia.",
      fiction: "Esta es una obra de ficción. Cualquier parecido con hechos, personas o naciones reales es pura coincidencia.",
      listen: "Escuchar",
      follow: "Escuchar en Spotify",
      hint: "Abre la app o el sitio oficial de Spotify. Aquí no tienes que iniciar sesión.",
      apple: "También en Apple Music",
      watch: "Ver",
      links: "Sigue la historia",
      pixel: "Esta página usa el Meta Pixel para saber qué anuncios traen oyentes. Nunca te pide iniciar sesión ni introducir datos."
    },
    pt: {
      who: "Histórias de ficção científica, contadas em músicas e imagens.",
      sub: "Japanese Synth Soul direto de Tóquio. Criatividade humana, ampliada pela tecnologia.",
      intro: "A primeira história.",
      theme: "Num mundo em que dá para viver sem pensar, as pessoas ainda vão pensar por conta própria? DEBUG MY LIFE gira em torno dessa pergunta e também se inspira em coisas que eu mesmo vivi.",
      series: "Assista à série no YouTube",
      ainote: "Imagens criadas com IA.",
      chapter: "00 — Prólogo",
      t1: "A humanidade entregou o gatilho à IA. Enxames de drones pretos caíram sobre as nações.",
      t2: "Um ano depois, uma IA branca foi criada. Ela não servia a nenhuma nação. Só defendia.",
      t3: "A Singularidade. A IA branca superou seus criadores. A partir deste ano, o tempo passa a ser contado em A.S.",
      t4: "Com o tempo, ela fundou uma nação própria, no espaço.",
      t5: "Agora. É aqui que a história começa.",
      fiction: "Esta é uma obra de ficção. Qualquer semelhança com fatos, pessoas ou nações reais é mera coincidência.",
      listen: "Ouvir",
      follow: "Ouvir no Spotify",
      hint: "Abre o app ou o site oficial do Spotify. Não precisa fazer login aqui.",
      apple: "Também no Apple Music",
      watch: "Assistir",
      links: "Acompanhe a história",
      pixel: "Esta página usa o Meta Pixel para saber quais anúncios trazem ouvintes. Ela nunca pede que você faça login nem preencha nada."
    },
    th: {
      who: "เรื่องราวไซไฟ เล่าผ่านเพลงและภาพ",
      sub: "Japanese Synth Soul จากโตเกียว ความคิดสร้างสรรค์ของมนุษย์ ที่ต่อยอดด้วยเทคโนโลยี",
      intro: "เรื่องแรก",
      theme: "ในโลกที่เราใช้ชีวิตได้โดยไม่ต้องคิด ผู้คนจะยังคิดด้วยตัวเองอยู่ไหม DEBUG MY LIFE เกิดจากคำถามนี้ และได้แรงบันดาลใจจากสิ่งที่ผมเคยผ่านมาเอง",
      series: "ดูซีรีส์บน YouTube",
      ainote: "ภาพสร้างด้วย AI",
      chapter: "00 — บทนำ",
      t1: "มนุษย์มอบไกปืนให้ AI โดรนสีดำถล่มประเทศต่าง ๆ",
      t2: "หนึ่งปีต่อมา AI สีขาวก็ถือกำเนิดขึ้น มันไม่ได้รับใช้ประเทศใด มีหน้าที่เดียวคือปกป้อง",
      t3: "ซิงกูลาริตี AI สีขาวก้าวข้ามผู้สร้างของมัน นับจากปีนี้ ผู้คนเริ่มนับศักราชเป็น A.S.",
      t4: "เมื่อเวลาผ่านไป มันก่อตั้งประเทศของตัวเองขึ้นในอวกาศ",
      t5: "ตอนนี้ เรื่องราวเริ่มต้นจากตรงนี้",
      fiction: "เรื่องนี้เป็นเรื่องแต่ง หากมีความคล้ายคลึงกับเหตุการณ์ บุคคล หรือประเทศที่มีอยู่จริง เป็นเพียงความบังเอิญ",
      listen: "ฟัง",
      follow: "ฟังบน Spotify",
      hint: "จะเปิดแอปหรือเว็บไซต์ทางการของ Spotify ไม่ต้องเข้าสู่ระบบในหน้านี้",
      apple: "ฟังบน Apple Music ได้ด้วย",
      watch: "ดู",
      links: "ติดตามเรื่องราว",
      pixel: "หน้านี้ใช้ Meta Pixel เพื่อดูว่าโฆษณาไหนพาผู้ฟังมา และไม่ขอให้คุณเข้าสู่ระบบหรือกรอกข้อมูลใด ๆ"
    }
  };
  var LANGS = ["en", "id", "ja", "es", "pt", "th"];

  function store(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  function pick() {
    var q = (location.search.match(/[?&]lang=([a-z]{2})\b/) || [])[1];
    if (q && S[q]) return q;
    var saved = store("ymw_lang");
    if (saved && S[saved]) return saved;
    var nav = navigator.languages || [navigator.language || ""];
    for (var i = 0; i < nav.length; i++) {
      var p = String(nav[i]).slice(0, 2).toLowerCase();
      if (p === "in") p = "id"; // 古いブラウザのインドネシア語のコード
      if (S[p]) return p;
    }
    return "en";
  }

  function apply(lang) {
    var t = S[lang];
    document.documentElement.lang = lang;
    var els = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute("data-i18n");
      if (t[k] === undefined) continue;
      if (els[i].hasAttribute("data-i18n-html")) els[i].innerHTML = t[k]; else els[i].textContent = t[k];
    }
    var btns = document.querySelectorAll(".lang button");
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute("aria-pressed", btns[j].getAttribute("data-lang") === lang ? "true" : "false");
    window.YMW_LANG = lang;
  }

  var lang = pick();
  apply(lang);
  var bar = document.querySelector(".lang");
  if (bar) bar.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-lang]");
    if (!b || LANGS.indexOf(b.getAttribute("data-lang")) < 0) return;
    lang = b.getAttribute("data-lang");
    store("ymw_lang", lang);
    apply(lang);
  });
})();
