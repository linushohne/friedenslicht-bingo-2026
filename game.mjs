export const fields = Object.freeze([
  'Mikro funktioniert nicht', 'Verspäteter Start', 'Jemand kommt zu spät', 'Man versteht nichts',
  'Weihnachtsmütze auf', 'Lauter Huster', 'Singt im falschen Ton', 'Licht geht aus',
  'Einer landet in der Tagesschau', 'Jemand verspricht sich', 'Jemand schreit laut', 'Stehen bleiben beim Hinsetzen',
  'Jemand stolpert, wenn das Friedenslicht kommt', 'Handy klingelt', 'Ich bin eingeschlafen', 'Jemand fängt an zu lachen',
]);
const ids = fields.map((_, i) => i);
const lines = [
  ...[0,1,2,3].map(row => [0,1,2,3].map(col => row * 4 + col)),
  ...[0,1,2,3].map(col => [0,1,2,3].map(row => row * 4 + col)),
  [0,5,10,15], [3,6,9,12],
];
export function shuffle(random = Math.random) {
  const card = [...ids];
  for (let i = card.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [card[i], card[j]] = [card[j], card[i]];
  }
  return card;
}
export function wins(marks) {
  return lines.filter(line => line.every(i => marks.has(i)));
}
export function isGame(game) {
  const valid = i => Number.isInteger(i) && i >= 0 && i < fields.length;
  return Boolean(game && Array.isArray(game.card) && game.card.length === fields.length &&
    new Set(game.card).size === fields.length && game.card.every(valid) &&
    Array.isArray(game.marks) && game.marks.every(valid));
}
