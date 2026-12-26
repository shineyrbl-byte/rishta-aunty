// Rishta Aunty: say yes or no, and keep all four meters away from both ends.
import { rng } from './rng.js';
export const METERS = { family: 'Family', money: 'Money', style: 'Style', peace: 'Peace' };
const E = (family = 0, money = 0, style = 0, peace = 0) => ({ family, money, style, peace });
// who, line, [no: label, effect, reply], [yes: label, effect, reply]
export const CARDS = [
  ['aunty', 'Beta, can you make round rotis?', ['They look like Australia', E(-14, 0, 8, 6), 'Geography is also a skill.'], ['Perfectly round', E(14, 0, -6, -12), 'Good. Twenty people are coming at seven.']],
  ['mummy', 'Sharma ji\'s son bought a second car. Say something.', ['I have a bus pass', E(-10, 10, -10, 8), 'He has two EMIs, says Papa.'], ['I am buying three', E(12, -20, 14, -4), 'You do not even have parking.']],
  ['aunty', 'What is your salary? Just between us and the whole colony.', ['That is private', E(-12, 4, 0, 12), 'So it is low. I will tell everyone.'], ['Add a zero to it', E(10, -10, 14, -12), 'Now your cousin wants a loan.']],
  ['papa', 'Will you join the family business? It is mostly umbrellas.', ['I have other dreams', E(-18, -4, 10, 6), 'Dreams do not keep rain away.'], ['I love umbrellas', E(16, 14, -14, -6), 'You start at five in the morning.']],
  ['cousin', 'I started a podcast. Will you be a guest?', ['My throat hurts', E(-8, 0, -6, 14), 'I will do an episode about that.'], ['Of course, bhai', E(8, -4, 14, -14), 'It went on for four hours.']],
  ['aunty', 'Why is your photo with a goat?', ['Delete it at once', E(6, 0, -12, 4), 'The goat was the best part.'], ['The goat is a friend', E(-6, 0, 14, 4), 'The goat has a proposal now.']],
  ['mummy', 'Eat one more paratha.', ['I am full', E(-14, 0, 6, -6), 'She has stopped talking to you.'], ['Give me two', E(14, 0, -10, 8), 'She sent a third one anyway.']],
  ['landlord', 'Rent goes up this month. Love goes up too.', ['I will move out', E(0, 12, -6, -16), 'You now live with your cousin.'], ['Fine, take it', E(0, -18, 6, 12), 'He fixed nothing, with a smile.']],
  ['aunty', 'Do you drink? Tell the truth.', ['Only chai', E(12, 0, -8, 4), 'How many cups? This is also a habit.'], ['Only at weddings', E(-14, 0, 12, 2), 'There are forty weddings this month.']],
  ['cousin', 'Lend me some money. I have an app idea.', ['I am broke', E(-10, 12, -6, 6), 'He told the family group.'], ['How much?', E(12, -18, 4, -4), 'The app is a torch.']],
  ['papa', 'I shared your photo on the family group.', ['Why this one?', E(-10, 0, 10, -8), 'It has eighty good mornings under it.'], ['Thank you, Papa', E(14, 0, -14, 4), 'He is now sharing your marksheet.']],
  ['aunty', 'Sing one song. Everyone is waiting.', ['I have a cold', E(-10, 0, -8, 12), 'She sang instead. For an hour.'], ['Sing loudly', E(10, 0, 12, -14), 'The neighbours also came, with questions.']],
  ['mummy', 'Pandit ji says Tuesday is lucky for haircuts.', ['I like my hair', E(-10, 4, 14, 0), 'It is now called a phase.'], ['Cut it short', E(12, -4, -14, 0), 'You look like your school photo.']],
  ['cousin', 'Goa trip! Only you are left to confirm.', ['I have work', E(6, 10, -14, -4), 'It was cancelled anyway.'], ['Booked!', E(-10, -16, 16, 8), 'It was only you who confirmed.']],
  ['landlord', 'Water comes only from five to six in the morning.', ['Shout at him', E(0, 4, 4, -14), 'Now it is four to five.'], ['Buy buckets', E(4, -8, -6, 12), 'You own eleven buckets.']],
  ['aunty', 'The other family wants a video of you walking.', ['Absolutely not', E(-16, 0, 8, 12), 'They said the refusal had a nice walk.'], ['In slow motion', E(8, -6, 16, -8), 'It has background music now.']],
  ['papa', 'Fill in this form for a government job.', ['No thanks', E(-16, -4, 10, 6), 'He has already filled it.'], ['Three copies ready', E(16, 10, -10, -10), 'The exam is in 2031.']],
  ['mummy', 'Guests are here. Come and touch everyone\'s feet.', ['Hide in the bathroom', E(-14, 0, 0, 14), 'They waited. They brought luggage.'], ['Touch all of them', E(16, 8, -4, -10), 'You got envelopes. Mummy took them.']],
  ['aunty', 'Do you believe in love marriage?', ['Only in arranged', E(12, 4, -12, 2), 'Good. I have a list.'], ['Yes, fully', E(-16, 0, 14, 4), 'She fainted, but gently.']],
  ['cousin', 'Come dance at my sangeet. Practice is daily.', ['My knee is weak', E(-12, 4, -8, 10), 'Aunty sent you an oil.'], ['Front row!', E(12, -8, 14, -14), 'You are now the choreographer.']],
  ['landlord', 'Someone complained about your music.', ['It was the pressure cooker', E(4, 0, -4, 8), 'He asked for the recipe.'], ['Play it louder', E(-8, -8, 14, -10), 'He joined in. It was worse.']],
  ['papa', 'Gold or a mutual fund?', ['Gold', E(12, -8, 8, 0), 'Mummy is wearing the investment.'], ['Mutual fund', E(-8, 16, -6, 2), 'He asks for its price every hour.']],
];
export const GOAL = 16;
export const ENDINGS = {
  family: ['The family group removed you. It is very quiet.', 'The family loves you so much that forty of them moved in.'], money: ['You are paying for this rishta in instalments.', 'You became so rich that everybody is now your uncle.'],
  style: ['You were mistaken for the furniture.', 'You are too stylish. No mirror will let you leave.'], peace: ['You are hiding on the terrace. They know.', 'You found perfect peace, in the Himalayas. No signal there.'],
};
export function newMatch(seed) {
  const r = rng(seed * 15485863 + 3);
  return { meters: { family: 50, money: 50, style: 50, peace: 50 }, deck: r.shuffle(CARDS.map((_, i) => i)), at: 0, end: null };
}
export function choose(prev, yes) {
  const s = structuredClone(prev), [, reply] = [0, CARDS[s.deck[s.at % s.deck.length]][yes ? 3 : 2]], hard = 1 + s.at * 0.035;
  for (const k of Object.keys(METERS)) s.meters[k] = Math.max(0, Math.min(100, Math.round(s.meters[k] + reply[1][k] * hard)));
  s.at++;
  const out = Object.keys(METERS).find((k) => s.meters[k] <= 0 || s.meters[k] >= 100);
  if (out) s.end = { meter: out, high: s.meters[out] >= 100 }; else if (s.at >= GOAL) s.end = { win: true };
  return { state: s, reply: reply[2] };
}
export const title = (m) => { const [k, v] = Object.entries(m).sort((a, b) => Math.abs(b[1] - 50) - Math.abs(a[1] - 50))[0]; return Math.abs(v - 50) < 15 ? 'Perfectly balanced biodata' : { family: ['Family rebel', 'Everyone\'s favourite child'], money: ['Rich in spirit', 'NRI-level match'], style: ['Simple and sober', 'Colony fashion icon'], peace: ['Full-time drama', 'Calm like curd'] }[k][v > 50 ? 1 : 0]; };
