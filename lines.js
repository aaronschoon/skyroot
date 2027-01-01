// What the people of the Skyroot say. ask: [your reply, where it goes, whose trust it wins (or loses)]
export const NAMES={sorrel:'Sorrel',isaure:'Isaure',mirel:'Mirel',bryn:'Bryn',oswin:'Oswin',tansy:'Tansy',rhosyn:'Rhosyn',elowen:'Elowen',corra:'Corra',tam:'Old Tam',ysra:'Ysra',nerys:'Nerys',vess:'Vess',kaith:'Kaith',ulla:'Ulla'};
export const SAY={
// the ledge
sa1:{w:'sorrel',t:"There you are. I was starting to think you'd sleep through the end of the world.",act:'hip',m:.8,ask:[["Who are you?",'sa2'],["The end of what?",'sa3']]},
sa2:{w:'sorrel',t:"Sorrel Vane. Fastest hands on the Skyroot. And you, gorgeous, are lying about on my ledge.",m:1,to:'sa4'},
sa3:{w:'sorrel',t:"The light, up there. It holds all of this in the sky, and it's going out. The council says wait. I don't wait well.",act:'point',b:.5,to:'sa4'},
sa4:{w:'sorrel',t:"You've a mark on your wrist, half ours, half theirs. Nobody has both. See the glowing roots? Reach out, squeeze, and pull yourself up. Race you to the next shelf.",act:'palms',ask:[["You're on.",'sa5','sorrel'],["Ladies first.",'sa6','sorrel']]},
sa5:{w:'sorrel',t:"Ha! Oh, I do like you.",m:1,act:'hip'},
sa6:{w:'sorrel',t:"Careful. I might start to enjoy the company.",m:1,act:'chin'},
// the shelf
sb1:{w:'sorrel',t:"Not bad. You climb like somebody who's done this before. Here. A living thread, for your wrist. I don't give these to just anyone.",act:'offer',m:.8,ask:[["What's the catch?",'sb2','sorrel'],["Thank you, Sorrel.",'sb3','sorrel']]},
sb2:{w:'sorrel',t:"Buy me supper when we don't die. Point it at the rock, hold the trigger, and it'll pull you in.",act:'point',m:1},
sb3:{w:'sorrel',t:"Mm. Say my name again at the top. Now, point it at the rock, hold the trigger, and it'll pull you in.",act:'point',m:1},
// the meadow
ia1:{w:'isaure',t:"So you're the one who fell out of the dark. You're taller than the rumours.",act:'chin',m:.6,ask:[["What rumours?",'ia2'],["And you are?",'ia3']]},
ia2:{w:'isaure',t:"That the Umbrel sent you, to finish what they started. I do hope it isn't true. It would be such a waste of a lovely face.",m:.7,to:'ia4'},
ia3:{w:'isaure',t:"Isaure. I keep the council's maps. Every road, every secret. Ask me nicely, and I may even share one.",act:'heart',m:.9,to:'ia4'},
ia4:{w:'isaure',t:"A hundred years ago the Umbrel poisoned the Root, so we sealed them underneath it. That is what every child is taught.",act:'palms',b:-.4,ask:[["Do you believe it?",'ia5','isaure'],["Then they deserve it.",'ia6','-isaure']]},
ia5:{w:'isaure',t:"Clever. No one has asked me that before. There is a map with a piece cut out of it. When you find the falls, look who's standing behind them.",act:'chin',m:.8},
ia6:{w:'isaure',t:"Perhaps. Though I've noticed the people who say so have never met one. Look for the falls. Then tell me again.",b:-.5},
// the guard
ba1:{w:'bryn',t:"That's far enough. Nobody crosses the drifting stones without the council's word.",act:'both',b:-.7,ask:[["The light is dying, Captain.",'ba2','bryn'],["Try and stop me.",'ba3'],["Sorrel sent me.",'ba4','bryn']]},
ba2:{w:'bryn',t:"I know. I see it from my post, every night, a little lower. Go on, then. I was looking the other way.",act:'heart',b:.5},
ba3:{w:'bryn',t:"Hm. I rather think I'd lose. Go on. But if anyone asks, you pushed me.",m:.8,act:'both'},
ba4:{w:'bryn',t:"Of course she did. She still owes me a boat. Go on, before I remember my orders.",m:.7,act:'palms'},
// the falls
ma1:{w:'mirel',t:"Don't scream. It's terribly dull when they scream.",act:'hip',m:.5,ask:[["You're an Umbrel.",'ma2'],["You're beautiful.",'ma3','mirel'],["Did you poison the Root?",'ma4']]},
ma2:{w:'mirel',t:"And you're standing in my waterfall. We've both had a shock.",m:.5,to:'ma5'},
ma3:{w:'mirel',t:"Well. That's new. Usually they run. Do go on.",m:1,act:'chin',to:'ma5'},
ma4:{w:'mirel',t:"Straight to it. I do like that. No.",m:.3,to:'ma5'},
ma5:{w:'mirel',t:"We made the light together. Your people and mine, hands on the same Heart. Then they shut the gate on us, and it has been dying ever since.",act:'palms',b:.6,ask:[["I believe you.",'ma6','mirel'],["Prove it.",'ma7']]},
ma6:{w:'mirel',t:"Just like that? Careful, climber. I could get used to you.",m:1,act:'heart',to:'ma8'},
ma7:{w:'mirel',t:"Look at your own wrist. Half gold, half blue. One parent up here, one parent down there. You are the proof.",act:'point',to:'ma8'},
ma8:{w:'mirel',t:"Get to the Heart. It needs both of us. I'll meet you there. I know the dark roads.",act:'open',m:.5},
// the quiet stone
oa1:{w:'oswin',t:"You've been speaking with one of them. I can see it in your face.",act:'back',b:-.4,ask:[["You lied to everyone.",'oa2'],["She told me the truth.",'oa3'],["Help me wake it.",'oa4','oswin']]},
oa2:{w:'oswin',t:"I kept everyone calm. It is not quite the same thing, though I grant you, it is close.",b:.3,to:'oa5'},
oa3:{w:'oswin',t:"Truth is a heavy thing to carry up a mountain, my friend.",act:'palms',to:'oa5'},
oa4:{w:'oswin',t:"If that gate opens, I am the last of my line to sit in that chair. You ask a great deal.",act:'heart',b:.5,to:'oa5'},
oa5:{w:'oswin',t:"My grandfather was afraid of them. I have been afraid of him my whole life. Go. I shan't stop you. I'm not certain I ever could.",act:'open',b:.6},
// the heart
ha1:{w:'sorrel',t:"Took you long enough. I've been up here doing my hair.",act:'hip',m:1,to:'ha2'},
ha2:{w:'mirel',t:"So have I. In the dark. You can imagine.",act:'hip',m:.6,to:'ha3'},
ha3:{w:'sorrel',t:"Sorrel Vane. I was told you'd have fangs.",act:'offer',m:.9,to:'ha4'},
ha4:{w:'mirel',t:"Only on feast days.",m:1,to:'ha5'},
ha5:{w:'sorrel',t:"Together, then. All three of us. Go on. Put your hand on the Heart.",act:'point',b:.5},
hb1:{w:'sorrel',t:"Is that a dragon? Tell me you can see the dragon.",b:1,act:'point',to:'hb2'},
hb2:{w:'mirel',t:"She only comes to someone both our peoples trust. Go on, gorgeous. Don't keep her waiting.",m:1,act:'open'},
// afterwards, in the meadow
za1:{w:'sorrel',t:"Supper. You promised. I'm thinking something on fire.",act:'hip',m:1,ask:[["I'll bring the dragon.",'za2','sorrel'],["Is that a date?",'za3','sorrel']]},
za2:{w:'sorrel',t:"Now that is how you cook.",m:1,act:'palms'},
za3:{w:'sorrel',t:"It's a race. Loser pays. So, yes.",m:1,act:'chin'},
zb1:{w:'isaure',t:"I've drawn a new map. I put you in the middle of it. Don't read too much into that.",act:'chin',m:.9},
zc1:{w:'bryn',t:"The gate's open, so I've nothing to guard. I've taken up gardening. It's going badly.",act:'both',m:.6},
zd1:{w:'mirel',t:"So this is the sun. It's a bit much, isn't it? Stand there a moment. You're good shade.",act:'hip',m:.9},
ze1:{w:'oswin',t:"They let me keep the chair. I find I don't sit in it much.",act:'back',m:.5},
// the people of the meadow. Each is one of the five figures with another face, build, hair, skin and clothes.
ta1:{w:'tansy',t:"Honeyfruit! Sunpears! Oh. You're new. New people get one free, and a good long look from me.",act:'open',m:.9,ask:[["What do you recommend?",'ta2'],["Who's looking at whom?",'ta3']]},
ta2:{w:'tansy',t:"The blue ones, before a climb. Never the blue ones after. Ask my brother. Actually, don't, he's still giggling.",act:'palms',m:1},
ta3:{w:'tansy',t:"Ha! Cheeky. Take two, then. And mind the drifting stones, I'd like you back.",act:'hip',m:1},
ra1:{w:'rhosyn',t:"Shh. Listen. The Root has a low note under everything. My grandmother says it used to be a chord.",act:'heart',b:.4,ask:[["I can hear it.",'ra2'],["What happened to it?",'ra3']]},
ra2:{w:'rhosyn',t:"Can you? Nobody else ever can. Come and sit with me some evening. I'll bring the wine, you bring the ears.",m:.9,act:'chin'},
ra3:{w:'rhosyn',t:"Half the singers went away, she says. And then somebody always changes the subject.",b:.5,act:'palms'},
ea1:{w:'elowen',t:"Hold still. There. You had a petal in your hair. I was going to leave it, it suited you.",act:'offer',m:.9,ask:[["Thank you.",'ea2'],["Put it back.",'ea3']]},
ea2:{w:'elowen',t:"Manners, too. I weave the living threads. If yours ever snaps, come and find me. Or come and find me anyway.",m:1,act:'heart'},
ea3:{w:'elowen',t:"Oh, I like you. Stand by the blossoms at dusk. They open for people they approve of.",m:1,act:'open'},
ca1:{w:'corra',t:"I've fallen off the Needle four times. The blossoms caught me every time. The fifth, I think they sighed.",act:'both',m:.7,ask:[["Any advice?",'ca2'],["Why keep trying?",'ca3']]},
ca2:{w:'corra',t:"Look at your hands, never your feet. And swing like you mean it. The mountain can tell when you're being polite.",act:'point',m:.5},
ca3:{w:'corra',t:"The view. And there's a certain sort of person you only meet halfway up a cliff. Hello.",act:'hip',m:1},
ga1:{w:'tam',t:"Good morning, good morning. Or is it evening? The light's been muddling me for a year now.",m:.5,ask:[["It's getting darker, isn't it?",'ga2'],["Lovely either way.",'ga3']]},
ga2:{w:'tam',t:"Hush, now. We don't say so in front of the children. But yes. I count the beacons, and I run out sooner every night.",b:.6},
ga3:{w:'tam',t:"Quite right. Seventy years I've watched it, and it has not been dull once.",m:.9},
ya1:{w:'ysra',t:"You walked straight through my painting. It's all right. You've improved it.",act:'chin',m:.7,ask:[["What are you painting?",'ya2'],["Paint me instead.",'ya3']]},
ya2:{w:'ysra',t:"The falls. There's a face behind the water, if you wait. I've painted her nine times. Nobody believes me.",act:'point',b:.4},
ya3:{w:'ysra',t:"I already am. Turn to the light. No, the other way. Oh, that's very good. Don't move for an hour.",m:1,act:'palms'},
na1:{w:'nerys',t:"I race Sorrel every morning. I have lost every morning. She waits for me at the top, which is the worst part.",act:'hip',m:.5,ask:[["Maybe she likes you.",'na2'],["I'll race you.",'na3']]},
na2:{w:'nerys',t:"What? No. Does she? Did she say something? No, don't tell me. Tell me.",b:.9,m:.9,act:'heart'},
na3:{w:'nerys',t:"Done. To the big arch and back. If I lose, we never met.",m:.9,act:'point'},
// those who came up when the gate opened
va1:{w:'vess',t:"Everything up here moves. The grass, the light, you. I've had to sit down twice.",act:'palms',m:.5,ask:[["Do you like it?",'va2'],["Do you want to go home?",'va3']]},
va2:{w:'vess',t:"I love it. I've named eleven flowers. I think some of them already had names.",m:1,act:'open'},
va3:{w:'vess',t:"In a while. Below, we sing at the same hour you light the lamps. I'd never known it was an answer.",b:.5,act:'chin'},
ka1:{w:'kaith',t:"They told us you all had feathers. I'm trying not to be disappointed.",act:'hip',m:.6,ask:[["They told us you had fangs.",'ka2'],["I can find a hat.",'ka3']]},
ka2:{w:'kaith',t:"Hah! Who starts these things? I'll forgive yours, if you forgive ours.",m:1,act:'palms'},
ka3:{w:'kaith',t:"With a feather in it? Careful. Where I come from, that's practically a proposal.",m:1,act:'chin'},
ua1:{w:'ulla',t:"A woman with a basket gave me a blue fruit, and now your clouds are very, very funny.",m:1,ask:[["Ah. Tansy.",'ua2'],["Sit down a moment.",'ua3']]},
ua2:{w:'ulla',t:"Tansy! Yes. She asked me to dance. I said I only know sad ones. She said, slowly, then.",m:1,act:'open'},
ua3:{w:'ulla',t:"You're kind. My mother used to say the kind ones were all up here. She'd have liked to be right.",b:.5,m:.6,act:'chin'},
// if you walk off in the middle
qa1:{w:'sorrel',t:"Rude! I was talking."},qb1:{w:'isaure',t:"Walking away. How very mysterious."},qc1:{w:'bryn',t:"Right. Good talk."},qd1:{w:'mirel',t:"And they say we're the cold ones."},qe1:{w:'oswin',t:"Yes. Well. Mind the edge."}};
export const BYE={sorrel:'qa1',isaure:'qb1',bryn:'qc1',mirel:'qd1',oswin:'qe1'};
// where: [checkpoint, who, first line, how far round from the way you face (radians), metres away, how they stand]
export const SCENES=[[0,'sorrel','sa1',.55,1.9,'hip'],[1,'sorrel','sb1',.7,1.6,'hip'],[2,'isaure','ia1',-.5,3.2,'ease'],[3,'bryn','ba1',.45,2.3,'both'],[6,'mirel','ma1',-.6,2.4,'hip'],[7,'oswin','oa1',.6,2.3,'back'],[9,'sorrel','ha1',.9,1.9,'hip'],[9,'mirel',null,-.9,1.9,'ease'],
 [10,'sorrel','za1',-.9,3.6,'hip'],[10,'isaure','zb1',-.3,5.2,'ease'],[10,'bryn','zc1',.3,5.6,'both'],[10,'mirel','zd1',.9,3.8,'hip'],[10,'oswin','ze1',1.5,5.0,'back']];

// the village. look: whose figure, and how it is changed. They stand in twos, [angle round from the way you face, metres away]; up: only after the gate opens
export const VILLAGE=[
 {n:'tansy',first:'ta1',with:'elowen',at:[-1.25,7],pose:'hip',look:{base:'bryn',hair:[.62,.20,.07],skin:[1.0,.86,.78],cloth:[1.9,.95,.50],wide:1.06,face:1.07,chin:-.4,tall:.96}},
 {n:'elowen',first:'ea1',pose:'ease',look:{base:'isaure',hair:[.30,.13,.07],skin:[.60,.44,.36],cloth:[.45,.85,.80],face:1.05,tall:.98}},
 {n:'rhosyn',first:'ra1',with:'tam',at:[1.15,8],pose:'ease',look:{base:'sorrel',hair:[.05,.045,.06],skin:[.46,.36,.33],dye:.82,cloth:[.52,.34,.85],face:.95,chin:.3,tall:1.02}},
 {n:'tam',first:'ga1',pose:'ease',look:{base:'oswin',skin:[.62,.50,.44],cloth:[.42,.62,.95],wide:1.05,tall:.94}},
 {n:'corra',first:'ca1',with:'nerys',at:[.35,11],pose:'both',look:{base:'bryn',hair:[.045,.035,.035],skin:[.40,.30,.26],cloth:[.95,.42,.36],wide:1.03,face:.96,tall:1.05}},
 {n:'nerys',first:'na1',pose:'hip',look:{base:'sorrel',hair:[.70,.17,.05],skin:[1.15,1.08,1.05],dye:.82,cloth:[.95,.40,.30],face:1.06,chin:-.5,tall:.95}},
 {n:'ysra',first:'ya1',at:[-.55,12],pose:'chin',look:{base:'isaure',hair:[.72,.72,.80],skin:[.95,.90,.90],cloth:[.95,.50,.58],face:.95,chin:.3,tall:1.03}},
 {n:'vess',first:'va1',with:'kaith',at:[2.1,7],up:1,pose:'ease',look:{base:'mirel',skin:[.55,1.25,1.15],hair:[.55,.75,.85],cloth:[1.6,2.9,2.9],mark:[.2,1.,.85],face:1.07,chin:-.4,tall:.95}},
 {n:'kaith',first:'ka1',up:1,pose:'ease',look:{base:'mirel',skin:[1.25,1.25,1.05],hair:[.10,.08,.12],cloth:[3.6,1.7,1.9],mark:[1.,.35,.3],face:.94,tall:1.04}},
 {n:'ulla',first:'ua1',at:[-2.1,8],up:1,pose:'ease',look:{base:'mirel',skin:[.80,.92,1.22],hair:[.80,.45,.55],cloth:[2.6,2.5,1.7],mark:[1.,.8,.4],face:1.03,wide:1.05,tall:.99}}];
