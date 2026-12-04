'use strict';

// 履歴の最大保持件数
const HISTORY_LIMIT = 20;

// event.location の数値を名称に変換するための対応表
const LOCATION_NAMES = {
  0: 'STANDARD',
  1: 'LEFT',
  2: 'RIGHT',
  3: 'NUMPAD',
};

// 表示先の要素をまとめて取得
const el = {
  heroKey: document.getElementById('hero-key'),
  heroCode: document.getElementById('hero-code'),
  key: document.getElementById('val-key'),
  code: document.getElementById('val-code'),
  keyCode: document.getElementById('val-keycode'),
  which: document.getElementById('val-which'),
  location: document.getElementById('val-location'),
  repeat: document.getElementById('val-repeat'),
  modShift: document.getElementById('mod-shift'),
  modCtrl: document.getElementById('mod-ctrl'),
  modAlt: document.getElementById('mod-alt'),
  modMeta: document.getElementById('mod-meta'),
  historyBody: document.getElementById('history-body'),
  clearHistory: document.getElementById('clear-history'),
};

// 空白キーなど見えない文字を判別できる表記に変換
function displayKey(key) {
  if (key === ' ') return 'Space';
  return key;
}

// 押下中の修飾キーを "Shift+Ctrl" のような文字列にまとめる
function modifierText(e) {
  const mods = [];
  if (e.shiftKey) mods.push('Shift');
  if (e.ctrlKey) mods.push('Ctrl');
  if (e.altKey) mods.push('Alt');
  if (e.metaKey) mods.push('Meta');
  return mods.join('+');
}

// 修飾キーの点灯状態を更新
function updateModifiers(e) {
  el.modShift.classList.toggle('on', e.shiftKey);
  el.modCtrl.classList.toggle('on', e.ctrlKey);
  el.modAlt.classList.toggle('on', e.altKey);
  el.modMeta.classList.toggle('on', e.metaKey);
}

// キー情報を各表示欄へ反映
function showKeyInfo(e) {
  el.heroKey.textContent = displayKey(e.key);
  el.heroCode.textContent = `${e.keyCode} / ${e.code || '(なし)'}`;
  el.key.textContent = JSON.stringify(e.key);
  el.code.textContent = e.code || '(なし)';
  el.keyCode.textContent = e.keyCode;
  el.which.textContent = e.which;
  el.location.textContent = `${e.location} (${LOCATION_NAMES[e.location] ?? 'UNKNOWN'})`;
  el.repeat.textContent = e.repeat;
}

// 履歴テーブルの先頭に1行追加し、上限を超えた分は削除
function addHistory(e) {
  const row = document.createElement('tr');
  [displayKey(e.key), e.code || '(なし)', e.keyCode, modifierText(e) || '-'].forEach((text) => {
    const cell = document.createElement('td');
    cell.textContent = text;
    row.appendChild(cell);
  });
  el.historyBody.prepend(row);
  while (el.historyBody.rows.length > HISTORY_LIMIT) {
    el.historyBody.deleteRow(-1);
  }
}

// キー押下時の処理（ブラウザ既定動作を抑止して全キーを取得）
window.addEventListener('keydown', (e) => {
  e.preventDefault();
  showKeyInfo(e);
  updateModifiers(e);
  // 押しっぱなしによる連続入力は履歴に残さない
  if (!e.repeat) addHistory(e);
});

// キーを離したときは修飾キーの表示のみ更新
window.addEventListener('keyup', (e) => {
  updateModifiers(e);
});

// ウィンドウからフォーカスが外れたら修飾キー表示をリセット（Alt+Tab 対策）
window.addEventListener('blur', () => {
  [el.modShift, el.modCtrl, el.modAlt, el.modMeta].forEach((m) => m.classList.remove('on'));
});

// カードクリックで値をクリップボードへコピー
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', async () => {
    const value = card.querySelector('.value').textContent;
    try {
      await navigator.clipboard.writeText(value);
      card.classList.add('copied');
      setTimeout(() => card.classList.remove('copied'), 600);
    } catch {
      // file:// 等でクリップボードが使えない環境では何もしない
    }
  });
});

// 履歴クリアボタンの処理
el.clearHistory.addEventListener('click', (e) => {
  el.historyBody.innerHTML = '';
  // ボタンにフォーカスが残ると Space/Enter で再クリックされるため外す
  e.currentTarget.blur();
});
