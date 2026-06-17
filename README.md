# YUNA MATSUBARA — Portfolio

松原 優恋（まつばら ゆな）の自己紹介・ポートフォリオサイト。
「やるか、やるか。」をテーマにした、ダーク・エディトリアル路線の1ページ構成サイトです。

🔗 **Live:** https://yugakume.github.io/yuna-matsubara/

## 構成

左固定ナビ＋大胆なビジュアルの縦スクロール1ページ。

- **Hero** — YUNA MATSUBARA / やるか、やるか。
- **About / Values / Strengths / Mind / Story / Activities / Project / Future / Contact**
- Interests・Favorites・Others Say を含む全12セクション

## 特徴

- 黒 × ピンク × 赤紫のダークトーン、ファッション誌のようなモード感
- フォント：Playfair Display（英字見出し）／ Shippori Mincho（情感パート）／ Noto Sans JP（本文）
- リッチな CSS アニメーション
  - スクロールプログレスバー / ドリフトする背景グラデーション / カーソル追従グロー
  - ヒーローの段階的フェードイン・パララックス
  - 流れるアウトラインのマーキー
  - 数字のカウントアップ、カードの3Dチルト＆スポットライト
  - マグネティックな LINE ボタン、タイムラインのパルス など
- `prefers-reduced-motion` に対応

## 技術

静的な HTML / CSS / JavaScript のみ。ビルド不要、GitHub Pages でそのまま配信。

```
index.html
assets/
  css/style.css
  js/main.js
images/
```

## ローカルで開く

```sh
python3 -m http.server 8000
# → http://localhost:8000
```
