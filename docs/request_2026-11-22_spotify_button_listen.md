# 依頼：Spotify のボタンの文言を「聴く」にする（2026-11-22・オーナー OK・Steve の音楽の相談から）

## なぜ
- オーナーの方針（11/22）＝第一段階は Spotify の中で聴かれ・保存され・推薦に乗ること（アルゴリズムのループ）に集中する。フォローはその先で自然に起きるもの。ボタンは1つのまま、「曲を全部聴きたい」という目的に素直に答える。
- ページの埋め込みは試聴（ログインしていないと一部だけ）で、曲を全部聴く道はこのボタンだけ。押した人の多くは、フォローしたい人ではなく聴きに行きたい人だった（押下 16 に対しフォロー +3・保存は +7）。
- 行き先（アーティストのページ）は今のままでよい。大きな再生ボタンで自分の曲が続けて流れ、11/27 以降は新曲 NEGAU が一番上に出る。

## やること
- `#follow-spotify` のボタンの文言を替える（`i18n.js` の `follow`・4言語）。オーナー OK の文言：
  - EN：Listen on Spotify
  - ID：Dengarkan di Spotify
  - JA：Spotify で聴く
  - ES：Escuchar en Spotify
- `index.html` の既定の文字（`data-i18n="follow"` の中身 `Follow on Spotify`）も EN と同じに。
- 行き先の URL（`https://open.spotify.com/artist/5FAwNVjJ845iEXphlAFnzU`・ふつうのリンク・`target="_blank"`）と、下の説明文（`hint`）は変えない。
- 中身の名前（id `follow-spotify`・i18n のキー `follow`）は、替えるなら替えてよい（このリポの判断）。

## 守ること
- ピクセルのイベント名は変えない。押したときに送る `SpotifyFollowClick` も名前はそのまま（Meta のカスタムコンバージョンと Steve の集計が名前で結びついている。意味は「Spotify を開いた」に変わるが、名前の付け替えは 11/27 の触る日に Steve と一緒に決める）。Engaged に数える並び（`ENGAGED_FROM`）も今のまま。
- 4言語とも同じ作り。iPhone の Instagram の中のブラウザで押して Spotify アプリが開くこと（11/21 に確かめた動き）が変わらないこと。
- 公開（push）の前に、変わる文言の全文と差分をオーナーに見せて承認を取る。

## 測るもの（Steve が毎朝読む）
- 押下の数（`SpotifyFollowClick`）は成果として読まない。成果は Spotify for Artists の保存・アクティブリスナー・推薦から来た再生の割合（約2日遅れ）。
- 公開した日時を Steve に伝える（比べる区切り）。

## 公開（2026-11-22 11:33 JST）
- オーナーの承認（Steve の音楽のセッションで「OK」）を受け、Steve がコミット 6489827 を main に取り込んで push した（サイトのセッションはメッセージを受けられない状態だったため）。11:34 に yamakenwild.com の index.html と i18n.js で「Listen on Spotify」を確認。
- Steve 側の区切り＝11/22 11:33。押下（SpotifyFollowClick）の意味はここから「Spotify を開いた（聴きに行った）」。
