/* Narrated gallery stories. s: [spoken text, zoom x, zoom y, zoom] ; ask at part `at`. Clips: audio/tour/art_<id><part>.ogg */
window.ARTTALES = [
  { id: 'mona', p: 'Mona Lisa', n: 'The empty wall', w: 'f', s: [
    ['Paris, 21 August 1911. It is a Monday, and the museum is closed. A man in a white worker’s coat lifts the Mona Lisa off the wall, takes her out of her frame on a back staircase, and walks out with her hidden under his clothes.', .5, .35, 1.1],
    ['Nobody notices until the next day. Guards had assumed she was being photographed. The police even question a young painter called Pablo Picasso.', .47, .2, 2.4],
    ['Then something strange happens. Thousands of people queue up to look at the empty space on the wall. She was admired before. Now she is becoming the most famous painting in the world.', .5, .85, 1.8],
    ['For two years she lay in a trunk in a small room in Paris. The thief was Vincenzo Peruggia, who had worked at the museum. When he tried to sell her in Florence in 1913, the dealer called the police. She came home, and has hardly been left alone since.', .47, .2, 1.5]], ask: { at: 1, q: 'She is gone. What do people come to see?', o: ['A copy', 'The empty wall', 'Another Leonardo'], a: 1 } },
  { id: 'starry', p: 'The Starry Night', n: 'The view from the window', w: 'm', s: [
    ['June 1889. Vincent van Gogh is living in an asylum in the south of France, by his own choice. From his bedroom window, before sunrise, he sees the morning star. He tells his brother that it looked very big.', .3, .6, 2.2],
    ['He was not allowed to paint in that bedroom. So he made this in a studio downstairs, in daylight, from memory. What he left out were the bars on his window.', .5, .4, 1.2],
    ['Look at the village. It was not really there in his view. And its thin, pointed church tower looks less like southern France, and more like the Netherlands, where he grew up.', .57, .82, 3],
    ['He was not proud of this picture. In a letter he counted it among his failures. He died the next year, and never knew that people all over the world would one day look at the night sky and think of him.', .82, .2, 2.2]], ask: { at: 0, q: 'What do you think he left out of the picture?', o: ['The bars on the window', 'The moon', 'A second star'], a: 0 } },
  { id: 'pearl', p: 'Girl with a Pearl Earring', n: 'Two guilders and thirty cents', w: 'f', s: [
    ['Nobody knows who she is. She may never have existed. In Vermeer’s time, painters often made pictures of a face or a mood, not a portrait of a person. The Dutch called it a tronie.', .5, .4, 1.3],
    ['In 1881 she turned up at an auction in The Hague, dirty and in poor condition. A collector bought her for two guilders and thirty cents. It was next to nothing.', .5, .3, 1.8],
    ['Now look closely at the pearl. There is no hook, and hardly any outline. It is a few touches of white paint. Your own eye makes the rest.', .53, .57, 5],
    ['The collector left her to a museum when he died. In 2018, scientists examined her again. They found tiny eyelashes, and traces of a green curtain behind her. The empty dark was never meant to be empty.', .42, .38, 2.6]], ask: { at: 1, q: 'How did Vermeer paint the pearl?', o: ['With crushed pearl', 'With a few touches of white', 'With silver leaf'], a: 1 } },
  { id: 'watch', p: 'The Night Watch', n: 'It was never night', w: 'm', s: [
    ['Rembrandt finished this in 1642 for a company of Amsterdam’s civic guard. Each of them expected a neat portrait. He gave them movement, noise and shadow instead.', .5, .5, 1.2],
    ['And it is not night. Over the years, layers of varnish turned dark, and people thought the scene took place after sunset. The name stayed, even after it was cleaned.', .4, .5, 2.2],
    ['In 1715 it was moved to the town hall, and it did not fit between two doors. So they simply cut pieces off all four sides. Those strips have never been found.', .1, .5, 2],
    ['It has been attacked with a knife, and sprayed with acid. In the Second World War it was rolled up and hidden, for a time in caves near Maastricht. In 2021, experts used artificial intelligence and an old copy to show what the missing strips had looked like.', .5, .5, 1]], ask: { at: 1, q: 'The painting is too big for the new wall. What did they do in 1715?', o: ['Made the wall bigger', 'Folded it', 'Cut it to fit'], a: 2 } },
  { id: 'wave', p: 'The Great Wave off Kanagawa', n: 'The old man mad about painting', w: 'm', s: [
    ['At first you see only the wave. Then you find the boats, and the men holding on. And then, very small, there is the thing this picture is really about. Mount Fuji.', .5, .5, 1.1],
    ['It was not a precious painting. It was a woodblock print, made in thousands of copies, and cheap enough for ordinary people to buy.', .3, .3, 2],
    ['That deep blue was new. It is Prussian blue, a pigment that came to Japan from Europe. So the most famous Japanese picture in the world is painted in an imported colour.', .3, .7, 2.6],
    ['Hokusai was about seventy when he made it. He wrote that nothing he had drawn before that age was worth much, and that he hoped to understand his art at a hundred. He died at eighty eight, wishing for a few more years.', .6, .68, 3.2]], ask: { at: 0, q: 'How would people in Edo have owned this picture?', o: ['Only an emperor could', 'As a cheap print', 'Painted on their wall'], a: 1 } },
  { id: 'kiss', p: 'The Kiss', by: 'Klimt', n: 'Gold after the scandal', w: 'f', s: [
    ['Vienna, 1907. Gustav Klimt is in trouble. His great paintings for the university had been called ugly and indecent. He has given back the money, and he will never take a public commission again.', .5, .5, 1.1],
    ['So he paints this, with real gold leaf. He knew how to handle it. His father had been a gold engraver.', .5, .45, 2.6],
    ['Look at the patterns. Hard rectangles for him, soft circles and flowers for her. And now look at her feet. They are right at the edge of the meadow, and beneath them there is nothing.', .68, .8, 3],
    ['The same Austria that had been shocked by him bought this picture before it was even finished. The university paintings were lost in a fire in 1945. The Kiss is still in Vienna.', .5, .22, 2.4]], ask: { at: 1, q: 'Where are the two lovers standing?', o: ['In a palace', 'At the edge of a drop', 'On a boat'], a: 1 } },
  { id: 'meninas', p: 'Las Meninas', n: 'Who is looking at whom?', w: 'm', s: [
    ['You have walked into a room in the royal palace in Madrid, and everyone has just looked up. The little girl in the middle is Princess Margarita. She is five years old.', .5, .72, 2],
    ['On the left stands the painter himself, Velázquez, with an enormous canvas. But we only see the back of it. What is he painting?', .28, .55, 2.4],
    ['Look at the small mirror on the far wall. There are two faces in it. The king and the queen. Perhaps they are standing exactly where you are standing now.', .42, .48, 5],
    ['On his chest is the red cross of a noble order. He only received it three years after the picture was finished, so it must have been added later. There is a legend that the king painted it himself. Nobody can prove it.', .28, .62, 4]], ask: { at: 1, q: 'Where can you find the king and queen?', o: ['In the mirror', 'Behind the door', 'Under the table'], a: 0 } },
  { id: 'sunrise', p: 'Impression, Sunrise', n: 'The insult that became a name', w: 'f', s: [
    ['Le Havre, 1872. Claude Monet looks out over the harbour where he grew up. He paints quickly. Fog, cranes, two small boats, and a sun like a coal.', .5, .5, 1.1],
    ['Two years later he and his friends hold their own exhibition, because the official one keeps refusing them. Monet needs a title for this. He says, put Impression.', .62, .33, 3],
    ['A critic called Louis Leroy visits, and he has great fun. Wallpaper in its earliest stage is more finished than this, he writes. He calls the whole group the Impressionists. It is meant as a joke.', .4, .7, 2.4],
    ['They kept the name. In 1985 thieves with guns stole this picture from a museum in Paris, and it was missing for five years. It was found in Corsica. The little orange sun came back.', .62, .33, 1.8]], ask: { at: 2, q: 'The critic makes fun of you all with a new word. What do you do?', o: ['Sue him', 'Keep the name', 'Stop painting'], a: 1 } }
];
