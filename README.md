# パック用テンプレート（beta ライン）

新しいパック repo の雛形。repo のルート = パックのルート。
**beta ライン前提**：`@minecraft/server` は製品版ゲームの Beta API
（`2.12.0-beta.1.26.66-stable`、ゲーム本体 1.26.66 世代）を exact で固定し、
shared は beta タグ `#v2.12.0-beta.1.26.66-2` を指す。
使うワールドでは実験トグル「Beta API」を有効にすること。

## 最初にやること

- `package.json` と `manifest.json` の `PACK-NAME-HERE` をパック名に変える。
- **manifest.json の UUID は両方とも新規に振り直す**（header と script モジュール）。
  テンプレートの `00000000-...` のままだとゲームに読み込めない。
- 必要な `@minecraft/*` が増えたら、devDependencies に exact ピンを足し、
  manifest.json の dependencies にも `"version": "beta"` で足す。
  世代は server `2.12.0-beta.1.26.66-stable` / server-ui `2.4.0-beta.1.26.66-stable` /
  debug-utilities・diagnostics・server-gametest `1.0.0-beta.1.26.66-stable`。

## 置き方

- このフォルダの中身をパック repo のルートに置く。
- `development_behavior_packs/<パック名>` から repo フォルダへ
  ジャンクションを張ると、ビルド結果がそのままゲームに読まれる。

## 使い方

```
npm install
npm run watch   # 保存のたびに scripts/main.js を再バンドル
npm run check   # 型チェック（tsc --noEmit）
npm run build   # 一回だけバンドル
```

## ルール

- ソースは `src/` の TypeScript のみ。`scripts/` はビルド成果物なので手で触らない。
- `scripts/main.js` はコミットする（clone しただけでゲームが読める状態にする）。
- manifest.json の script モジュールの entry は `scripts/main.js` を指すこと。
- 共通コードは `@hosikuzu/shared`（git 依存、タグ固定）から import する。
  パック側にコピーを作らない。
- shared のタグを上げるときは、先に `package-lock.json` と `node_modules` を
  消してから `npm install` する（lock が残っていると古いタグのままになる）。
- リリースのバージョンは manifest.json の header version に合わせる
  （.zip と .mcpack を付ける）。
