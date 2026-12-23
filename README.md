# ミニ不思議ダンジョン（分割版）

トルネコ風の不思議のダンジョン（ローグライク）。妖怪がテーマの、ブラウザで遊べるゲームです。

- index.html … 画面の骨組み
- style.css … 見た目（CSS）
- game.js … ゲーム本体（約2,900行のJavaScript）
- images/ … 画像（135枚）
  - bg_menu … タイトル背景 / story_bg* … 物語の背景 / hero_* … 主人公・九尾の立ち絵と顔
  - sprite_名前_d/r/u … ダンジョンのキャラ（d=正面, r=横, u=背面）
  - ui_* … アイコン・ボタン類 / art_* … 町と牧場の背景・素材 / dt_* … ダンジョンの壁・床・飾り / stair … 階段

## 遊び方・編集のしかた
index.html をブラウザで開くだけで動きます（ダブルクリックでOK）。
編集は VS Code などで game.js / style.css を開き、保存してブラウザを再読み込みします。
VS Code の拡張「Live Server」を使うと、保存のたびに自動で更新されます。
画像を差し替えるときは、同じ名前・同じ形式で images/ に上書きしてください。

## GitHub Pages で公開する場合
1. このフォルダの中身をリポジトリに push する
2. リポジトリの Settings → Pages → Branch を main / (root) にして保存する
3. 表示された URL で遊べます

## デバッグ用スイッチ（game.js の冒頭付近）
DEBUG_UNLOCK_ALL / DEX_OPEN_ALL / MEM_OPEN_ALL は、いまはすべて false（通常プレイ）です。
動作チェックで全部開放したいときだけ true にしてください。

## 注意
ブラウザのセーブデータは、開く場所（URLやファイルの場所）ごとに別々です。
