// パックの入口。イベントハンドラの登録はここ（main）に集め、
// 実際の処理は modules 側の関数に寄せる（従来のパターンを踏襲）。
import { system } from "@minecraft/server";

// 共通コードはこう取り込む（バンドル時に中へ入る）:
// import { ... } from "@hosikuzu/shared";

system.runInterval(() => {
  // tick ごとの処理はここから各モジュールへ
}, 20);
