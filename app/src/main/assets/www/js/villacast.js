/* Moonlit Villa: the cast. Original characters. Each one likes two kinds of answer and dislikes one. */
window.VCAST = {
  host: { n: 'Marisol', g: 'f', spec: { g: 'f', seed: 71, skin: '#e8b890', hairColor: '#3a1a2a', hairStyle: 'wavy', eyeColor: '#d8a040', eyeShape: 'soft', outfit: 'dress', outfitColor: '#d83a6a', outfit2: '#ffd36e', acc: ['hoop'] } },
  /* the guys */
  ren: { n: 'Ren Kurosawa', short: 'Ren', g: 'm', age: 25, job: 'Heir to a hotel empire (he hates saying it)', like: ['bold', 'funny'], dis: 'sweet', tag: 'The untouchable one. Teases everyone, lets no one in.',
    spec: { g: 'm', seed: 3, skin: '#f6d6c0', hairColor: '#c8ccd8', hairStyle: 'spiky', eyeColor: '#e8a83a', eyeShape: 'cool', build: 'fit', outfit: 'open', outfitColor: '#f6f2ea', acc: ['chain', 'earring'] } },
  dai: { n: 'Daichi Moroboshi', short: 'Dai', g: 'm', age: 29, job: 'Owns a boxing gym that is quietly going broke', like: ['honest', 'bold'], dis: 'flirty', tag: 'Says ten words a day. Means all of them.',
    spec: { g: 'm', seed: 9, skin: '#e2b896', hairColor: '#141016', hairStyle: 'wolf', eyeColor: '#3aa86a', eyeShape: 'sharp', build: 'broad', outfit: 'swimM', scar: 'lip' } },
  kai: { n: 'Kai Alvarez', short: 'Kai', g: 'm', age: 24, job: 'Surf instructor and terrible cook', like: ['funny', 'sweet'], dis: 'mysterious', tag: 'A golden retriever in human form.',
    spec: { g: 'm', seed: 41, skin: '#b88060', hairColor: '#f0d080', hairStyle: 'messy', eyeColor: '#7a5aff', eyeShape: 'soft', build: 'fit', outfit: 'hoodie', outfitColor: '#3a5aa8', acc: ['shadesUp'] } },
  haru: { n: 'Haru Sato', short: 'Haru', g: 'm', age: 27, job: 'Chef at a tiny ramen bar that has a two-hour queue', like: ['flirty', 'sweet'], dis: 'honest', tag: 'Writes poems on napkins. Burns them after.',
    spec: { g: 'm', seed: 21, skin: '#f0ccb0', hairColor: '#c8432a', hairStyle: 'slick', eyeColor: '#e8a030', eyeShape: 'sharp', build: 'slim', outfit: 'open', outfitColor: '#f4f0e8', acc: ['chain'] } },
  noah: { n: 'Noah Okafor', short: 'Noah', g: 'm', age: 28, job: 'Junior doctor on night shifts', like: ['honest', 'mysterious'], dis: 'bold', tag: 'Calm in every storm. Except the one in his own chest.',
    spec: { g: 'm', seed: 55, skin: '#7a4a32', hairColor: '#141016', hairStyle: 'curly', eyeColor: '#6a3a1a', eyeShape: 'soft', build: 'fit', outfit: 'blazer', outfitColor: '#2a3a5a', accent: '#c8a040' } },
  sora: { n: 'Sora Lin', short: 'Sora', g: 'm', age: 23, job: 'Illustrator who draws people he is too shy to talk to', like: ['sweet', 'mysterious'], dis: 'flirty', tag: 'Quiet. Notices everything.',
    spec: { g: 'm', seed: 63, skin: '#f6d8c0', hairColor: '#2a2440', hairStyle: 'side', eyeColor: '#8a7aff', eyeShape: 'soft', build: 'slim', outfit: 'tee', outfitColor: '#e8e4f0', acc: ['earring'] } },
  /* the girls */
  mika: { n: 'Mika Hoshino', short: 'Mika', g: 'f', age: 23, job: 'Influencer with two million followers and no close friends', like: ['funny', 'sweet'], dis: 'mysterious', tag: 'Sunshine on camera. Rain off it.',
    spec: { g: 'f', seed: 5, skin: '#fbe0cc', hairColor: '#ff9ac0', hairStyle: 'long', eyeColor: '#a05aff', eyeShape: 'round', outfit: 'tank', outfitColor: '#ffffff', acc: ['flower', 'earring'] } },
  lena: { n: 'Lena Varga', short: 'Lena', g: 'f', age: 26, job: 'Runway model who wants to be taken seriously', like: ['bold', 'flirty'], dis: 'sweet', tag: 'Sharp tongue, sharper heels.',
    spec: { g: 'f', seed: 12, skin: '#d8a880', hairColor: '#2a1a14', hairStyle: 'wavy', eyeColor: '#c87a3a', eyeShape: 'cool', outfit: 'swimF', outfitColor: '#e8384a', acc: ['hoop'] } },
  yuki: { n: 'Yuki Shirogane', short: 'Yuki', g: 'f', age: 27, job: 'Corporate lawyer who has never lost a case', like: ['honest', 'mysterious'], dis: 'funny', tag: 'The ice queen. The ice is a wall, not a heart.',
    spec: { g: 'f', seed: 33, skin: '#f8dcc8', hairColor: '#16141e', hairStyle: 'bob', eyeColor: '#e83a5a', eyeShape: 'cool', outfit: 'blazer', outfitColor: '#2a2a3a', acc: ['glasses'] } },
  ava: { n: 'Ava Brooks', short: 'Ava', g: 'f', age: 24, job: 'Pro footballer with a bad knee she won’t talk about', like: ['funny', 'bold'], dis: 'flirty', tag: 'Competitive about literally everything.',
    spec: { g: 'f', seed: 52, skin: '#fbe6d6', hairColor: '#f4e8c0', hairStyle: 'pony', eyeColor: '#3a8aff', eyeShape: 'soft', outfit: 'tank', outfitColor: '#2ad0a0', acc: ['pendant'] } },
  rin: { n: 'Rin Takeda', short: 'Rin', g: 'f', age: 25, job: 'Singer in a band that just broke up', like: ['mysterious', 'honest'], dis: 'bold', tag: 'Speaks in song lyrics when nervous.',
    spec: { g: 'f', seed: 77, skin: '#f4d4bc', hairColor: '#3a2a6a', hairStyle: 'twin', eyeColor: '#ff6ab0', eyeShape: 'round', outfit: 'jacket', outfitColor: '#1a1a22', outfit2: '#e83a6a', acc: ['earring'] } },
  zara: { n: 'Zara Khan', short: 'Zara', g: 'f', age: 26, job: 'Pastry chef who bakes when she can’t sleep', like: ['sweet', 'honest'], dis: 'flirty', tag: 'Warm as fresh bread. Tough as old crust.',
    spec: { g: 'f', seed: 88, skin: '#c8906a', hairColor: '#2a1612', hairStyle: 'curly', eyeColor: '#5a3a1a', eyeShape: 'soft', outfit: 'dress', outfitColor: '#f0b860', outfit2: '#ffffff', acc: ['hoop'] } },
  /* bombshells (day 6) */
  jun: { n: 'Jun Arata', short: 'Jun', g: 'm', age: 26, job: 'Motorbike stunt rider', like: ['bold', 'flirty'], dis: 'honest', tag: 'Trouble on two wheels.', bomb: 1,
    spec: { g: 'm', seed: 99, skin: '#f0c8a8', hairColor: '#1a1a28', hairStyle: 'messy', eyeColor: '#ff4a3a', eyeShape: 'sharp', build: 'fit', outfit: 'jacket', outfitColor: '#121216', outfit2: '#2a2a32', scar: 'brow', acc: ['earring'] } },
  elle: { n: 'Elle Marchetti', short: 'Elle', g: 'f', age: 25, job: 'Yacht captain', like: ['bold', 'funny'], dis: 'sweet', tag: 'Steers ships and conversations.', bomb: 1,
    spec: { g: 'f', seed: 111, skin: '#f0cca8', hairColor: '#e8c070', hairStyle: 'wavy', eyeColor: '#2ab0c8', eyeShape: 'cool', outfit: 'swimF', outfitColor: '#1a2a5a', acc: ['shadesUp'] } }
};
