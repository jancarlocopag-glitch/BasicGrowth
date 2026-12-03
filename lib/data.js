// Exercise data, tutorials and muscle shapes. Edit freely.
export const D={
chest:{n:'Chest',ex:[['Barbell bench press',4,'8–10','Shoulder blades pinched, lower to mid-chest, press up.'],['Incline dumbbell press',3,'10–12','Bench at 30°, press up and slightly in.'],['Push-ups',3,'12–15','Body in a straight line, chest to the floor.']]},
shoulders:{n:'Shoulders',ex:[['Overhead press',4,'8–10','Brace your core, press straight overhead.'],['Lateral raises',3,'12–15','Lead with elbows, stop at shoulder height.'],['Face pulls',3,'15','Pull to eye level, squeeze rear delts.']]},
biceps:{n:'Biceps',ex:[['Barbell curl',3,'10–12','Keep elbows pinned to your sides.'],['Hammer curl',3,'10–12','Neutral grip, no swinging.'],['Incline dumbbell curl',3,'12','Full stretch at the bottom.']]},
triceps:{n:'Triceps',ex:[['Close-grip bench press',3,'8–10','Hands shoulder-width, elbows tucked.'],['Rope pushdown',3,'12–15','Lock elbows in place, spread the rope at the bottom.'],['Overhead extension',3,'10–12','Keep upper arms near your ears.']]},
forearms:{n:'Forearms',ex:[['Wrist curl',3,'15','Rest forearms on a bench, curl through full range.'],['Reverse curl',3,'12','Overhand grip, slow lowering.'],['Farmer’s carry',3,'40 m','Heavy, tall posture, firm grip.']]},
abs:{n:'Abs',ex:[['Hanging knee raise',3,'12–15','Control the swing, curl the pelvis up.'],['Plank',3,'45 sec','Squeeze glutes, ribs down.'],['Cable crunch',3,'12–15','Round the spine, hips stay still.']]},
quads:{n:'Quads',ex:[['Back squat',4,'6–8','Knees track over toes, hit parallel or below.'],['Leg press',3,'10–12','Don’t lock out knees at the top.'],['Walking lunges',3,'10 / leg','Long step, torso upright.']]},
calves:{n:'Calves',ex:[['Standing calf raise',4,'12–15','Pause at the top, full stretch at the bottom.'],['Seated calf raise',3,'15','Slow 3-second lowering.']]},
traps:{n:'Traps',ex:[['Barbell shrug',4,'10–12','Lift straight up, no neck rolling.'],['Farmer’s carry',3,'40 m','Shoulders down and back.']]},
lats:{n:'Lats',ex:[['Pull-ups',4,'6–10','Pull chest to bar, full hang at the bottom.'],['Barbell row',4,'8–10','Hinge at the hips, pull to your lower ribs.'],['Lat pulldown',3,'10–12','Drive elbows down toward your pockets.']]},
lowback:{n:'Lower back',ex:[['Romanian deadlift',3,'8–10','Soft knees, push hips back, flat spine.'],['Back extension',3,'12–15','Rise to a straight line, don’t overarch.']]},
glutes:{n:'Glutes',ex:[['Hip thrust',4,'8–12','Chin tucked, pause and squeeze at the top.'],['Bulgarian split squat',3,'10 / leg','Lean slightly forward to load glutes.']]},
hamstrings:{n:'Hamstrings',ex:[['Lying leg curl',3,'10–12','Slow lowering, hips stay down.'],['Stiff-leg deadlift',3,'8–10','Feel the stretch, keep the bar close.']]}
};

export const FRONT={shoulders:[[62,92,13,12,0],[138,92,13,12,0]],chest:[[85,112,16,12,0],[115,112,16,12,0]],biceps:[[50,130,8,19,8],[150,130,8,19,-8]],forearms:[[42,174,7,22,6],[158,174,7,22,-6]],abs:[[100,155,12,28,0]],quads:[[84,255,16,45,0],[116,255,16,45,0]],calves:[[82,345,10,28,0],[118,345,10,28,0]]};
export const BACK={shoulders:[[62,92,13,12,0],[138,92,13,12,0]],traps:[[100,88,20,13,0]],lats:[[84,132,13,26,-6],[116,132,13,26,6]],triceps:[[50,130,8,19,8],[150,130,8,19,-8]],forearms:[[42,174,7,22,6],[158,174,7,22,-6]],lowback:[[100,185,15,14,0]],glutes:[[86,222,15,14,0],[114,222,15,14,0]],hamstrings:[[84,275,15,38,0],[116,275,15,38,0]],calves:[[82,345,10,28,0],[118,345,10,28,0]]};

export const TUT={
'Barbell bench press':['Lie flat, feet planted, shoulder blades pinched, grip just wider than shoulders.','Lower the bar to mid-chest with control, then press up until your arms are straight.','Don’t bounce the bar or flare your elbows far from your body.'],
'Incline dumbbell press':['Set the bench to 30°, dumbbells at chest height, palms forward.','Press up and slightly together, then lower slowly to a deep stretch.','Don’t set the bench too steep; it turns into a shoulder press.'],
'Push-ups':['Hands just outside your shoulders, body in one straight line.','Lower until your chest nearly touches the floor, then push away.','Don’t let your hips sag or your elbows flare wide.'],
'Overhead press':['Bar at your collarbone, grip just outside shoulders, core and glutes tight.','Press straight up, moving your head through at the top.','Don’t lean back or arch your lower back.'],
'Lateral raises':['Stand tall with light dumbbells at your sides, slight bend in the elbows.','Raise your arms out to shoulder height, leading with the elbows, then lower slowly.','Don’t swing the weights or shrug.'],
'Face pulls':['Set a rope at face height, step back, arms extended.','Pull to eye level with hands apart, squeezing the rear shoulders.','Don’t lean back or use momentum.'],
'Barbell curl':['Stand tall, underhand grip, elbows at your sides.','Curl the bar to shoulder height, squeeze, then lower for 2–3 seconds.','Don’t swing your torso or let your elbows drift forward.'],
'Hammer curl':['Hold dumbbells with your palms facing each other.','Curl up keeping the grip neutral, then lower slowly.','Don’t rock your body to lift the weight.'],
'Incline dumbbell curl':['Sit back on a 45–60° bench with your arms hanging straight down.','Curl up without moving your upper arm, then lower to a full stretch.','Don’t shorten the range at the bottom.'],
'Close-grip bench press':['Lie flat, grip about shoulder-width, elbows tucked in.','Lower to the lower chest, then press up until your arms lock.','Don’t go narrower than shoulder width; it strains the wrists.'],
'Rope pushdown':['Stand at a high cable with your elbows pinned to your ribs.','Push down and spread the rope at the bottom, then return slowly.','Don’t let your elbows drift forward or lean over the weight.'],
'Overhead extension':['Hold one dumbbell overhead with both hands, upper arms by your ears.','Lower it behind your head by bending your elbows, then extend fully.','Don’t flare your elbows or arch your back.'],
'Wrist curl':['Rest your forearms on a bench, palms up, wrists hanging past the edge.','Curl the weight up using only your wrists, then lower to a full stretch.','Don’t lift your forearms off the bench.'],
'Reverse curl':['Hold a bar overhand, hands shoulder-width, elbows at your sides.','Curl up while keeping your wrists straight, then lower for 3 seconds.','Don’t let your wrists bend backward.'],
'Farmer’s carry':['Pick up heavy weights, stand tall, shoulders down and back.','Walk with short, steady steps for the set distance.','Don’t lean sideways or let your shoulders hunch.'],
'Hanging knee raise':['Hang from a bar with a firm grip and a still body.','Raise your knees to hip height and curl your pelvis up, then lower slowly.','Don’t swing; stop the set if your grip fails first.'],
'Plank':['Forearms on the floor, elbows under your shoulders, legs straight.','Squeeze your glutes and abs so your body forms a straight line, then hold.','Don’t let your hips sag or pike up.'],
'Cable crunch':['Kneel at a high cable with the rope by your ears.','Round your spine and bring your elbows toward your knees, then return.','Don’t pull with your arms or move your hips.'],
'Back squat':['Bar on your upper back, feet shoulder-width, toes slightly out.','Sit down and back until your thighs are parallel, then drive up through your whole foot.','Don’t let your knees cave in or your chest drop.'],
'Leg press':['Feet shoulder-width on the platform, lower back flat on the pad.','Lower until your knees reach about 90°, then press up.','Don’t lock out your knees or lift your hips.'],
'Walking lunges':['Stand tall with dumbbells at your sides.','Step forward, lower until both knees reach 90°, then push off into the next step.','Don’t let the front knee collapse inward.'],
'Standing calf raise':['Balls of your feet on a step, heels hanging off.','Rise as high as you can, pause, then lower to a deep stretch.','Don’t bounce at the bottom.'],
'Seated calf raise':['Sit with your knees under the pad, balls of your feet on the platform.','Raise your heels high, pause, then lower for 3 seconds.','Don’t rush the lowering.'],
'Barbell shrug':['Stand holding a bar at thigh level, arms straight.','Lift your shoulders straight up toward your ears, pause, then lower slowly.','Don’t roll your shoulders or bend your elbows.'],
'Pull-ups':['Hang from the bar with an overhand grip a bit wider than your shoulders.','Pull your chest to the bar, then lower to a full hang.','Don’t kick or swing for momentum.'],
'Barbell row':['Hinge at the hips with a flat back, bar hanging below your knees.','Pull the bar to your lower ribs, squeeze your back, then lower with control.','Don’t round your back or stand up as you pull.'],
'Lat pulldown':['Sit with your thighs under the pad, grip wider than your shoulders.','Pull the bar to your upper chest, driving your elbows down, then return slowly.','Don’t lean far back or pull behind your neck.'],
'Romanian deadlift':['Hold the bar at your thighs with soft knees and a flat back.','Push your hips back and slide the bar down your legs until you feel a hamstring stretch, then stand.','Don’t round your spine or let the bar drift away.'],
'Back extension':['Set the pad at hip level, ankles secured, body straight.','Lower your torso, then rise to a straight line.','Don’t hyperextend at the top.'],
'Hip thrust':['Upper back on a bench, bar over your hips, feet flat.','Drive through your heels until your hips line up with your torso, pause, then lower.','Don’t overarch your lower back.'],
'Bulgarian split squat':['Rear foot on a bench, front foot a long step ahead.','Lower straight down until the front thigh is parallel, then drive up.','Don’t let the front knee cave in.'],
'Lying leg curl':['Lie face down with the pad just above your heels and hips down.','Curl your heels toward your glutes, pause, then lower for 3 seconds.','Don’t lift your hips off the pad.'],
'Stiff-leg deadlift':['Stand with the bar at your thighs, legs nearly straight.','Hinge forward keeping the bar close until you feel the stretch, then stand.','Don’t round your back.']
};

const pad = (n) => String(n).padStart(2, "0");
export const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const nice = (k) => {
  const [y, m, d] = k.split("-");
  return new Date(y, m - 1, d).toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" });
};
