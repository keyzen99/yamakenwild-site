// YAMAKEN.WILD 公式ページの計測（MUS-147）。
// ページの上の行動を Meta のピクセルへ送り、広告が「曲を自分で聴いた人」を学べるようにする。
// 送る行動は1回の訪問で各1回だけ。PIXEL_ID が空のあいだは送らず、?debug=1 の画面と console に出すだけ。
(function () {
  "use strict";

  var CONFIG = {
    PIXEL_ID: "2274349289802625",                   // YW の広告アカウントのピクセル「YAMAKEN.WILD site」（2026-11-14 作成）
    SPOTIFY_URI: "spotify:track:4TaaLWomTcllzluAO1UCKx", // いま推す1曲＝NEGAU（2026-12-19 TAIFU から替えた・MUS-127）
    TRACK_NAME: "NEGAU",
    YOUTUBE_ID: "_qfEIYR7e1Q",                      // DEBUG MY LIFE 第0章（プロローグ）のショート
    READ_MS: 10000,                                 // Read10s＝画面が見えている時間の合計
    LISTEN_MS: 20000                                // Listen＝実際に再生が進んだ時間の合計（未ログインは30秒の試聴）
  };

  var ENGAGED_FROM = ["Listen", "YouTubePlay", "YouTubeSeriesClick", "SpotifyFollowClick"];
  var DEBUG = /[?&]debug=1\b/.test(location.search);
  // 公開のページだけがピクセルへ送る（手元の確認 localhost などの行動を広告の学習に混ぜない）
  var LIVE = /(^|\.)yamakenwild\.com$/.test(location.hostname);
  var fired = {};
  var debugEl = document.getElementById("debug");
  var debugLines = [];
  if (DEBUG && debugEl) debugEl.hidden = false;

  function log(msg) {
    var line = new Date().toTimeString().slice(0, 8) + " " + msg;
    if (window.console) console.log("[ymw] " + line);
    if (DEBUG && debugEl) { debugLines.push(line); debugEl.textContent = debugLines.slice(-10).join("\n"); }
  }

  // ---- Meta のピクセル（ID があるときだけ読み込む） ----
  if (CONFIG.PIXEL_ID && LIVE) {
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    /* eslint-enable */
    window.fbq("set", "autoConfig", false, CONFIG.PIXEL_ID); // 自動イベント（ボタンのクリック等の推測）を送らない＝決めた6つだけで学ばせる
    window.fbq("init", CONFIG.PIXEL_ID);
  }

  // 同じタブのあいだは各1回だけ（再読み込みで水増ししない）。sessionStorage が使えない環境ではページ内だけで防ぐ
  function once(name) {
    if (fired[name]) return false;
    fired[name] = true;
    try {
      if (sessionStorage.getItem("ymw_sent_" + name)) return false;
      sessionStorage.setItem("ymw_sent_" + name, "1");
    } catch (e) { /* 使えなければページ内の印だけ */ }
    return true;
  }

  function send(name, params) {
    if (!once(name)) return;
    params = params || {};
    if (window.YMW_LANG) params.lang = window.YMW_LANG;
    if (CONFIG.PIXEL_ID && window.fbq) {
      if (name === "PageView") window.fbq("track", "PageView");
      else window.fbq("trackCustom", name, params);
    }
    log("event " + name + " " + JSON.stringify(params) + (CONFIG.PIXEL_ID && LIVE ? "" : "（送っていない＝公開のページではない）"));
    // Engaged＝音楽に向かって一歩動いた（聴いた・YouTube を見た／開いた・Spotify のページを開いた）の最初の1回。広告の目標（MUS-149・2026-11-17）
    if (ENGAGED_FROM.indexOf(name) >= 0) send("Engaged", { via: name });
  }

  send("PageView");

  // ---- Read10s：画面が見えている時間を足していく ----
  var visibleMs = 0;
  var readTimer = setInterval(function () {
    if (document.visibilityState === "visible") visibleMs += 1000;
    if (visibleMs >= CONFIG.READ_MS) { send("Read10s"); clearInterval(readTimer); }
  }, 1000);

  // ---- Spotify の埋め込み（iFrame API）：SpotifyPlay と Listen ----
  var heardMs = 0, lastPos = null, lastLoggedSec = -1;
  window.onSpotifyIframeApiReady = function (IFrameAPI) {
    var el = document.getElementById("spotify-embed");
    IFrameAPI.createController(el, { uri: CONFIG.SPOTIFY_URI, width: "100%", height: 152 }, function (controller) {
      log("spotify ready " + CONFIG.SPOTIFY_URI);
      controller.addListener("playback_update", function (e) {
        var d = e && e.data;
        if (!d) return;
        if (!d.isPaused && !d.isBuffering) {
          send("SpotifyPlay", { track: CONFIG.TRACK_NAME });
          // 再生が自然に進んだ分だけ足す（シークで飛んだ分は数えない）
          if (lastPos !== null && d.position > lastPos && d.position - lastPos < 5000) heardMs += d.position - lastPos;
          var sec = Math.floor(heardMs / 1000);
          if (DEBUG && sec !== lastLoggedSec && sec % 5 === 0) { lastLoggedSec = sec; log("spotify heard " + sec + "s（位置 " + Math.round(d.position / 1000) + "s）"); }
          if (heardMs >= CONFIG.LISTEN_MS) send("Listen", { track: CONFIG.TRACK_NAME, seconds: Math.round(heardMs / 1000) });
        }
        lastPos = d.position;
      });
    });
  };
  var sp = document.createElement("script");
  sp.src = "https://open.spotify.com/embed/iframe-api/v1";
  sp.async = true;
  document.body.appendChild(sp);

  // ---- YouTube のシリーズ（再生リスト）へ ----
  var series = document.getElementById("series-youtube");
  if (series) series.addEventListener("click", function () { send("YouTubeSeriesClick"); });

  // ---- Spotify のボタン（Listen on Spotify）：open.spotify.com のふつうのリンクのまま ----
  // 文言は 2026-11-22 に「フォロー」から「聴く」へ。送るイベント名 SpotifyFollowClick は Meta のカスタムコンバージョンと Steve の集計が名前で結びついているので変えない（意味は「Spotify を開いた」）
  // iPhone の Instagram の中でも、このリンクを押せば Spotify アプリが開く（2026-11-21 オーナーの実機）。
  // spotify: で開いて自動で open.spotify.com へ切り替える作りは、Instagram の中で「ウェブサイトを読み込めませんでした」になった＝使わない
  var follow = document.getElementById("follow-spotify");
  if (follow) follow.addEventListener("click", function () { send("SpotifyFollowClick", { track: CONFIG.TRACK_NAME }); });

  // ---- Apple Music（控えめ・2026-11-21）：AppleMusicClick。Engaged には数えない（広告の目標に入れるかは 11/27 に決める） ----
  var apple = document.querySelectorAll("a.apple-music");
  for (var a = 0; a < apple.length; a++) apple[a].addEventListener("click", function () { send("AppleMusicClick", { place: this.getAttribute("data-place") }); });

  // ---- YouTube のプロローグ：見える位置に来たら読み込む・再生したら YouTubePlay ----
  function loadYouTube() {
    window.onYouTubeIframeAPIReady = function () {
      /* global YT */
      new YT.Player("youtube-embed", {
        host: "https://www.youtube-nocookie.com",
        videoId: CONFIG.YOUTUBE_ID,
        playerVars: { rel: 0, playsinline: 1 },
        events: {
          onStateChange: function (e) { if (e.data === 1) send("YouTubePlay", { video: CONFIG.YOUTUBE_ID }); }
        }
      });
      log("youtube ready " + CONFIG.YOUTUBE_ID);
    };
    var yt = document.createElement("script");
    yt.src = "https://www.youtube.com/iframe_api";
    yt.async = true;
    document.body.appendChild(yt);
  }
  var ytBox = document.getElementById("youtube-embed");
  if ("IntersectionObserver" in window && ytBox) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (x) { return x.isIntersecting; })) { io.disconnect(); loadYouTube(); }
    }, { rootMargin: "200px" });
    io.observe(ytBox);
  } else {
    loadYouTube();
  }
})();
