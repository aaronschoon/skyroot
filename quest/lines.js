// What people say once the climb is over and the way down begins. Same shape as ../lines.js; the recordings are in quest/voice.
export const QNAMES={edrin:'Edrin',oswin_:'Oswin'};
export const QSAY={
// Warden Seren: what it takes
xa1:{w:'seren',t:"So. You want the other half of it. Under all of this there is ground. And she is standing on it.",b:-.4,m:.1,act:'chin',ask:[["Tell me what I need.",'xa2'],["Is it true nobody comes back?",'xa4']]},
xa4:{w:'seren',t:"It's true that nobody has. I'm told that isn't the same thing. I tell myself so most nights.",b:.5,m:.1,to:'xa2'},
xa2:{w:'seren',t:"Four things, and not one of them is here. A lamp her dark can't drink. A line that won't break. A glass to see her in, because you must never look at her face. And a blade that still remembers the tree.",b:-.2,act:'palms',to:'xa3'},
xa3:{w:'seren',t:"Old Tam. Elowen. Rhosyn. Bram. Each of them knows where one is, and each of them will pretend they don't. Take my satchel. Bring it back full.",m:.5,act:'offer'},
// Old Tam: the lamp, in the frost
xb1:{w:'tam',t:"Her dark eats lamps, you know. All but one. My mother lit it, up in the white, the winter the gate was shut. She never said who she was signalling.",b:.4,m:.2,ask:[["Where is it?",'xb2'],["Who do you think it was?",'xb3']]},
xb3:{w:'tam',t:"Somebody below. I was six, and I was told not to ask. So I have been ashamed of it for seventy years instead.",b:.6,m:0,to:'xb2'},
xb2:{w:'tam',t:"Take the root that runs to the frost. There are three stones by the path, with a coal asleep in each. Warm them with your hand, and her lamp will wake for you. And wear a scarf.",m:.6,act:'point'},
// Elowen: the line, in the jungle
xc1:{w:'elowen',t:"My threads will do for a mountain. For where you're going, I'd want moonsilk. And the last of it hangs in the jungle, where the moths sleep.",b:.3,m:.4,act:'heart',ask:[["How do I take it?",'xc2'],["Moths?",'xc3']]},
xc3:{w:'elowen',t:"Big as cats, and very sweet. They spin for each other, not for us. So say thank you. They can tell.",m:.9,to:'xc2'},
xc2:{w:'elowen',t:"Gently. Take hold, and draw your hand back slowly. Don't snatch. Three strands, and it would hold the moon up. It only has to hold you.",m:.6,act:'offer'},
// Rhosyn: the glass, in the desert
xd1:{w:'rhosyn',t:"There are three stones in the desert that sing when the wind is right. Low, then middle, then high. Nobody remembers why.",b:.3,m:.2,act:'heart',ask:[["You do.",'xd2'],["Why does it matter?",'xd3']]},
xd2:{w:'rhosyn',t:"My grandmother did. She said it was a gardeners' lock. Three gardeners, three notes. And we only ever speak of two.",b:.5,m:.1,to:'xd4'},
xd3:{w:'rhosyn',t:"Because it's a lock. Behind it is a glass that doesn't flatter. She was so fair, they say, that every mirror loved her. That one never did.",b:.4,m:.2,to:'xd4'},
xd4:{w:'rhosyn',t:"Touch them in order. The tallest sings lowest, so begin with that. If you get it wrong, they'll only sulk. I would.",m:.7,act:'palms'},
// Bram: the blade, in the blight
xe1:{w:'bram',t:"So it's you who's going down. I had hoped it would be somebody I liked less.",b:.4,m:.3,ask:[["I need a blade.",'xe2'],["You've seen her.",'xe3']]},
xe3:{w:'bram',t:"From a long way up. And every night since, from a good deal closer. Don't let her be kind to you, that's all. She's very good at it.",b:.6,m:0,act:'heart',to:'xe2'},
xe2:{w:'bram',t:"Past the desert, where nothing grows. She kept a grove there, when she was still one of ours. Her pruning knife is in the old root. I put my hand on it once. It was warm. I walked home very fast.",b:.5,m:0,act:'point'},
// Oswin: the key, and the truth
xf1:{w:'oswin_',t:"I know why you've come. I have rehearsed this for eleven years, and I find I've forgotten how it begins.",b:.5,m:.1,ask:[["What did your grandfather sign?",'xf2'],["Take your time.",'xf3']]},
xf3:{w:'oswin_',t:"That's kind. I would rather you weren't.",b:.5,to:'xf2'},
xf2:{w:'oswin_',t:"There were three gardeners. One of ours, one of the Umbrel, and Veshka, who belonged to nobody. The tree began to sicken, and she told the council we were drinking it too fast.",b:.3,act:'palms',to:'xf4'},
xf4:{w:'oswin_',t:"She was right. So my grandfather shut the gate with her beneath it, and told the world that the Umbrel had poisoned the Root. He heard her knocking for nine days. He wrote it down.",b:.7,m:0,act:'heart',ask:[["She should have been thanked.",'xf5'],["It doesn't excuse her.",'xf6']]},
xf5:{w:'oswin_',t:"Yes. You might tell her so. I don't suppose it will help. It's only that nobody has. Here. His seal. It opens what it shut.",b:.5,act:'offer'},
xf6:{w:'oswin_',t:"No. She would bring down every child on these islands, just to be listened to. You may be sorry for her, and still cut deep. Here. His seal. It opens what it shut.",b:.2,act:'offer'},
// Seren again: a ribbon
xg1:{w:'seren',t:"One more thing, and it isn't useful. My brother's name is Edrin. He tied this on my wrist, the morning he went down. If he's still standing, say his name to him.",b:.7,m:.1,act:'offer',ask:[["I'll bring him home.",'xg2'],["And if he isn't?",'xg3']]},
xg2:{w:'seren',t:"Don't you dare promise me that. Go on. Go, before I ask you to.",b:.5,m:.4,act:'hip'},
xg3:{w:'seren',t:"Then you never saw him. You're a poor liar, so you'd better practise on the way.",b:.6,m:.2,act:'hip'},
// what she whispers, when something of hers is found
xq1:{w:'queen',t:"Somebody has lit a lamp. How sweet. I used to light those, you know. Nobody ever asked who."},
xq2:{w:'queen',t:"Careful with the moths. I hatched the first of them in my own sleeve."},
xq3:{w:'queen',t:"Don't look in that one, darling. It never did have any manners."},
xq4:{w:'queen',t:"That is mine. Put it back. Put it back, and I might even let you go home."},
xq5:{w:'queen',t:"Nine days, I knocked on that door. Do come in."},
xq6:{w:'queen',t:"Every one of them is afraid of this place. And you climbed down into it on a piece of string. Come closer. Let me look at you."},
// her gate guard
xh1:{w:'edrin',t:"No further. Her gate. Her dark. Turn back, or be kept.",b:-.5,m:0,act:'both',ask:[["Edrin. That's your name.",'xh2'],["Hold up the lamp.",'xh3']]},
xh2:{w:'edrin',t:"That. Somebody used to call me that. There was a ribbon. A blue one. Seren. Oh, Seren. How long have I been standing here?",b:.7,m:.1,act:'heart',to:'xh4'},
xh3:{w:'edrin',t:"The light. It hurts. It hurts like morning. I had a sister who sang in the morning.",b:.7,m:.1,act:'palms',to:'xh4'},
xh4:{w:'edrin',t:"Listen. Don't meet her eyes. Use the glass. And don't waste that knife on her, it won't bite. It's the black heart behind her. Cut the three cords, and then the stem.",b:.3,act:'point'},
xh5:{w:'edrin',t:"Is that singing? They used to sing when they lit the lamps. I think I know the way from here.",b:.6,m:.8,act:'heart'},
// Veshka
xq7:{w:'queen',t:"There you are. Two bloods, one heart, and a knife of mine. Look at me, darling. Look at me, and put it down.",m:.8,b:.3,act:'offer'},
xr1:{w:'queen',t:"Through me? There's nothing in here to cut.",m:.6,act:'hip'},
xr2:{w:'queen',t:"There. That wasn't so hard. Sleep.",m:1,act:'open'},
xr3:{w:'queen',t:"Put it away. Put it away! That is not. I was never so tired as that.",m:0,b:.8,act:'palms',ask:[["You were right about the tree.",'xr4'],["They should have thanked you.",'xr5'],["It ends here.",'xr6']]},
xr4:{w:'queen',t:"Of course I was right. It's a very poor sort of comfort, in the dark.",m:.1,b:.5,act:'heart'},
xr5:{w:'queen',t:"Yes. They should. And you are a hundred years too late, and I am so very hungry.",m:.1,b:.6,act:'heart'},
xr6:{w:'queen',t:"Then do it badly, darling. Everyone does.",m:.7,b:-.4,act:'hip'},
xs1:{w:'queen',t:"Stop that. Have you any idea what it costs, to keep a thing alive down here?",m:0,b:-.5,act:'open'},
xs2:{w:'queen',t:"I fed it everything. My name. My garden. Everyone who ever looked at me. What have you ever given?",m:0,b:-.3,act:'heart'},
xs3:{w:'queen',t:"Please. If it dies, there is nobody left who remembers what I was.",m:0,b:.9,act:'palms'},
xs4:{w:'queen',t:"Oh. It's quiet. I had forgotten that it could be quiet.",m:.2,b:.6,act:'heart',ask:[["I'll remember you.",'xs5'],["Go and rest, gardener.",'xs6']]},
xs5:{w:'queen',t:"Then remember the garden. Not the rest of it. There was a pear tree by the east wall. It was very good.",m:.5,b:.5,act:'heart'},
xs6:{w:'queen',t:"Gardener. Yes. That is what I was. Mind the roots, on your way up.",m:.6,b:.4,act:'open'},
// afterwards
xt1:{w:'seren',t:"He walked up out of the morning with that ribbon in his hand, and asked me if I'd been crying. You impossible creature. That's two drinks. I'm buying both.",m:1,b:.7,act:'heart'},
xt2:{w:'tam',t:"I've counted the beacons three times. I keep getting all of them.",m:1,b:.7,act:'heart'},
xt3:{w:'oswin_',t:"I've had her name cut in the council hall, beside the other two. There was a row about it. I enjoyed it very much.",m:.7,act:'back'},
xt4:{w:'elowen',t:"The moths came up last night. All of them. They've eaten my best curtains, and I've never been so pleased.",m:1,act:'palms'},
xt5:{w:'bram',t:"I looked over the edge again this morning. Nobody waved. There's something green down there.",m:.8,b:.4,act:'point'},
xt6:{w:'rhosyn',t:"It's a chord again. Can you hear it? Three notes. It was always three.",m:1,b:.6,act:'heart'}};
// what there is to carry
export const ITEMS={
lamp:{n:"Tam's Lamp",d:"Lit by his mother the winter the gate was shut. The dark below cannot drink it.",q:'frost'},
silk:{n:'Moonsilk Line',d:'Three strands, freely given. Enough to let one climber down a very long way.',q:'jungle'},
glass:{n:"Gardeners' Glass",d:'It does not flatter. Hold it up, and her face has no hold on you.',q:'desert'},
knife:{n:'Pruning Knife',d:'Hers, from before. It will cut nothing but what has grown wrong.',q:'blight'},
seal:{n:"Council Seal",d:"Oswin's grandfather shut the gate with it. It opens what it shut.",q:'truth'},
ribbon:{n:"Edrin's Ribbon",d:"Seren's brother tied it on her wrist the morning he went down. Say his name.",q:'truth'}};
// the tasks, in the order a sensible person would do them. Each step: what it says in the log, and where it is
export const TASKS=[
{id:'warden',n:'A Word with the Warden',s:[['seren','Talk to Warden Seren in the meadow.']],end:'She gave you her satchel, and a list.'},
{id:'frost',n:'The Lamp That Stayed Lit',s:[['tam','Ask Old Tam about the lamp.'],['f','Follow the root to the frost. Warm the three coals with your hand.']],end:"His mother was signalling somebody below."},
{id:'truth',n:'What His Grandfather Signed',s:[['oswin_','Oswin is in the meadow. Ask him about the gate.'],['seren','Warden Seren has one more thing for you.']],end:'Veshka was the third gardener. They shut her in, and blamed the Umbrel.'},
{id:'jungle',n:'Thread for the Deep',s:[['elowen','Ask Elowen for a line that will not break.'],['j','Take the other root to the jungle. Draw a strand from three cocoons, slowly.']],end:'You said thank you. They could tell.'},
{id:'desert',n:'Three Notes',s:[['rhosyn','Ask Rhosyn about the singing stones.'],['d','Cross the jungle to the desert. Touch the three stones, lowest note first: the tallest.']],end:'Three gardeners, three notes. People only ever speak of two.'},
{id:'blight',n:'The Warm Knife',s:[['bram','Ask Bram the Far-Walker about a blade.'],['b','Past the desert nothing grows. Pull the knife out of the old root.']],end:'It is still warm.'},
{id:'below',n:'Below the Root',s:[['g','Carry it all to the sealed gate, at the far end of the blight.'],['u','Cut the three cords, then the stem. Nothing else will stop her.'],['seren','Go and tell Warden Seren.']],end:'The light came back. Nobody had to fall.'}];
