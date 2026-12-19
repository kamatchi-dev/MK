// Replace the placeholders and images here with the couple's real details.
export const couple = {
  husband: "Mohan",
  wife: "Keerthana",
  weddingDate: '2026-06-18', // YYYY-MM-DD
  letter: "Six beautiful months of sharing smiles, creating memories, celebrating happiness, and building a wonderful life together. Every day is a precious gift, and every moment together makes this journey more beautiful. Here's to countless more months, years, celebrations, and unforgettable memories. Forever Together. ❤️",
};
// Real photographs live in public/images/. To swap a photo, replace the file (same name) or change the path here.
// Alt text describes only what is visible in each photograph.
const p = (file: string, alt: string, position = 'center') => ({ src: `/images/${file}.jpg`, alt, position });
export const photos = {
  hero: p('couple-garden-embrace', 'Mohan and Keerthana embracing outdoors among green banana leaves, Keerthana in a mint lehenga and Mohan in a purple jacket', '50% 30%'),
  final: p('couple-garden-smiling', 'Mohan and Keerthana smiling at each other in an outdoor embrace, Keerthana in a mint lehenga and Mohan in a purple jacket', '50% 8%'),
  dreams: p('couple-stairs-laughing', 'Mohan sitting behind Keerthana on a stairway, both smiling, with his hands resting on her shoulders', '50% 35%'),
  nightEmbrace: p('couple-night-embrace', 'Mohan and Keerthana embracing and smiling at each other at night', '50% 28%'),
  walking: p('couple-walking-arm-in-arm', 'Mohan and Keerthana walking arm in arm, Keerthana in a pale green lehenga and Mohan in a dark jacket', '50% 12%'),
  stage: p('couple-stage-backdrop', 'Mohan and Keerthana standing back to back with arms crossed in front of a floral stage backdrop dated 18.06.2026', '50% 38%'),
  closeness: p('couple-garden-closeness', 'Mohan resting his cheek against Keerthana as she smiles down, in a green garden', '50% 40%'),
  dancing: p('couple-dancing-outdoors', 'Mohan twirling Keerthana in a dance on a quiet street', '50% 55%'),
  foreheadTouch: p('couple-garden-forehead-touch', 'Mohan and Keerthana touching foreheads in a garden', '50% 35%'),
  gardenEmbrace: p('couple-garden-embrace', 'Mohan and Keerthana embracing in a garden', '50% 35%'),
  heldClose: p('couple-garden-held-close', 'Keerthana smiling down as Mohan holds her close in a garden', '50% 38%'),
  studioStanding: p('couple-studio-standing', 'Mohan and Keerthana standing close together in a studio portrait, Keerthana in an orange silk saree', '50% 30%'),
  studioGlance: p('couple-studio-glance', 'Keerthana glancing lovingly at Mohan in a studio portrait', '50% 30%'),
  studioHoldingHands: p('couple-studio-holding-hands', 'Mohan and Keerthana smiling at each other, holding hands, in a studio portrait', '50% 30%'),
  studioSmiles: p('couple-studio-smiles', 'Mohan and Keerthana smiling warmly, holding hands, in a studio portrait', '50% 30%'),
  studioTender: p('couple-studio-tender', 'Mohan and Keerthana with their foreheads together, holding hands, in a studio portrait', '50% 30%'),
};
export const memories = [
  { title: 'Forehead to forehead', category: 'Garden portraits', photo: photos.foreheadTouch },
  { title: 'A quiet moment', category: 'Garden portraits', photo: photos.closeness },
  { title: 'Back to back, side by side', category: 'Special moments', photo: photos.stage },
  { title: 'Smiling for each other', category: 'Studio portraits', photo: photos.studioGlance },
  { title: 'Held close', category: 'Garden portraits', photo: photos.heldClose },
  { title: 'Together, just like this', category: 'Studio portraits', photo: photos.studioStanding },
];
export const galleryFilters = ['All memories', 'Garden portraits', 'Studio portraits', 'Special moments'];
export const journey = [
  { title: 'Side by side', caption: 'Two hearts, one beautiful journey.', photo: photos.foreheadTouch },
  { title: 'Closer every day', caption: 'Every day makes our togetherness more beautiful.', photo: photos.heldClose },
  { title: 'Smiles for each other', caption: 'Happiness is simply being together.', photo: photos.studioGlance },
  { title: 'Hand in hand', caption: 'Wherever life goes, we go together.', photo: photos.studioHoldingHands },
  { title: 'Six months of togetherness', caption: 'A milestone to cherish, and so many more to come.', photo: photos.gardenEmbrace },
];

// Six-month anniversary gift details.
export const anniversaryGift = {
  title: 'Six Months of Togetherness',
  range: 'June 18, 2026 – December 18, 2026',
  milestoneDate: '2026-12-18',
};
