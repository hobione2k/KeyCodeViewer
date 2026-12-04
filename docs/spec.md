# 仕様

## 動作環境

* ブラウザ上でローカル動作（`index.html` を直接開いて利用）
* サーバ・ビルド不要、外部ライブラリ不使用

## ディレクトリ構成

* `index.html` : 画面
* `css/style.css` : スタイル
* `js/main.js` : キー入力処理

## 機能

### キーコードの表示

入力されたキーの情報を `keydown` イベントから取得して表示する。

* 表示項目
  * `event.key`
  * `event.code`
  * `event.keyCode`
  * `event.which`
  * `event.location`（数値と名称: STANDARD / LEFT / RIGHT / NUMPAD）
  * `event.repeat`
* 最後に押したキーを大きく表示
* Space キーは `Space` と表記
* ブラウザ既定動作（スクロール、ショートカット等）は `preventDefault` で抑止
  * OS 予約のショートカット（例: Alt+Tab、Ctrl+Alt+Del）は取得不可

### 修飾キー表示

* Shift / Ctrl / Alt / Meta の押下状態を点灯表示
* ウィンドウのフォーカス喪失時は全て消灯

### 入力履歴

* 直近 20 件を新しい順に表示（key / code / keyCode / 修飾キー）
* キーリピートによる連続入力は記録しない
* クリアボタンで履歴を消去

### 値のコピー

* 各項目のカードをクリックすると値をクリップボードへコピー
* クリップボード API が利用不可の環境では何もしない
