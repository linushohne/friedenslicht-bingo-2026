import { fields, shuffle, wins, isGame } from './game.mjs';

const key = 'friedenslicht-bingo-2026-v1';
const board = document.querySelector('#board');
const status = document.querySelector('#status');
const saved = document.querySelector('#saved');
let game;
try { game = JSON.parse(localStorage.getItem(key)); } catch { /* start fresh */ }
if (!isGame(game)) game = {card: shuffle(), marks: []};
let marks = new Set(game.marks);

function save() {
  try {
    localStorage.setItem(key, JSON.stringify({card: game.card, marks: [...marks]}));
    saved.textContent = 'Deine Karte und Treffer bleiben in diesem Browser gespeichert.';
  } catch {
    saved.textContent = 'Speichern ist nicht verfügbar. Lass die Seite für diese Runde geöffnet.';
  }
}
function update() {
  const lines = wins(marks);
  const winning = new Set(lines.flat());
  [...board.children].forEach((button, i) => {
    button.setAttribute('aria-pressed', String(marks.has(i)));
    button.classList.toggle('winning', winning.has(i));
  });
  status.textContent = `${lines.length ? 'Bingo! · ' : ''}${marks.size} von ${fields.length} markiert`;
  save();
}
function draw() {
  board.replaceChildren(...game.card.map((id, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = fields[id];
    button.addEventListener('click', () => {
      if (marks.has(i)) marks.delete(i);
      else marks.add(i);
      update();
    });
    return button;
  }));
  update();
}
document.querySelector('#new').addEventListener('click', () => {
  if (marks.size && !window.confirm('Neue Karte mischen? Deine bisherigen Treffer gehen dabei verloren.')) return;
  const card = shuffle();
  if (card.every((id, i) => id === game.card[i])) card.push(card.shift());
  game = {card, marks: []};
  marks = new Set();
  draw();
});
draw();
