// steps: numbered cues covering setup → movement → finish
// cues:  2-3 short form reminders shown as a callout block

export const EXERCISE_DEMOS = {
  // ── Push Variations ──────────────────────────────────────────────────────
  "Standard Push-up": {
    steps: ["High plank: hands shoulder-width, wrists directly under shoulders, body forms a straight line from head to heels.", "Bend elbows to 45° — not flared wide — and lower your chest until it nearly touches the floor.", "Press the floor away to return to start. Keep your core braced throughout."],
    cues: ["Elbows track at 45°, not 90°", "Hips stay level — no sagging or piking", "Look slightly forward, not straight down"],
  },
  "Incline Push-up": {
    steps: ["Place hands on a bench, chair, or wall at an angle. The higher the surface, the easier.", "Walk feet back so your body forms a straight diagonal line from head to heels.", "Lower chest to the edge of the surface, elbows at 45°, then press back."],
    cues: ["Higher surface = less load on the joint", "Maintain the plank body-line at all times", "Full range of motion — don't stop halfway"],
  },
  "Decline Push-up": {
    steps: ["Place feet on an elevated surface (chair or step), hands on the floor shoulder-width.", "Body angles downhill — upper chest and shoulders take more load.", "Lower chest to floor with elbows at 45°, then press back up."],
    cues: ["Skip if shoulders impinge in this position", "Keep core tight to avoid lower-back arch", "Higher feet = greater challenge"],
  },
  "Diamond Push-up": {
    steps: ["Place hands close together under your chest so thumbs and index fingers form a diamond shape.", "Extend into plank position — straight line from head to heels.", "Lower chest slowly toward hands, elbows tracking toward hips, then press up."],
    cues: ["Triceps and inner chest do the work", "Avoid if wrists or shoulders flare", "Start on knees if full form is too difficult"],
  },
  "Wide-Arm Push-up": {
    steps: ["Place hands wider than shoulder-width, fingertips pointing slightly outward.", "Lower chest to a point between your hands — elbows angle out wider than 45°.", "Press back up evenly through both palms."],
    cues: ["Wider grip shifts load to outer chest", "Don't let elbows flare excessively wide", "Slow the descent for more chest activation"],
  },
  "Hand-Release Push-up": {
    steps: ["Lower yourself all the way to the floor under full control.", "At the bottom, briefly lift both hands off the floor (a centimetre is enough).", "Replace hands and press explosively back to the top."],
    cues: ["Eliminates momentum — each rep starts fresh", "Controlled descent every time — don't drop", "Develops strength in the bottom push-up position"],
  },
  "Pike Push-up": {
    steps: ["Start in downward-dog: hips high, hands and feet on the floor forming an inverted V.", "Bend elbows and lower the top of your head toward the floor between your hands.", "Press back up by straightening your arms — this mimics an overhead shoulder press."],
    cues: ["Hips stay high throughout the movement", "Skip if you feel shoulder impingement", "Warm wrists thoroughly before starting"],
  },
  "Wall Push-up": {
    steps: ["Stand about 2 feet from a wall, place hands flat at chest height.", "Keeping a straight body line, lean and lower your chest toward the wall.", "Press back to start — slow and controlled both ways."],
    cues: ["Great for shoulder recovery or as a warm-up", "Control both the down and up phases equally", "Step closer to the wall to reduce difficulty"],
  },
  "Knee Push-up": {
    steps: ["Kneel on the floor, hands just wider than shoulder-width, knees behind your hips.", "Lower chest to the floor with elbows at 45°, maintaining a straight line from knees to head.", "Press back up and repeat."],
    cues: ["Don't let hips pike up or sag toward the floor", "Same elbow angle as a standard push-up", "A good starting point before progressing to full push-ups"],
  },
  "Archer Push-up": {
    steps: ["Start in a wide-arm plank, hands much wider than shoulders.", "Shift weight toward one arm, bending that elbow while the opposite arm stays fully straight.", "Lower chest toward the bent-arm side, then press back up. Alternate sides."],
    cues: ["The straight arm must not sag — keep it engaged", "Advanced — build to it from the wide-arm push-up", "Wrists bear high shear load — warm up first"],
  },
  "Pseudo Planche Push-up": {
    steps: ["Get into plank position but walk hands back so wrists are near hip level.", "Arms angle back — this approximates a gymnastics planche direction.", "Perform a push-up from this position; wrists and shoulders absorb a much higher load."],
    cues: ["Extremely wrist-intensive — warm up fully", "Lean further forward to increase difficulty", "Not for beginners — build shoulder strength first"],
  },
  "Slow Negative Push-up": {
    steps: ["Start at the top of a push-up position.", "Take 5 full seconds to lower all the way to the floor, maintaining perfect alignment.", "Reset at the top (push from floor or use knees) and repeat."],
    cues: ["The slow descent is where strength is built", "Keep breathing — don't hold your breath", "3–5 reps is plenty; quality over quantity"],
  },
  // ── Pull & Row ────────────────────────────────────────────────────────────
  "Pull-up (overhand)": {
    steps: ["Grab the bar overhand (palms away), slightly wider than shoulder-width.", "Start from a full dead hang — arms straight, shoulders relaxed down.", "Pull chest toward the bar by driving elbows down and toward your hips. Chin clears the bar at the top."],
    cues: ["Think 'elbows to pockets,' not just 'pull up'", "No kipping — strict form builds real strength", "Lower slowly — the descent builds as much as the pull"],
  },
  "Chin-up (underhand)": {
    steps: ["Grab the bar underhand (palms facing you), shoulder-width apart.", "Start from a full dead hang with arms extended.", "Pull until chin clears the bar, leading with your chest. Lower under control."],
    cues: ["Biceps contribute more here than the overhand pull-up", "Generally easier for beginners than overhand grip", "Shoulder-friendlier option if pull-ups cause discomfort"],
  },
  "Australian Pull-up": {
    steps: ["Position yourself under a low bar or table edge and grip it with both hands, arms extended.", "Walk feet out until your body forms a straight diagonal line — the more horizontal, the harder.", "Pull your chest up to the bar by driving elbows toward your hips, then lower."],
    cues: ["Keep hips and knees extended — no sagging", "More horizontal body = harder", "Great progression before full pull-ups"],
  },
  "Doorframe Row": {
    steps: ["Stand in a doorway and grip both sides of the frame at chest height.", "Walk feet forward until you're leaning back at an angle, arms extended.", "Pull chest toward the doorframe by driving elbows back. Squeeze shoulder blades at the top."],
    cues: ["Keep body rigid — this is a row, not a squat", "Adjust lean angle to control difficulty", "Excellent equipment-free back exercise"],
  },
  "Towel Row": {
    steps: ["Loop a towel around a fixed pole or railing and hold both ends.", "Walk feet forward until you're leaning back at an angle.", "Pull your chest toward the anchor by driving elbows toward your hips."],
    cues: ["Verify the anchor point can hold your full body weight", "Same pull pattern as a cable row", "Lean further back to increase the challenge"],
  },
  "Negative Pull-up": {
    steps: ["Use a chair or box to get into the top position with chin above the bar.", "Step off and lower yourself as slowly as possible — aim for 5–10 seconds.", "When fully extended, step back up and repeat."],
    cues: ["Negatives are among the fastest ways to build pull-up strength", "Resist every centimetre of the descent — don't drop", "3–5 reps per set is ideal for strength building"],
  },
  "Scapular Pull-up": {
    steps: ["Hang from the bar with arms fully extended and shoulders relaxed.", "Without bending your elbows, shrug your shoulder blades down and together.", "Hold 1 second at the retracted position, then return to the relaxed hang."],
    cues: ["Think 'shoulders down and back,' not up", "Warm-up drill before any pulling exercise", "Protects against shoulder impingement during rows and pull-ups"],
  },
  "Dead Hang": {
    steps: ["Grab the bar with both hands, arms fully extended, feet off the floor.", "Relax your shoulders and let gravity decompress your spine.", "Hold for the prescribed time, breathing steadily."],
    cues: ["Don't shrug — let shoulders fully relax", "Excellent for grip strength and spinal decompression", "Alternate overhand and underhand grip across sets"],
  },
  "Flex Hang (hold at top)": {
    steps: ["Jump or step into the top of a pull-up with chin above the bar.", "Hold this position as long as possible, keeping shoulder blades depressed (pulled down).", "Lower slowly when you can no longer hold form."],
    cues: ["Builds strength at the hardest part of the pull-up", "Shoulder blades stay down, not shrugged up", "Combine with Negative Pull-ups for fastest progress"],
  },
  // ── Dips & Triceps ────────────────────────────────────────────────────────
  "Bench Dip (shallow)": {
    steps: ["Sit on the edge of a bench or chair, grip the edge with fingers forward, feet flat on the floor.", "Slide hips off the bench, arms straight.", "Lower hips by bending elbows to about 90° — no deeper. Press back up."],
    cues: ["Limit depth to protect the shoulder joint", "Elbows track straight back, not flaring out", "Skip if you feel shoulder pinching at the bottom"],
  },
  "Chair Dip": {
    steps: ["Grip the back edge of a sturdy chair behind you, fingers pointing forward, legs extended.", "Lower until elbows reach about 90°, keeping body close to the chair.", "Press through palms to return to start."],
    cues: ["Further legs extend = harder", "Elbows track directly behind you, not outward", "Use the heaviest chair available — it must not tip"],
  },
  "Tricep Push-up": {
    steps: ["Start in a high plank with hands directly under shoulders — narrower than standard push-up.", "Keep elbows pinned tight to your sides as you lower your chest.", "Press back up, maintaining elbow contact with your ribcage throughout."],
    cues: ["Arms should feel like a close-grip bench press", "Elbows never flare outward during this movement", "Much more tricep-focused than a standard push-up"],
  },
  "Diamond Push-up (tricep focus)": {
    steps: ["Place both hands together under your sternum, forming a diamond with thumbs and index fingers.", "Lower your chest slowly toward your hands, elbows tracking toward your hips.", "Press straight up, focusing on squeezing the back of the upper arms."],
    cues: ["Visualize pushing the floor apart with both palms", "Wrists may fatigue — use fists if needed", "Beginners: perform from knees first"],
  },
  // ── Core & Abs ────────────────────────────────────────────────────────────
  "Dead Bug": {
    steps: ["Lie on your back, arms extended toward the ceiling, knees bent at 90° with shins parallel to the floor.", "Press your lower back firmly into the floor — maintain this throughout the entire set.", "Slowly lower your right arm overhead while extending the left leg straight. Return, then switch sides."],
    cues: ["Lower back stays glued to the floor — this is the only rule that matters", "Opposite arm and leg move simultaneously", "Slow and controlled — 3 seconds each direction"],
  },
  "Bird Dog": {
    steps: ["Start on all fours: hands under shoulders, knees under hips, spine neutral.", "Brace your core and extend your right arm forward while simultaneously extending your left leg back.", "Hold 2 seconds, return to start, then switch sides."],
    cues: ["Hips must not rotate or shift sideways", "Think long — reach arm and leg away from center", "If you wobble, slow down; stability is the goal here"],
  },
  "Plank (standard)": {
    steps: ["Get into a push-up position, then lower onto your forearms. Elbows under shoulders.", "Hold a straight line from head to heels — hips level, core engaged.", "Breathe steadily throughout. Eyes look down at a spot on the floor."],
    cues: ["Don't let hips sag toward the floor", "Squeeze glutes and quads to help brace the core", "Stop when form breaks — a short perfect plank beats a long bad one"],
  },
  "Side Plank": {
    steps: ["Lie on your side, forearm on the floor with elbow directly under shoulder.", "Stack your feet (or stagger for balance) and lift hips off the floor.", "Body forms a straight line from head to feet. Hold steadily."],
    cues: ["Top hand on hip or extended overhead for balance", "Don't let hips drop toward the floor", "Modified: bottom knee stays on the floor"],
  },
  "Glute Bridge": {
    steps: ["Lie on your back, knees bent, feet flat on the floor hip-width apart.", "Brace your core, then press through heels to lift hips until your body forms a straight line from knees to shoulders.", "Squeeze glutes hard at the top for 1 second. Lower slowly."],
    cues: ["Drive through heels, not your toes", "Glute squeeze at the top is where the work happens", "Lower back should not hyperextend at the top"],
  },
  "Single-Leg Glute Bridge": {
    steps: ["Lie on your back, one knee bent with foot flat on the floor. Extend the other leg straight.", "Brace your core and press through the planted heel to lift hips.", "Hold 1 second at the top, then lower. Complete all reps on one side before switching."],
    cues: ["Keep hips level — don't let one side drop", "Extended leg stays in line with the body, not raised higher", "Much harder than it looks — build from two-leg version first"],
  },
  "Hollow Body Hold": {
    steps: ["Lie on your back and press your lower back firmly into the floor.", "Extend arms overhead and legs straight, angled low toward the floor — as low as you can while keeping lower back contact.", "Hold this banana-bowl shape. Breathe steadily."],
    cues: ["Lower back must stay flat — raise legs if it arches away from the floor", "Arms and legs are just lever arms; your core is doing the work", "Military and gymnastics staple — build time gradually"],
  },
  "Bent-Knee Leg Raise": {
    steps: ["Lie on your back, hands under your glutes for support.", "With knees bent at 90°, raise them toward your chest.", "Lower shins back to the starting position without letting feet touch the floor."],
    cues: ["Bent knees reduce the lever arm and protect the lower back", "Keep lower back pressed down, not arching off the floor", "Add a hip lift at the top for more lower-ab engagement"],
  },
  "Crunch (controlled)": {
    steps: ["Lie on your back, knees bent, feet flat. Place hands lightly behind your head — do not interlace fingers or pull.", "Curl your upper back off the floor by bringing your chest toward your knees — not your head toward your knees.", "Lower back to the floor under full control."],
    cues: ["Lift with your abs, not your neck or your hands", "Keep elbows in peripheral vision — if you can't see them, your hands are pulling", "Small and slow beats big and fast every time"],
  },
  "Bicycle Crunch": {
    steps: ["Lie on your back, knees bent at 90°, hands lightly behind your head.", "Bring one knee toward your chest while rotating your opposite shoulder toward that knee.", "Simultaneously extend the other leg straight. Alternate in a slow, controlled pedaling motion."],
    cues: ["Slow rotation is more effective than speed", "Don't pull your head — just support its weight", "True torso rotation, not just elbow movement"],
  },
  "Flutter Kick": {
    steps: ["Lie on your back, hands under your glutes for lower-back support.", "Lift both legs about 6 inches off the floor. Press lower back into the floor.", "Make small, alternating up-and-down kicks with straight legs."],
    cues: ["Lower back stays flat — raise legs higher if it arches", "Small kicks, not wide — the core engagement is the point", "Skip if hip flexors are causing lower-back discomfort"],
  },
  "Superman Hold": {
    steps: ["Lie face down on the floor, arms extended overhead.", "Simultaneously lift your arms, chest, and legs off the floor by squeezing your glutes and back muscles.", "Hold 2 seconds at the top. Lower slowly and repeat."],
    cues: ["Look down at the floor — don't strain your neck by looking up", "Squeeze glutes hard to protect the lower back", "If lower back pinches, reduce the height of the lift"],
  },
  "Reverse Snow Angel (floor)": {
    steps: ["Lie face down, arms at your sides, palms down.", "Lift arms slightly off the floor and sweep them up alongside your ears, squeezing shoulder blades together.", "Return arms to sides. Keep arms off the floor throughout the full set."],
    cues: ["Rear deltoids and upper back are the primary movers", "Keep chest lightly on the floor — don't lift your torso", "Combine with YTW for a complete posture session"],
  },
  "V-Sit Hold": {
    steps: ["Sit on the floor and lean back slightly, lifting your feet off the floor.", "Extend arms forward parallel to the floor — body forms a V shape.", "Hold the position, balancing on your tailbone. Keep spine as tall as possible."],
    cues: ["Advanced — skip if lower back flares", "Beginners: bend knees to shorten the lever arm", "Engage entire core — not just hip flexors"],
  },
  "Windshield Wiper (bent knee)": {
    steps: ["Lie on your back, knees bent at 90°, shins parallel to the floor. Arms extended at your sides.", "Slowly lower both knees toward the floor on one side — only as far as your lower back stays flat.", "Return to center, then rotate to the other side."],
    cues: ["Rotation comes from obliques, not momentum", "Shoulders stay flat on the floor throughout", "Slow and controlled — speed defeats the purpose"],
  },
  "Plank Hip Dip": {
    steps: ["Start in a forearm plank with solid alignment.", "Rotate your hips and dip them toward the right — as close to the floor as control allows.", "Return to center and dip left."],
    cues: ["Elbows stay planted and stable", "Small controlled movement — not a big swing", "Obliques drive the motion, not momentum"],
  },
  "Ab Wheel Rollout (from knees)": {
    steps: ["Kneel on the floor with the ab wheel in front of you, gripping both handles.", "Brace your core and roll forward slowly, extending arms as far as control allows with your back flat.", "Pull the wheel back by contracting your abs hard. That's one rep."],
    cues: ["Don't let the lower back arch as you extend — this is the key to staying safe", "Start with short rolls until your core handles full extension", "One of the hardest core movements that exists — respect the difficulty"],
  },
  "Seated Knee Tuck": {
    steps: ["Sit on the edge of a chair, hands gripping the sides for support, leaning back slightly.", "Extend legs straight in front of you, then pull knees in toward your chest.", "Return to extended position without letting feet fully rest on the floor."],
    cues: ["Keep your back from rounding too much — maintain a slight chest lift", "Breathe out as you pull knees in", "Modify by lifting one knee at a time"],
  },
  // ── Lower Body ────────────────────────────────────────────────────────────
  "Romanian Deadlift (BW)": {
    steps: ["Stand with feet hip-width apart, soft bend in the knees.", "Push hips back while keeping your back flat. Let your torso lower toward the floor.", "Feel the hamstrings load with tension. Drive hips forward to return to standing, squeezing glutes."],
    cues: ["The hinge is at the hips — back stays flat, never rounded", "Look slightly forward, not straight down", "Hamstrings feel tension; lower back should feel none"],
  },
  "Good Morning (bodyweight)": {
    steps: ["Stand with feet hip-width, hands behind your head with elbows wide (or crossed on chest).", "Hinge at the hips and lower your torso toward parallel with the floor, maintaining a flat spine.", "Drive hips forward to return to standing. Squeeze glutes at the top."],
    cues: ["Same hip hinge as the RDL — back stays flat", "Any rounding of the spine ends the set", "Slow and deliberate — no bouncing or momentum"],
  },
  "Bodyweight Squat": {
    steps: ["Stand with feet shoulder-width, toes turned slightly outward.", "Push hips back and bend knees, lowering until thighs are roughly parallel to the floor.", "Press through heels to return to standing."],
    cues: ["Chest stays tall — don't fold forward", "Knees track over your toes, not caving inward", "Adjust depth to where your knees are comfortable"],
  },
  "Reverse Lunge": {
    steps: ["Stand tall with feet together.", "Step one foot back and lower your rear knee toward the floor — front thigh parallel to floor.", "Press through the front heel to return to standing. Alternate legs."],
    cues: ["Far easier on the knee than a forward lunge", "Torso stays upright — don't lean forward", "Front knee stays behind your toes"],
  },
  "Wall Sit": {
    steps: ["Stand with your back against a wall, feet about 2 feet in front of you, shoulder-width.", "Slide down the wall until thighs are parallel to the floor — 90° knee angle.", "Hold the position. Hands rest on thighs or extend forward."],
    cues: ["Back stays flat on the wall — don't slide forward", "Don't let knees cave inward", "If 90° causes pain, stay at a shallower angle"],
  },
  "Sumo Squat": {
    steps: ["Stand wider than shoulder-width, toes turned out at about 45°.", "Push hips back and lower into a squat — knees track in the direction of your toes.", "Press through heels to return to standing, squeezing glutes at the top."],
    cues: ["Inner thighs and glutes are the primary movers", "Keep chest tall — avoid excessive forward lean", "Great for those with limited ankle mobility"],
  },
  "Pulse Squat": {
    steps: ["Lower into a squat with thighs at or near parallel.", "Stay at the bottom and perform small 2–3 inch pulses up and down.", "Stay in the bottom range — don't return to standing between reps."],
    cues: ["Isometric work at the hardest position — intentional discomfort", "Keep chest tall during pulses", "30 seconds at the end of a squat set is brutally effective"],
  },
  "Side Lunge": {
    steps: ["Stand with feet together.", "Take a large step directly to one side, keeping that foot flat.", "Bend the lunging knee and push hips back — other leg stays straight. Push off to return."],
    cues: ["Step wide enough to feel an inner-thigh stretch", "Chest stays tall — don't fold forward", "Knee tracks over the middle of your foot, not caving inward"],
  },
  "Step-up (low step)": {
    steps: ["Stand in front of a low step (6–8 inches high).", "Place one foot fully on the step. Press through that heel to lift your body — don't push off the ground foot.", "Step down slowly. Complete all reps on one side before switching."],
    cues: ["Drive through the top foot — the ground foot is just a safety net", "Full hip extension at the top — stand tall", "Slow the step-down to maximize strength development"],
  },
  "Calf Raise": {
    steps: ["Stand with feet hip-width, toes forward. Use a wall for balance if needed.", "Rise onto the balls of your feet as high as possible.", "Lower heels all the way down — use a step edge for full range."],
    cues: ["Full range of motion — all the way up, all the way down", "Slow the descent for better calf development", "Single-leg version is significantly harder — a natural progression"],
  },
  "Single-Leg Calf Raise": {
    steps: ["Stand on one foot on the edge of a step, heel hanging off.", "Rise onto the ball of your foot as high as possible.", "Lower heel below the step level for maximum range. Complete all reps before switching."],
    cues: ["Rest a hand lightly on a wall for balance", "Full range of motion is the point — don't cheat the descent", "Much harder than the two-leg version"],
  },
  "Glute Kickback": {
    steps: ["Start on all fours: hands under shoulders, knees under hips, spine neutral.", "Keep knee bent at 90° and flex the foot, then drive one heel toward the ceiling by contracting the glute.", "Lower with control and repeat before switching legs."],
    cues: ["Don't rotate your hip open — hips stay squared to the floor", "The glute does the lifting, not your lower back", "Pair with Fire Hydrant for a complete hip circuit"],
  },
  "Fire Hydrant": {
    steps: ["Start on all fours: hands under shoulders, knees under hips.", "Keep the knee bent and lift one leg out to the side.", "Lower under control and repeat before switching sides."],
    cues: ["Hip abductors and glute medius drive this movement", "Hips must stay level — don't tilt away from the working leg", "Excellent for knee stability by strengthening the outer hip"],
  },
  "Donkey Kick": {
    steps: ["Start on all fours with a neutral spine.", "Drive one heel up toward the ceiling, keeping the knee bent at 90°.", "Squeeze the glute at the top. Lower slowly without letting the knee touch the floor."],
    cues: ["Focus on glute contraction, not height of the leg", "Don't arch the lower back to gain height", "Hips stay square to the floor throughout"],
  },
  "Squat Hold": {
    steps: ["Lower into a squat position — thighs at or near parallel.", "Hold completely still. Breathe steadily.", "Reset posture at any point it breaks — don't chase the clock with bad form."],
    cues: ["Isometric quad and glute work — surprisingly demanding", "Adjust depth to where you can maintain proper form", "Knees stay tracking over toes throughout the hold"],
  },
  "Lateral Leg Raise (standing)": {
    steps: ["Stand tall and use a wall for balance if needed.", "Keep one leg straight and lift it directly to the side — as high as is comfortable.", "Lower with control. Complete all reps before switching sides."],
    cues: ["Hip abductors (outer hip) drive this movement", "Don't lean your torso sideways to gain height", "Slow tempo is far more effective than momentum"],
  },
  // ── Back & Posture ────────────────────────────────────────────────────────
  "Superman": {
    steps: ["Lie face down with arms extended overhead and legs straight behind you.", "Simultaneously lift arms and legs off the floor by contracting your back and glutes.", "Hold 2 seconds at the top. Lower slowly."],
    cues: ["Eyes look down at the floor — don't strain your neck up", "Squeeze glutes to protect your lower back", "If lower back pinches, reduce the height of the lift"],
  },
  "Reverse Snow Angel": {
    steps: ["Lie face down, arms at your sides, palms facing up.", "Lift arms off the floor and sweep them up toward your head in a wide arc.", "Sweep back down to sides. Keep arms off the floor throughout the full set."],
    cues: ["Rear deltoids and upper back are the movers", "Chest stays lightly on the floor — don't lift your torso", "Also called 'prone lateral raise'"],
  },
  "YTW (floor)": {
    steps: ["Lie face down, arms extended. Raise arms slightly off the floor.", "Y: reach arms up at 45° forming a Y shape — hold 2 seconds. T: arms straight out at shoulder height — hold 2 seconds. W: bend elbows to 90° with hands at ear height — hold 2 seconds.", "That sequence is one rep. Thumbs point up for each position."],
    cues: ["Each position targets different rear-delt and upper-back muscles", "Pinch shoulder blades together — scapulae do the work", "Small movement — this is precision, not power"],
  },
  "Prone Hip Extension": {
    steps: ["Lie face down, forehead resting on your hands.", "Keeping one leg straight, lift it a few inches off the floor by squeezing the glute.", "Hold 1 second at the top, lower slowly, and repeat before switching."],
    cues: ["Glute does the lifting — lower back should feel minimal work", "Keep hips pressed flat on the floor", "Very small movement — focus on the squeeze, not the height"],
  },
  "Cat-Cow Stretch": {
    steps: ["Start on all fours: wrists under shoulders, knees under hips.", "Exhale and round your entire spine toward the ceiling (Cat).", "Inhale and drop your belly, lifting chest and tailbone (Cow). Flow smoothly between the two."],
    cues: ["Exhale on Cat, inhale on Cow", "Move slowly — feel each vertebra participate", "Mobility work, not strength — control and range matter most"],
  },
  "Thoracic Extension (on floor)": {
    steps: ["Sit in front of a rolled towel placed horizontally behind your mid-back.", "Lean back over it, hands behind your head, and let your upper back gently extend over the roll.", "Hold 10–20 seconds, then shift to a different vertebra level."],
    cues: ["Target mid-back (T4–T8), not your lower back", "Gentle weight of your head provides the stretch", "Counteracts hours of forward posture — worth doing daily"],
  },
  "Wall Angels": {
    steps: ["Stand with your back flat against a wall, feet 6 inches from the base.", "Raise arms to a goalpost position (elbows at 90°, upper arms parallel to floor) — both elbows touching the wall.", "Slide arms up overhead and back down, keeping contact with the wall throughout."],
    cues: ["If arms lift off the wall, work within your available range — don't force it", "Reveals shoulder mobility restrictions quickly", "Back must stay flat on wall — don't let it arch away"],
  },
  // ── Cardio & Conditioning ─────────────────────────────────────────────────
  "March in Place": {
    steps: ["Stand tall with core engaged.", "Alternate lifting knees to hip height in a controlled marching tempo.", "Swing arms naturally as you march."],
    cues: ["Keep core engaged — don't slump forward", "Lift knees high enough to feel hip flexors engage", "Beginner-friendly — anyone can do this"],
  },
  "Low-Impact Jumping Jacks": {
    steps: ["Stand with feet together, arms at sides.", "Step one foot out to the side while raising arms overhead.", "Return foot in and lower arms. Alternate sides rhythmically."],
    cues: ["Step only — no jumping required", "Keep a steady rhythm for a cardio effect", "Maintain upright posture throughout"],
  },
  "Slow Mountain Climbers": {
    steps: ["Start in a high plank: hands under shoulders, body in a straight line.", "Drive one knee slowly toward your chest without letting hips rise.", "Return to start, then drive the other knee. Alternate."],
    cues: ["Slow pace = more core work, less cardio impact", "Keep hips level — don't pike up", "Wrists bear significant load — warm up first"],
  },
  "Modified Burpee (no jump)": {
    steps: ["Stand tall, then hinge and place hands on the floor in front of you.", "Step one foot back, then the other, to a plank position.", "Step feet back in, then stand tall. No jumping at any stage."],
    cues: ["Step in and out — don't hop", "Flat back in the plank position", "Can use a bench or chair for hand placement to reduce wrist load"],
  },
  "Bear Crawl": {
    steps: ["Start on all fours, knees hovering just 1 inch above the floor.", "Move forward by stepping right hand + left foot simultaneously.", "Continue crawling, keeping knees just off the floor and back flat."],
    cues: ["Keep hips low and level — don't waddle side to side", "Small steps — control is the point, not speed", "Extremely demanding for both shoulders and core simultaneously"],
  },
  "Lateral Shuffle (slow)": {
    steps: ["Stand in a slight athletic squat, feet shoulder-width.", "Step the lead foot out to the side, then bring the trail foot to close the gap.", "Maintain consistent distance between feet and stay in the squat throughout."],
    cues: ["Stay low — the moment you stand up, you lose the benefit", "Face forward the entire time", "Great for hip abductors and lateral stability"],
  },
  "High Knee March": {
    steps: ["Stand tall.", "Alternate driving knees above hip height in an exaggerated marching tempo.", "Swing opposite arms to balance and add upper-body engagement."],
    cues: ["Core stays tight — don't let your torso bounce", "Drive the knee up — don't lean back to compensate", "Hip flexors will burn; that's the intent"],
  },
  "Butt Kicker March": {
    steps: ["Stand tall and march in place.", "As you step, bring each heel up toward your glutes.", "Stay upright — don't lean forward."],
    cues: ["Hamstring activation without running impact", "Slow march keeps it safe for all fitness levels", "Pair with High Knee March for a complete activation sequence"],
  },
  "Inchworm": {
    steps: ["Stand with feet hip-width. Hinge at the hips and place hands on the floor.", "Walk hands forward until you're in a plank position.", "Walk hands back toward your feet, then stand tall. That's one rep."],
    cues: ["Keep legs as straight as your hamstrings allow — you'll feel the stretch", "Flat back in the plank — no sagging hips", "Wrists and lower back both load heavily — warm up first"],
  },
  "Squat-to-Stand": {
    steps: ["Stand with feet hip-width. Hinge down and hold your toes with both hands.", "Use the grip to pull your chest up and sink into a deep squat — back as flat as possible.", "Drive hips up to a standing position while keeping hands on toes. Repeat."],
    cues: ["One of the best mobility warm-up drills that exists", "The toe grip lets you feel the hip hinge while mobilizing the hamstrings", "Not a speed drill — take your time with each rep"],
  },
  "Slow Burpee (4-count)": {
    steps: ["Count 1: hinge and place hands on the floor. Count 2: step or jump feet to plank.", "Count 3: perform a push-up (optional). Count 4: return feet to hands and stand.", "Everything is slow and deliberate — this is a 4-count movement."],
    cues: ["Step instead of jumping if joints are a concern", "Wrist, shoulder, and knee demands are all high — warm up first", "3 reps done perfectly beats 10 done poorly"],
  },
  "Standing Cross-Body Crunch": {
    steps: ["Stand with feet shoulder-width, hands lightly behind your head.", "Drive one knee up while rotating your opposite elbow toward that knee.", "Return to start and alternate sides rhythmically."],
    cues: ["Rotation comes from the torso — not just the elbow moving", "Core stays engaged throughout the full set", "Light cardio + oblique work — two benefits in one"],
  },
  // ── Mobility & Warm-Up ────────────────────────────────────────────────────
  "Arm Circles (forward & back)": {
    steps: ["Stand with arms extended straight out to the sides.", "Make 10 small circles forward, then 10 large circles forward.", "Reverse: 10 small and 10 large circles backward."],
    cues: ["Essential before any pushing or pressing exercise", "Start small and progressively increase the diameter", "Feel the shoulder joint warming up with each rotation"],
  },
  "Shoulder Rolls": {
    steps: ["Stand tall, arms relaxed at your sides.", "Roll both shoulders forward in a large circle: up, forward, down, back.", "Complete reps, then reverse direction."],
    cues: ["Move slowly — feel the full range at the top and bottom", "Lubricates the shoulder girdle before upper-body work", "Combine with Arm Circles for a complete shoulder warm-up"],
  },
  "Hip Circle (standing)": {
    steps: ["Stand with feet shoulder-width, hands on hips.", "Move your hips in a large clockwise circle.", "Complete reps, then reverse to counterclockwise."],
    cues: ["Make the circle as wide as possible", "Move slowly enough to feel the entire range", "Warms the hip joint before squats, lunges, and deadlifts"],
  },
  "Leg Swing (front/back)": {
    steps: ["Stand beside a wall for balance, one hand touching it lightly.", "Swing the outside leg forward as high as control allows, then back behind you.", "Keep the swing relaxed and dynamic — this is a mobility drill, not a static stretch."],
    cues: ["Swing from the hip — don't let momentum come from your spine", "Controlled ballistic movement — don't force the range", "10 reps is enough; you're priming the hamstrings, not exhausting them"],
  },
  "Leg Swing (side/side)": {
    steps: ["Stand facing a wall, both hands touching for balance.", "Swing one leg across your body to the opposite side, then out to your side as far as it comfortably goes.", "Keep the movement smooth and controlled."],
    cues: ["Hip abductors and adductors both get primed", "Stay upright — don't lean away from the swinging leg", "Pairs with front/back swings for a complete hip warm-up"],
  },
  "Ankle Circle": {
    steps: ["Sit or stand and lift one foot slightly off the floor.", "Rotate the ankle in a full clockwise circle — as wide as possible.", "Complete reps, then reverse direction. Switch feet."],
    cues: ["Ankle mobility affects knee and hip mechanics downstream", "Often overlooked — critical for sedentary adults", "Make the circle as full and wide as possible"],
  },
  "Wrist Circle": {
    steps: ["Extend arms in front of you with hands in loose fists.", "Rotate both wrists slowly clockwise, then counterclockwise.", "Also: interlace fingers and rotate both wrists together."],
    cues: ["Non-negotiable before any push-up or plank work", "If wrists click, use smaller circles first", "Pain during wrist circles is a signal to modify push-up grip"],
  },
  "Cat-Cow": {
    steps: ["Start on all fours: wrists under shoulders, knees under hips.", "Exhale: round your entire spine toward the ceiling (Cat).", "Inhale: drop your belly, lift chest and tailbone (Cow). Flow between the two."],
    cues: ["Breathe into each position — don't rush", "Move slowly so each vertebra participates", "Most effective lower-back warm-up before any loaded movement"],
  },
  "Child's Pose": {
    steps: ["Kneel on the floor and sit hips back toward your heels.", "Extend arms forward on the floor and rest your forehead down.", "Breathe deeply — feel the lower back and hips expand with each inhale."],
    cues: ["Wide knees open the hips more", "Breathe into your lower back — feel it expand with each inhale", "Great recovery reset between hard sets or at the end of a workout"],
  },
  "Cobra Stretch": {
    steps: ["Lie face down, hands flat under your shoulders.", "Gently press up, lifting your chest off the floor while keeping hips and lower body relaxed on the floor.", "Hold 20 seconds. Elbows can remain slightly bent."],
    cues: ["Therapeutic for most lumbar disc issues (McKenzie extension)", "Skip if you have spinal stenosis", "If wrists are a concern, perform on forearms (Sphinx pose)"],
  },
  "Hip Flexor Stretch (kneeling)": {
    steps: ["Kneel on one knee, the other foot planted in front of you.", "Shift weight forward until you feel a deep stretch in the front of the rear hip.", "Hold 20 seconds. Keep torso tall — don't lean forward."],
    cues: ["Hip flexors are chronically tight from sitting — this is a priority", "Squeeze the glute of the rear leg to deepen the stretch", "Use a folded towel under the knee if it's uncomfortable"],
  },
  "World's Greatest Stretch": {
    steps: ["Start in a deep lunge (right foot forward). Place both hands on the floor inside your right foot.", "Rotate your right arm toward the ceiling, opening the chest. Hold 2 seconds.", "Return hand to floor, push back toward a hamstring stretch, then switch to the left side."],
    cues: ["One rep covers hips, thoracic spine, and hamstrings", "Move slowly — don't rush through the rotation", "5 reps per side as a warm-up covers your entire body"],
  },
  "Doorway Chest Stretch": {
    steps: ["Stand in a doorway, elbows at 90° and forearms on the doorframe.", "Step forward slightly until you feel a stretch across the chest and front of the shoulders.", "Hold 20 seconds. Breathe into the stretch."],
    cues: ["High elbows target lower chest; low elbows target upper chest", "Opens what desk posture closes — do this daily", "Never bounce — hold a steady stretch only"],
  },
  "Thread the Needle": {
    steps: ["Start on all fours with a neutral spine.", "Slide one arm under your body, palm facing up, until your shoulder and ear rest on the floor.", "Hold, feeling the rotation through your upper back. Return and switch sides."],
    cues: ["The threading arm reaches under as far as it can go", "Thoracic spine rotation — not just a shoulder stretch", "Great for upper-back tightness from desk work"],
  },
  "Neck Rolls (slow)": {
    steps: ["Sit or stand with good posture.", "Slowly drop your right ear toward your right shoulder. Roll your head forward and across to the left.", "Continue in a slow, controlled arc. Do NOT roll the head backward into hyperextension."],
    cues: ["Slow is the only acceptable speed for this exercise", "Never roll the head back into extension", "Any sharp or pinching sensation means stop immediately"],
  },

  // ── Push ──
  "Scapular Push-up": {
    steps: ["High plank or knees down, arms locked straight.", "Let your chest sink between your shoulders so the shoulder blades pinch together.", "Push the floor away and spread the blades apart, rounding the upper back slightly."],
    cues: ["Elbows never bend", "Small movement — only the shoulder blades travel"],
  },
  "Staggered Push-up": {
    steps: ["High plank with one hand a palm-length forward of the shoulder and the other a palm-length back.", "Lower your chest between your hands, elbows at about 45°.", "Press up, finish the reps, then switch which hand is forward."],
    cues: ["Hips stay square to the floor", "Same depth on both sides"],
  },
  "Shoulder Tap Push-up": {
    steps: ["Do one push-up with feet slightly wider than hip-width.", "At the top, lift one hand and tap the opposite shoulder, then the other.", "That's one rep. Drop to the knees for the push-up if the taps make you twist."],
    cues: ["Hips don't rock during the taps", "Wider feet make it more stable"],
  },
  "Hindu Push-up": {
    steps: ["Start in a pike: hips high, hands and feet on the floor, arms straight.", "Bend the elbows and swoop your chest low between your hands, then up and forward until arms are straight and chest is lifted.", "Push your hips straight back up to the pike without reversing the swoop."],
    cues: ["One smooth arc, no jerking", "Skip the lifted-chest finish if your lower back complains"],
  },
  "Spiderman Push-up": {
    steps: ["Start in a high plank.", "As you lower, bring one knee out to the side toward the same-side elbow.", "Press up while returning the foot. Alternate sides."],
    cues: ["Hips stay low, not piked", "Go only as deep as you can control"],
  },
  "Wall-Supported Pike Hold": {
    steps: ["Kneel facing away from a wall with hands on the floor about a leg-length from it.", "Walk your feet up the wall to hip height so your body makes an upside-down L.", "Push the floor away, head between your arms, and hold. Walk down under control."],
    cues: ["Hips stacked over shoulders", "Come down before your arms shake", "Skip if you get head pressure or dizziness"],
  },

  // ── Pull ──
  "Assisted Pull-up": {
    steps: ["Loop a band over the bar and under one foot or knee, or rest one foot on a chair in front of you.", "From a full hang, pull your chest toward the bar, driving elbows down to your ribs.", "Lower for a full 2–3 seconds to straight arms."],
    cues: ["Use only as much help as you need", "Shoulders down, away from your ears"],
  },
  "Feet-Elevated Row": {
    steps: ["Set up under a sturdy table edge or low bar, heels on a chair so your body is horizontal.", "Squeeze your glutes and pull your chest to the bar, elbows about 45° from your sides.", "Lower with control to straight arms."],
    cues: ["Body stays a straight plank", "Pause for a beat at the top"],
  },
  "Towel Bicep Curl": {
    steps: ["Sit on a chair and loop a towel under one foot, holding an end in each hand or both in one.", "Curl your hands toward your shoulders while your leg resists by pressing down.", "Lower slowly, still resisting. You control the difficulty with your leg."],
    cues: ["Elbows stay pinned to your ribs", "Three seconds up, three seconds down"],
  },

  // ── Dips ──
  "Support Hold": {
    steps: ["Place hands on parallel bars or the backs of two sturdy, non-tipping chairs.", "Lift your feet and lock your arms straight.", "Push your shoulders down away from your ears and hold, body still."],
    cues: ["Shoulders pressed down, never shrugged", "Keep toes lightly on the floor to make it easier"],
  },
  "Parallel Bar Dip": {
    steps: ["Start in a support hold, arms locked, shoulders down.", "Lean slightly forward and bend your elbows until your upper arms are about parallel to the floor.", "Press back up to locked arms."],
    cues: ["Stop where your shoulders stay comfortable — depth is optional", "Elbows track back, not flared wide"],
  },
  "Incline Tricep Extension": {
    steps: ["Hands on a bench or sturdy table edge, shoulder-width, body in a straight line.", "Bend only at the elbows so your forearms drop and your head moves toward or below the edge.", "Straighten your arms to press back up."],
    cues: ["Elbows point down and stay narrow", "Higher surface = easier"],
  },

  // ── Core ──
  "Kneeling Plank": {
    steps: ["Hands under shoulders, knees on the floor, feet lifted or resting.", "Walk the knees back until your body is straight from head to knees.", "Tuck your tailbone slightly, brace, and hold while breathing normally."],
    cues: ["Straight line from head to knees", "No sagging hips"],
  },
  "Forearm Plank": {
    steps: ["Elbows under shoulders, forearms flat, legs straight behind you on your toes.", "Squeeze glutes and thighs and pull your ribs toward your hips.", "Hold, breathing steadily."],
    cues: ["Push the floor away with your forearms", "Hips level with shoulders — not up, not sagging"],
  },
  "Single-Leg Plank": {
    steps: ["Set up a solid plank on hands or forearms.", "Lift one foot an inch off the floor without letting your hips tilt or rise.", "Hold, then switch legs."],
    cues: ["The lift is tiny — it's about not moving anywhere else", "Squeeze the glute of the lifted leg"],
  },
  "Plank Shoulder Tap": {
    steps: ["High plank with feet wider than hip-width.", "Lift one hand and tap the opposite shoulder, replace it, then the other side.", "Move slowly enough that your hips stay still."],
    cues: ["Imagine a glass of water on your lower back", "Wider feet = easier"],
  },
  "Bear Plank Hold": {
    steps: ["On all fours, hands under shoulders, knees under hips, toes tucked.", "Press into hands and toes and lift your knees one inch off the floor.", "Hold with a flat back, breathing steadily."],
    cues: ["Knees hover low — just an inch", "Back flat enough to balance a cup"],
  },
  "Reverse Plank": {
    steps: ["Sit with legs straight, hands on the floor just behind your hips, fingers pointing toward your feet or out to the sides.", "Press through hands and heels to lift your hips until your body is a straight line.", "Hold, chest open, eyes on the ceiling."],
    cues: ["Squeeze glutes to keep hips up", "Bend the knees to a tabletop if hamstrings or shoulders are tight"],
  },
  "Heel Tap": {
    steps: ["Lie on your back, knees bent, feet flat and close to your hips.", "Lift your shoulder blades slightly and slide one hand down to touch the same-side heel.", "Come back through centre and reach to the other side."],
    cues: ["Bend sideways — don't lift higher", "Chin stays off your chest"],
  },
  "Reverse Crunch": {
    steps: ["Lie on your back, knees bent to 90° above your hips, arms by your sides.", "Curl your pelvis off the floor, bringing your knees toward your chest.", "Lower slowly until your hips touch down — don't let the legs swing."],
    cues: ["The hips lift; the legs just come along", "No momentum"],
  },
  "Sit-up (controlled)": {
    steps: ["Lie on your back, knees bent, feet flat, arms crossed over your chest.", "Tuck your chin slightly and roll up one vertebra at a time until you're sitting tall.", "Roll back down just as slowly."],
    cues: ["Don't hook your feet under anything", "If your back arches or jerks, switch to crunches"],
  },
  "Russian Twist (feet down)": {
    steps: ["Sit with knees bent, heels on the floor, hands clasped at your chest.", "Lean back until your abs switch on, keeping your back long.", "Rotate your ribs to one side, then the other. Both sides is one rep."],
    cues: ["Turn the ribcage, not just the arms", "Long spine — don't slump"],
  },
  "Lying Leg Raise": {
    steps: ["Lie on your back, legs straight, hands under your hips or by your sides.", "Press your low back into the floor and raise both legs to vertical.", "Lower slowly and stop before your back starts to arch."],
    cues: ["Low back stays glued down — that sets your range", "Bend the knees to make it easier"],
  },
  "Hanging Knee Raise": {
    steps: ["Hang from a bar with an overhand grip, shoulders pulled down.", "Without swinging, lift your knees toward your chest, curling the pelvis up at the top.", "Lower slowly to straight legs."],
    cues: ["No swing — pause at the bottom of each rep", "Stay active in the shoulders"],
  },
  "Tuck L-Sit Hold": {
    steps: ["Sit between two sturdy chairs, push-up handles, or with hands flat beside your hips.", "Press down, lock your arms, and lift your hips off the floor.", "Tuck your knees to your chest, lift your feet, and hold."],
    cues: ["Shoulders pushed down hard", "Keep toes on the floor at first and just lift the hips"],
  },

  // ── Lower ──
  "Chair Squat": {
    steps: ["Stand in front of a sturdy chair, feet shoulder-width, toes turned out slightly.", "Reach your hips back and lower under control until you lightly touch the seat.", "Drive through your whole foot to stand tall."],
    cues: ["Touch the seat, don't collapse onto it", "Knees track over toes", "A higher seat is easier on the knees"],
  },
  "Tempo Squat": {
    steps: ["Stand feet shoulder-width.", "Take a full 3 seconds to lower into your squat, then pause 1 second at the bottom.", "Stand up at normal speed."],
    cues: ["Count it out — the slow lowering is the point", "Stay tight in the pause"],
  },
  "Split Squat": {
    steps: ["Take a long step forward and stay there, back heel lifted.", "Lower straight down until both knees are near 90°, back knee hovering above the floor.", "Press through the front foot to rise. Finish the reps, then switch legs."],
    cues: ["Move like an elevator, not an escalator", "Front heel stays down"],
  },
  "Forward Lunge": {
    steps: ["Stand tall, feet hip-width.", "Step forward and lower until both knees are near 90°.", "Push off the front foot to return to standing. Alternate or finish one side first."],
    cues: ["Front knee tracks over the middle toes", "If the knees complain, use the reverse lunge"],
  },
  "Walking Lunge": {
    steps: ["Step forward into a lunge, both knees near 90°.", "Drive through the front foot and bring the back foot through into the next lunge.", "Keep travelling, torso tall."],
    cues: ["Steps stay hip-width apart, like on railroad tracks", "Pause with feet together if balance wobbles"],
  },
  "Curtsy Lunge": {
    steps: ["Stand feet hip-width, hands at your chest.", "Step one foot back and across behind the other, bending both knees.", "Push through the front heel to return. Switch sides."],
    cues: ["Hips and chest stay facing forward", "Front knee stays over the foot — don't let it cave in"],
  },
  "Bulgarian Split Squat": {
    steps: ["Stand a long stride in front of a chair and rest the top of your back foot on the seat.", "Lower straight down until your front thigh is near parallel.", "Drive through the front heel to stand."],
    cues: ["Most of your weight is on the front leg", "Hold a wall or doorframe for balance at first"],
  },
  "Cossack Squat": {
    steps: ["Stand in a wide stance, toes turned out a little.", "Shift your weight to one side and sit into that hip while the other leg stays straight, its toes lifting.", "Push back to centre and go to the other side."],
    cues: ["Heel of the bent leg stays down", "Hold a doorframe and limit depth until the hips open up"],
  },
  "Assisted Pistol Squat": {
    steps: ["Stand beside a doorframe or sturdy post and hold it at chest height.", "Lift one foot forward and sit back and down on the other leg as low as you can control.", "Use your arms only as much as needed to stand back up."],
    cues: ["Standing heel stays planted", "Sitting to a chair on one leg is the easier version"],
  },
  "Single-Leg Romanian Deadlift": {
    steps: ["Stand on one leg with a soft knee.", "Hinge at the hip, reaching the free leg straight back and your hands toward the floor, back flat.", "Squeeze the standing glute to return upright."],
    cues: ["Hips stay square — back toes point at the floor", "A fingertip on a wall is fine"],
  },
  "Hip Thrust (bench)": {
    steps: ["Sit on the floor with your shoulder blades against a couch or bench edge, feet flat and hip-width.", "Drive through your heels to lift your hips until your torso is level with your thighs.", "Pause a second, then lower."],
    cues: ["Chin tucked, ribs down — don't arch the back to get higher", "Shins vertical at the top"],
  },
  "Glute Bridge March": {
    steps: ["Lift into a glute bridge and hold your hips high.", "Without letting your hips drop or tilt, lift one knee toward your chest, then set the foot down.", "Repeat on the other side."],
    cues: ["Hips stay level like a tabletop", "Slow and deliberate"],
  },
  "Tibialis Raise (wall)": {
    steps: ["Lean your back and hips against a wall with feet about a foot-length in front of you, legs straight.", "Pull your toes and forefeet up toward your shins as high as you can.", "Lower slowly."],
    cues: ["Move feet farther from the wall to make it harder", "Full range — pause at the top"],
  },

  // ── Back ──
  "Side-Lying External Rotation": {
    steps: ["Lie on your side with the top elbow bent 90° and tucked against your ribs, forearm across your belly.", "Keeping the elbow pinned, rotate your forearm up toward the ceiling.", "Lower slowly. A soup can or water bottle is plenty of weight."],
    cues: ["Elbow never leaves your side", "Small, slow movement — this is a small muscle"],
  },
  "Prone Swimmer": {
    steps: ["Lie face down with arms stretched overhead, forehead hovering just off the floor.", "Lift your right arm and left leg a few inches, then switch, in a steady flutter.", "Keep your gaze down and breathing even."],
    cues: ["Reach long rather than lifting high", "Glutes on, neck relaxed"],
  },

  // ── Cardio ──
  "Skater Step": {
    steps: ["Stand with feet together, knees soft.", "Step wide to the right and sweep your left foot behind you, reaching your left hand toward your right foot.", "Step wide to the left and repeat."],
    cues: ["Sit back into the hip on each step", "No hop needed — keep it smooth"],
  },
  "Shadow Boxing": {
    steps: ["Stand with one foot slightly forward, hands up by your cheeks.", "Throw light, quick punches — straight, then across — rotating your hips with each.", "Stay light on your feet and keep moving."],
    cues: ["Don't snap the elbows fully straight", "Hands come back to your face after every punch"],
  },
  "Jog in Place (soft)": {
    steps: ["Stand tall, arms bent at your sides.", "Jog on the spot, lifting each foot only a few inches.", "Land quietly on the mid-foot."],
    cues: ["If you can hear your feet, soften up", "Shoulders relaxed"],
  },
  "Invisible Jump Rope": {
    steps: ["Stand with elbows by your sides, hands turning an imaginary rope.", "Make small, quick bounces on the balls of your feet, barely leaving the floor.", "Keep the rhythm steady."],
    cues: ["Bounces are tiny", "Knees stay soft — or just lift the heels with no bounce at all"],
  },
  "Fast Step-up": {
    steps: ["Stand facing a low, stable step or the bottom stair.", "Step up-up, down-down at a brisk pace.", "Switch the leading foot halfway through."],
    cues: ["Whole foot lands on the step", "Speed comes second to secure footing"],
  },
  "Crab Walk": {
    steps: ["Sit with knees bent, hands on the floor behind you, and lift your hips.", "Walk forward by moving opposite hand and foot together.", "Take the steps, then walk back the same way."],
    cues: ["Hips stay up off the floor", "Fingers point out to the sides if wrists are tight"],
  },
  "Plank Jack (step-out)": {
    steps: ["Start in a high plank, feet together.", "Step one foot out to the side, then the other, so your feet are wide.", "Step them back in one at a time."],
    cues: ["Hips stay level — no bouncing", "Drop to forearms to spare the wrists"],
  },

  // ── Mobility ──
  "Arm Swings": {
    steps: ["Stand tall, arms out to your sides.", "Swing both arms across your chest as if hugging yourself.", "Swing them open wide, squeezing your shoulder blades. Alternate which arm is on top."],
    cues: ["Loose and rhythmic", "Increase the range gradually"],
  },
  "Quadruped Thoracic Rotation": {
    steps: ["On all fours, place one hand behind your head.", "Rotate that elbow down toward the opposite wrist.", "Then rotate it up toward the ceiling, following it with your eyes."],
    cues: ["Hips stay over your knees", "The turn comes from the upper back"],
  },
  "Deep Squat Hold": {
    steps: ["Stand feet a bit wider than shoulders, toes turned out.", "Lower into the deepest squat you can keep your heels down in, holding a doorframe if needed.", "Gently press your knees out with your elbows and breathe."],
    cues: ["Heels stay down", "Support is fine — this is about spending time in the position"],
  },
  "90/90 Hip Switch": {
    steps: ["Sit on the floor, one leg bent 90° in front of you and the other bent 90° out to the side.", "Keeping your heels in place, lift both knees and rotate them over to the other side.", "Sit tall in each position before switching back."],
    cues: ["Use your hands behind you for support", "Move slowly — never force the knees down"],
  },
  "Downward Dog": {
    steps: ["From all fours, tuck your toes and lift your hips up and back into an upside-down V.", "Press the floor away, head between your arms.", "Bend your knees as much as needed to keep your back long, and reach your heels toward the floor."],
    cues: ["Long spine matters more than straight legs", "Spread your fingers and press through the knuckles"],
  },
  "Standing Hamstring Stretch": {
    steps: ["Place one heel on the floor in front of you, toes up, leg straight.", "Hinge forward from the hips with a flat back until you feel the stretch behind the thigh.", "Hold, then switch legs."],
    cues: ["Hinge — don't round your back", "Mild tension only"],
  },
  "Figure-4 Stretch": {
    steps: ["Lie on your back with knees bent. Cross one ankle over the opposite knee.", "Thread your hands behind the uncrossed thigh and draw it toward your chest.", "Hold when you feel the stretch in the outer hip, then switch."],
    cues: ["Keep your head and shoulders on the floor", "Ease off if you feel it in the knee"],
  },
  "Calf Stretch (wall)": {
    steps: ["Stand facing a wall with your hands on it and step one foot back.", "Keep the back leg straight and press its heel into the floor.", "Lean in until the calf stretches. Hold, then switch."],
    cues: ["Back toes point straight ahead", "Bend the back knee slightly to reach the lower calf"],
  },
  "Supine Spinal Twist": {
    steps: ["Lie on your back, arms out in a T, knees bent.", "Let both knees drop to one side while both shoulders stay on the floor.", "Hold and breathe, then switch sides."],
    cues: ["Let gravity do the work", "A pillow under the knees keeps it gentle"],
  },

  // ── Previously missing ──
  "Straddle Halo": {
    steps: ["Stand in a wide stance holding one kettlebell or dumbbell at your chest with both hands.", "Circle the weight closely around your head — past one ear, behind the neck, past the other ear.", "Finish the reps, then circle the other way."],
    cues: ["Ribs down — don't lean back as the weight passes behind", "The head stays still; the weight moves around it"],
  },
  "Tall Kneeling Halo": {
    steps: ["Kneel on both knees, hips over knees, glutes squeezed, weight held at your chest.", "Circle the weight closely around your head.", "Reverse direction after the reps."],
    cues: ["Glutes stay tight so your back doesn't arch", "Pad under the knees"],
  },
  "Kneeling Woodchop": {
    steps: ["Kneel tall holding one weight with both hands by one hip.", "Sweep it diagonally across your body to above the opposite shoulder, letting your ribs turn.", "Return under control. Finish the reps, then switch sides."],
    cues: ["Hips stay facing forward", "Arms guide the weight; the core moves it"],
  },
  "Half Kneeling Windmill": {
    steps: ["Half-kneel with one knee down and press a light weight overhead on the side of the up knee.", "Eyes on the weight, hinge sideways and slide your free hand down toward the floor by the down knee.", "Return to tall kneeling with the arm still vertical."],
    cues: ["The top arm stays straight up the whole time", "Start very light — or with no weight"],
  },
  "Weighted Dead Bug": {
    steps: ["Lie on your back, knees bent 90° over your hips, holding one light weight above your chest with straight arms.", "Press your low back into the floor and slowly straighten one leg toward the floor.", "Bring it back and switch legs."],
    cues: ["Low back never leaves the floor", "Shorten the leg reach if it does"],
  },
  "Half Kneeling Pallof Press": {
    steps: ["Anchor a band at chest height and half-kneel side-on to it, holding the band at your sternum with both hands.", "Press your hands straight out without letting the band turn you.", "Pause, bring them back, finish the reps, then face the other way."],
    cues: ["Nothing rotates — that's the exercise", "Step farther from the anchor to make it harder"],
  },
  "Suitcase Carry": {
    steps: ["Stand beside a heavy dumbbell or kettlebell and pick it up in one hand like a suitcase.", "Walk slowly and tall for the distance without leaning toward or away from the weight.", "Set it down, switch hands, and walk back."],
    cues: ["Shoulders level, ribs stacked over hips", "Short, controlled steps"],
  },

  // ── Weighted alternatives ──
  "DB Floor Press": {
    steps: ["Lie on the floor, knees bent, a dumbbell in each hand above your chest.", "Lower until your upper arms touch the floor, elbows about 45° from your sides.", "Press back up."],
    cues: ["The floor limits depth — friendly to shoulders", "Wrists stacked over elbows"],
  },
  "DB Chest Fly": {
    steps: ["Lie on a bench or the floor with light dumbbells above your chest, palms facing in, elbows slightly bent.", "Open your arms in a wide arc until you feel a chest stretch.", "Hug the weights back together."],
    cues: ["Keep the same elbow bend throughout", "Go lighter than you think"],
  },
  "Incline DB Press": {
    steps: ["Set a bench to a 30–45° incline and hold dumbbells at your shoulders.", "Press up until your arms are straight.", "Lower under control to shoulder level."],
    cues: ["Shoulder blades pinned back against the bench", "Elbows about 45° from your body"],
  },
  "Close-Grip DB Press": {
    steps: ["Lie on your back with dumbbells pressed together above your chest, palms facing in.", "Lower them to your lower chest, elbows brushing your sides.", "Press back up, keeping the dumbbells touching."],
    cues: ["Elbows stay tight to the ribs", "Squeeze the weights together"],
  },
  "DB Wide-Grip Bench Press": {
    steps: ["Lie on a bench or the floor with dumbbells above your chest, palms facing your feet.", "Lower with your elbows wider than usual, to about 60–70° from your sides.", "Press back up."],
    cues: ["Stop when your upper arms are level with your chest", "Skip if the wide angle bothers your shoulders"],
  },
  "DB Shoulder Press": {
    steps: ["Sit or stand with dumbbells at shoulder height, palms forward or facing in.", "Press straight overhead until your arms are straight.", "Lower to shoulder height under control."],
    cues: ["Ribs down — don't lean back", "Palms facing in is easier on the shoulders"],
  },
  "Single-Arm DB Press": {
    steps: ["Lie on your back with one dumbbell above your chest, the other arm out to the side for balance.", "Lower it until the upper arm touches the floor or is level with your chest.", "Press up without letting your body roll. Switch arms."],
    cues: ["Brace so your torso doesn't twist", "Feet planted wide"],
  },
  "DB Floor Press (slow neg)": {
    steps: ["Set up as for the floor press.", "Take a full 5 seconds to lower the dumbbells until your upper arms touch the floor.", "Press up at normal speed."],
    cues: ["Count the lowering out loud", "Use a little less weight than normal"],
  },
  "DB Bent-Over Row": {
    steps: ["Hinge at the hips with a flat back, dumbbells hanging below your shoulders.", "Pull them to your lower ribs, squeezing your shoulder blades.", "Lower fully."],
    cues: ["Back flat, neck long", "Pull the elbows back, not the hands up"],
  },
  "DB Supinated Row": {
    steps: ["Hinge forward with a flat back, palms facing forward.", "Row the dumbbells to your waist, elbows close to your sides.", "Lower fully."],
    cues: ["Underhand grip brings in more biceps", "No jerking from the hips"],
  },
  "Single-Arm DB Row": {
    steps: ["Put one hand and the same-side knee on a bench or chair, back flat.", "Row the dumbbell to your hip, elbow close to your body.", "Lower until the arm is straight. Switch sides."],
    cues: ["Shoulders stay square to the floor", "Let the shoulder blade stretch forward at the bottom"],
  },
  "DB Bent-Over Row (slow neg)": {
    steps: ["Row the dumbbells to your ribs as normal.", "Take a full 5 seconds to lower them to straight arms.", "Reset your back position before each rep."],
    cues: ["The slow lowering is the work", "Stop the set when your back position slips"],
  },
  "DB Tricep Extension": {
    steps: ["Lie on your back holding one dumbbell with both hands above your chest.", "Bend only at the elbows to lower it toward your forehead.", "Straighten your arms."],
    cues: ["Upper arms stay vertical", "Elbows narrow"],
  },
  "DB Overhead Tricep Extension": {
    steps: ["Sit or stand holding one dumbbell overhead with both hands.", "Lower it behind your head by bending your elbows.", "Press back to straight arms."],
    cues: ["Elbows point forward, close to your ears", "Ribs down — no arching"],
  },
  "DB Skull Crusher": {
    steps: ["Lie on your back with a dumbbell in each hand above your chest, palms facing in.", "Bend at the elbows to lower the weights beside your temples.", "Straighten your arms."],
    cues: ["Upper arms don't move", "Light weight, slow lowering"],
  },
  "Straddle Halo (heavier)": {
    steps: ["Same as the straddle halo, with a heavier kettlebell held by the horns.", "Circle it closely around your head in each direction.", "Slow the pace as the weight goes up."],
    cues: ["Ribs down — no leaning back", "Only go heavier if your head stays still"],
  },
  "Tall Kneeling Halo (KB)": {
    steps: ["Kneel tall holding a kettlebell upside down by the horns at your chest.", "Circle it closely around your head.", "Reverse after the reps."],
    cues: ["Glutes squeezed throughout", "Keep the bell close to your head"],
  },
  "Kneeling Woodchop (DB)": {
    steps: ["Kneel tall holding one dumbbell with both hands at one hip.", "Sweep it diagonally up across your body to above the opposite shoulder.", "Return under control, then switch sides."],
    cues: ["Hips stay square", "Smooth, not swung"],
  },
  "Half Kneeling Windmill (KB)": {
    steps: ["Half-kneel with a kettlebell pressed overhead, bell resting on the back of your forearm.", "Watching the bell, hinge sideways and reach your free hand to the floor.", "Return to tall kneeling."],
    cues: ["Arm stays vertical", "Start light"],
  },
  "Half Kneeling Pallof Press (band)": {
    steps: ["Anchor a band at chest height and half-kneel side-on to it.", "Press your hands straight out from your sternum, resisting the pull.", "Pause, return, then switch sides."],
    cues: ["No rotation at all", "Distance from the anchor sets the difficulty"],
  },
  "Suitcase Carry (DB)": {
    steps: ["Pick up a heavy dumbbell in one hand.", "Walk tall for the distance without leaning.", "Switch hands and walk back."],
    cues: ["Shoulders level", "Grip hard"],
  },
  "DB Romanian Deadlift": {
    steps: ["Stand holding dumbbells in front of your thighs, knees soft.", "Push your hips back and slide the weights down your legs to mid-shin, back flat.", "Squeeze your glutes to stand."],
    cues: ["The weights stay close to your legs", "You should feel hamstrings, not lower back"],
  },
  "DB Good Morning": {
    steps: ["Hold one dumbbell against your chest, feet hip-width, knees soft.", "Push your hips back and tip your torso forward with a flat back.", "Squeeze your glutes to stand."],
    cues: ["Hinge at the hips — don't round", "Start light"],
  },
  "Goblet Squat": {
    steps: ["Hold one dumbbell or kettlebell at your chest, elbows pointing down.", "Squat between your knees, chest tall.", "Drive through your whole foot to stand."],
    cues: ["Elbows track inside the knees", "The weight helps you stay upright"],
  },
  "DB Reverse Lunge": {
    steps: ["Stand with dumbbells at your sides.", "Step one foot back and lower until both knees are near 90°.", "Push through the front foot to return. Alternate sides."],
    cues: ["Torso tall", "Front knee over the middle toes"],
  },
  "DB Hip Thrust (floor)": {
    steps: ["Lie on your back, knees bent, a dumbbell resting across your hip crease.", "Drive through your heels to lift your hips.", "Pause at the top, then lower."],
    cues: ["Hold the weight in place with your hands", "Ribs down at the top"],
  },
  "Single-Leg DB Hip Thrust": {
    steps: ["Set up as for a glute bridge with a dumbbell on one hip, the other leg lifted.", "Drive through the working heel to lift your hips.", "Lower under control. Switch sides."],
    cues: ["Hips stay level", "Master the bodyweight version first"],
  },
  "DB Sumo Deadlift": {
    steps: ["Stand wide with toes out, one dumbbell on end between your feet.", "Sit your hips down and back, grip the top of the dumbbell, chest up.", "Stand by driving the floor away."],
    cues: ["Knees track over toes", "Back flat from start to finish"],
  },
  "DB Lateral Lunge": {
    steps: ["Hold a dumbbell at your chest.", "Step wide to one side and sit into that hip, the other leg straight.", "Push back to standing. Alternate sides."],
    cues: ["Hips go back, chest stays up", "Both feet point forward"],
  },
  "DB Step-up": {
    steps: ["Stand facing a low step with dumbbells at your sides.", "Step up, driving through the heel of the top foot.", "Step down under control. Switch the lead leg halfway."],
    cues: ["Don't push off the back foot", "Whole foot on the step"],
  },
  "DB Calf Raise": {
    steps: ["Stand with dumbbells at your sides.", "Rise onto the balls of your feet as high as you can.", "Lower slowly."],
    cues: ["Pause at the top", "Stand on a step edge for more range"],
  },
  "Single-Leg DB Calf Raise": {
    steps: ["Hold a dumbbell in one hand and a wall with the other.", "Standing on the leg on the dumbbell side, rise onto the ball of the foot.", "Lower slowly. Switch sides."],
    cues: ["Full range, slow lowering", "The wall is for balance only"],
  },
  "DB Kickback (ankle)": {
    steps: ["On all fours with an ankle weight on, or a light dumbbell held behind the knee.", "Press one heel up toward the ceiling, knee bent.", "Lower without touching down. Switch sides."],
    cues: ["Back stays flat — no arching", "Squeeze the glute at the top"],
  },
  "Prone DB Rear Delt Fly": {
    steps: ["Lie face down on a bench or the floor with very light dumbbells.", "Raise your arms out to the sides, thumbs up, squeezing your shoulder blades.", "Lower slowly."],
    cues: ["2–5 lb is plenty", "Neck long, eyes down"],
  },
  "DB YTW": {
    steps: ["Lie face down holding very light dumbbells.", "Raise your arms into a Y, lower, then a T, lower, then pull the elbows back into a W.", "That's one rep."],
    cues: ["Thumbs point up", "Tiny weights — this is about control"],
  },
  "DB Split Squat": {
    steps: ["Take a long stance with dumbbells at your sides.", "Lower straight down until both knees are near 90°.", "Press through the front foot to rise. Switch legs after the reps."],
    cues: ["Straight down and up", "Front heel stays down"],
  },
  "DB Bulgarian Split Squat": {
    steps: ["Rest your back foot on a chair, dumbbells at your sides.", "Lower until the front thigh is near parallel.", "Drive through the front heel to stand."],
    cues: ["Torso tall", "Start with one light dumbbell"],
  },
  "Single-Leg DB Romanian Deadlift": {
    steps: ["Stand on one leg holding a dumbbell in the opposite hand.", "Hinge at the hip, lowering the weight toward the floor as the free leg reaches back.", "Squeeze the standing glute to return."],
    cues: ["Hips square", "Touch a wall with the free hand if needed"],
  },
  "DB Hip Thrust (bench)": {
    steps: ["Sit with shoulder blades against a bench, a dumbbell across your hips.", "Drive through your heels until your torso is level.", "Pause, then lower."],
    cues: ["Chin tucked, ribs down", "Hold the weight steady"],
  },
  "DB Bicep Curl": {
    steps: ["Stand with dumbbells at your sides, palms forward.", "Curl them to your shoulders without moving your elbows.", "Lower for a slow count of three."],
    cues: ["Elbows pinned to your ribs", "No swinging"],
  },
  "Weighted Russian Twist": {
    steps: ["Sit with knees bent, heels down, one weight held at your chest.", "Lean back until your abs engage, back long.", "Rotate your ribs side to side."],
    cues: ["Turn the ribcage, not just the arms", "Keep the weight close"],
  },

  // ── Competitor-parity additions ──
  "Decline Close-Grip Push-up": {
    steps: ["Feet on a chair, hands directly under your shoulders.", "Lower with elbows brushing your ribs.", "Press back up, body in one line."],
    cues: ["Elbows stay narrow", "Lower the feet if your hips sag"],
  },
  "Parallette Push-up": {
    steps: ["Grip push-up handles or parallettes set shoulder-width, body in a plank.", "Lower your chest between the handles, only as deep as your shoulders allow.", "Press up to straight arms."],
    cues: ["Wrists stay straight — that's the point of the handles", "Don't chase depth"],
  },
  "Uneven Push-up": {
    steps: ["High plank with one hand on a low, stable object and the other on the floor.", "Lower your chest evenly, elbows about 45°.", "Press up, finish the reps, then switch hands."],
    cues: ["Shoulders stay level", "Use a low, non-slip object"],
  },
  "Suspended Push-up": {
    steps: ["Set rings or straps low and take a plank with a handle in each hand.", "Lower your chest between your hands, keeping the handles from drifting apart.", "Press up and squeeze the handles in."],
    cues: ["Stand more upright to make it easier", "Stop if your shoulders shake uncontrollably"],
  },
  "Bicep Push-up": {
    steps: ["Kneel in a push-up position with hands by your lower ribs, fingers turned out and back.", "Lean forward slightly and lower your chest, elbows tight to your sides.", "Press back up. Stay on your knees until it feels easy."],
    cues: ["Turn the hands only as far as your wrists allow", "Small range is fine"],
  },
  "Floor Tricep Dip": {
    steps: ["Sit with knees bent, hands on the floor behind your hips, fingers forward.", "Lift your hips an inch and bend your elbows straight back to lower.", "Press to straight arms."],
    cues: ["Elbows point back, not out", "Keep the range small and comfortable"],
  },
  "Body-Up": {
    steps: ["Start in a forearm plank with hands flat and a little ahead of your shoulders.", "Press through both palms at once to lift your elbows until arms are straight.", "Lower both forearms back down together."],
    cues: ["Do it from the knees first", "Both elbows leave the floor together"],
  },
  "Wide-Grip Pull-up": {
    steps: ["Hang with hands about 1.5× shoulder-width, palms away.", "Pull your chest toward the bar, elbows driving down and out.", "Lower to straight arms."],
    cues: ["Shoulders down before you pull", "Don't go wider than is comfortable"],
  },
  "Close-Grip Pull-up": {
    steps: ["Hang with hands close together, palms away.", "Pull until your chin clears the bar, elbows in front of you.", "Lower under control."],
    cues: ["No swinging", "Full hang at the bottom"],
  },
  "Jackknife Pull-up": {
    steps: ["Hang from a low bar with your heels on a chair, hips bent about 90°.", "Pull your chest to the bar, pushing through your heels only as needed.", "Lower slowly."],
    cues: ["Use your legs less each week", "Torso stays upright"],
  },
  "Active Hang": {
    steps: ["Hang from a bar with straight arms.", "Pull your shoulders down away from your ears without bending your elbows.", "Hold that position."],
    cues: ["Arms stay straight", "Chest lifts slightly toward the bar"],
  },
  "Plank Up-Down": {
    steps: ["Start in a forearm plank.", "Place one hand, then the other, and press up to a high plank.", "Lower one forearm, then the other. Lead with the other arm on the next set."],
    cues: ["Hips don't rock side to side", "Wider feet help"],
  },
  "Side Plank Leg Lift": {
    steps: ["Set up in a side plank on your forearm.", "Raise the top leg to hip height without letting your hips drop.", "Lower it. Finish the reps, then switch sides."],
    cues: ["Hips stay high", "Bottom knee down to make it easier"],
  },
  "Side Plank Hip Lift": {
    steps: ["Side plank on your forearm.", "Lower your hip toward the floor without touching.", "Lift it back up above the start line."],
    cues: ["Body stays in one plane", "Slow pulses"],
  },
  "Two-Point Plank": {
    steps: ["High plank with feet wide.", "Lift one arm and the opposite leg a few inches and hold for 2 seconds.", "Set them down and switch."],
    cues: ["Hips stay square to the floor", "If you twist, go back to bird dog"],
  },
  "Decline Plank": {
    steps: ["Place your feet on a chair or step, hands or forearms on the floor.", "Make a straight line from head to heels.", "Hold, bracing hard."],
    cues: ["No sagging — end the set when hips drop", "Lower the feet to make it easier"],
  },
  "Unstable Plank": {
    steps: ["Place your forearms on an exercise ball or a firm cushion.", "Walk your feet back to a plank.", "Hold steady against the wobble."],
    cues: ["Start with feet wide", "A folded towel is enough instability to begin"],
  },
  "Bear Plank March": {
    steps: ["All fours with knees one inch off the floor.", "Lift one foot an inch, set it down, then the other.", "Keep your back flat and hips still. Pulse the knees up and down an inch for a variation."],
    cues: ["Knees stay low", "Nothing above the hips moves"],
  },
  "Jackknife (V-Up)": {
    steps: ["Lie flat, arms overhead, legs straight.", "Lift your legs and upper body at the same time, reaching for your shins or toes.", "Lower both under control."],
    cues: ["Bend the knees to tuck-up if your back complains", "No flopping at the bottom"],
  },
  "Double Crunch": {
    steps: ["Lie on your back, knees bent over your hips, hands by your ears.", "Curl your shoulders up and your knees in at the same time.", "Lower both slowly."],
    cues: ["Don't pull on your head", "Exhale as you curl"],
  },
  "Oblique Crunch": {
    steps: ["Lie on your back and let both bent knees fall to one side.", "With hands by your ears, curl your shoulders straight up.", "Lower. Finish the reps, then drop the knees the other way."],
    cues: ["Small lift", "Chin off your chest"],
  },
  "Vertical Leg Crunch": {
    steps: ["Lie on your back with legs vertical.", "Reach both hands toward your toes, lifting your shoulder blades.", "Lower slowly."],
    cues: ["Legs stay still", "Soften the knees if hamstrings are tight"],
  },
  "Butterfly Sit-up": {
    steps: ["Lie on your back with the soles of your feet together and knees dropped wide.", "Reach your arms forward and sit all the way up.", "Roll back down under control."],
    cues: ["No jerking off the floor", "A folded towel under the low back helps"],
  },
  "Hollow Body Rock": {
    steps: ["Get into a hollow body hold, low back pressed down.", "Rock gently forward and back without changing your shape.", "Stop the moment your low back lifts."],
    cues: ["The shape never changes", "Small rocks"],
  },
  "Crunch Punch": {
    steps: ["Lie on your back, knees bent, fists by your chin.", "Crunch up and punch one fist across toward the opposite knee.", "Lower and repeat to the other side."],
    cues: ["Rotate the ribs, not just the arm", "Controlled, not fast"],
  },
  "Standing Side Crunch": {
    steps: ["Stand with hands by your ears.", "Lift one knee out to the side and bring the same-side elbow down to meet it.", "Return and repeat, then switch sides."],
    cues: ["Stand tall between reps", "Bend sideways, not forward"],
  },
  "Double Leg Stretch": {
    steps: ["Lie on your back, knees hugged in, head and shoulders lifted.", "Reach your arms overhead and legs out to about 45° at the same time.", "Circle the arms around and hug the knees back in."],
    cues: ["Low back stays down", "Higher legs = easier"],
  },
  "Scissors": {
    steps: ["Lie on your back, both legs straight up, head and shoulders lifted.", "Lower one leg toward the floor while holding the other calf lightly.", "Switch legs in a controlled scissor."],
    cues: ["Low back pressed down", "Head down if your neck tires"],
  },
  "Side Teaser": {
    steps: ["Lie on one side, propped slightly back onto the hip, legs straight and a little forward.", "Lift both legs and your torso toward each other, reaching your top arm to your feet.", "Lower with control."],
    cues: ["Small range first", "Keep the supporting hand on the floor"],
  },
  "Close-Stance Squat": {
    steps: ["Stand with feet together or an inch apart.", "Sit back and down, knees tracking forward over your toes.", "Stand tall."],
    cues: ["Heels stay down", "Reach arms forward for balance"],
  },
  "Half Squat": {
    steps: ["Stand feet shoulder-width.", "Lower until your knees are bent about 45°.", "Stand and squeeze your glutes."],
    cues: ["Stay in the pain-free range", "Whole foot on the floor"],
  },
  "Prisoner Squat": {
    steps: ["Stand with fingers laced behind your head, elbows wide.", "Squat while keeping your chest tall and elbows back.", "Stand."],
    cues: ["Don't pull on your neck", "Elbows stay wide"],
  },
  "Pause Squat": {
    steps: ["Squat to your comfortable depth.", "Hold completely still for a 2-count.", "Stand without bouncing."],
    cues: ["Stay tight in the hold", "Knees stay over toes"],
  },
  "Clock Lunge": {
    steps: ["Stand in the centre of an imaginary clock.", "With one leg, lunge forward (12), to the side (3), diagonally back (5), and straight back (6), returning to centre each time.", "That's one rep. Switch legs."],
    cues: ["The standing foot never moves", "Shallow lunges are fine"],
  },
  "Squat to Kickback": {
    steps: ["Squat to your comfortable depth.", "As you stand, shift onto one leg and press the other straight back, squeezing the glute.", "Squat again and alternate legs."],
    cues: ["Don't arch your back on the kick", "Hold a chair for balance"],
  },
  "Squat to Side Leg Lift": {
    steps: ["Squat to your comfortable depth.", "As you stand, lift one leg out to the side with toes pointing forward.", "Squat again and alternate."],
    cues: ["Torso stays upright on the lift", "Small lift is enough"],
  },
  "Kickback to Fire Hydrant": {
    steps: ["On all fours, press one heel back and up.", "Bring the knee back under you, then lift it out to the side.", "That's one rep. Finish the side, then switch."],
    cues: ["Back stays flat", "Hips stay level"],
  },
  "Single-Leg Deadlift to Reverse Lunge": {
    steps: ["Stand on one leg and hinge forward into a single-leg deadlift.", "Return upright and, without touching down, step the free leg back into a reverse lunge.", "Stand and repeat on the same side."],
    cues: ["Touch the toe down between moves if balance wobbles", "Slow and controlled"],
  },
  "Superman Pull": {
    steps: ["Lie face down, arms overhead, chest and arms lifted slightly.", "Pull your elbows down to your ribs, squeezing your shoulder blades.", "Reach back overhead."],
    cues: ["Eyes on the floor", "Lift only an inch or two"],
  },
  "Alternating Superman": {
    steps: ["Lie face down with arms overhead.", "Lift your right arm and left leg a few inches and hold 2 seconds.", "Lower and switch sides."],
    cues: ["Reach long rather than high", "Glutes on"],
  },
  "Standing Torso Rotation": {
    steps: ["Stand feet shoulder-width, arms bent in front of your chest.", "Rotate your ribs and shoulders to one side, letting the opposite heel lift.", "Rotate to the other side in a smooth rhythm."],
    cues: ["Easy pace", "Hips follow gently"],
  },
  "Hamstring Scoop": {
    steps: ["Step one heel forward, toes up, and bend the back knee.", "Hinge forward and sweep both hands down past the front foot and up.", "Stand, step forward, and repeat on the other leg."],
    cues: ["Flat back", "Keep it moving — don't hold"],
  },
  "Standing Roll Down": {
    steps: ["Stand tall, knees soft.", "Tuck your chin and roll down slowly, letting your arms hang.", "Roll back up, stacking your spine, head last."],
    cues: ["Bend the knees as much as you like", "Slow enough to feel each segment"],
  },
  "Warrior I": {
    steps: ["Step one foot back about a leg-length, back foot turned out 45°.", "Bend the front knee over the ankle, hips facing forward.", "Reach your arms overhead and hold."],
    cues: ["Front knee over the ankle", "Hands on hips if shoulders are tight"],
  },
  "Warrior II": {
    steps: ["Take a wide stance, front foot pointing forward, back foot turned sideways.", "Bend the front knee over the ankle and open your hips to the side.", "Reach your arms out level and hold."],
    cues: ["Front knee tracks over the middle toes", "Shoulders relaxed"],
  },
  "Triangle Pose": {
    steps: ["From a wide stance with the front foot forward, keep both legs straight.", "Reach forward, then lower your front hand to your shin and lift the other arm up.", "Hold, chest open."],
    cues: ["Hand on the shin, not the knee", "Look down if your neck is tight"],
  },
  "Warrior III": {
    steps: ["Stand on one leg with a soft knee.", "Hinge forward and lift the other leg behind until your body is a T.", "Hold, arms forward, to the sides, or on a wall."],
    cues: ["Hips level", "A hand on a wall is fine"],
  },
  "Camel Pose": {
    steps: ["Kneel tall with hands on your lower back, fingers down.", "Lift your chest and lean back gently, hips pressing forward.", "Hold, then return slowly."],
    cues: ["Hands stay on your back — no need to reach the heels", "Keep your chin slightly tucked"],
  },
  "Upward Dog": {
    steps: ["Lie face down, hands under your shoulders, tops of the feet on the floor.", "Press up until your arms are straight and your thighs lift off the floor.", "Hold, shoulders away from your ears."],
    cues: ["Use cobra if your back pinches", "Squeeze your glutes lightly"],
  },
  "Renegade Row": {
    steps: ["High plank gripping two dumbbells, feet wide.", "Row one dumbbell to your hip without letting your hips turn.", "Lower and row the other side. Add a tricep kickback at the top for the combined version."],
    cues: ["Hex dumbbells so they don't roll", "Hips square to the floor"],
  },
  "DB Pullover": {
    steps: ["Lie on your back holding one dumbbell above your chest with both hands.", "Lower it behind your head with slightly bent elbows until you feel a stretch.", "Pull it back over your chest."],
    cues: ["Ribs stay down", "Stop where your shoulders are comfortable"],
  },
  "DB Front-to-Lateral Raise": {
    steps: ["Stand with light dumbbells at your thighs.", "Raise them forward to shoulder height and lower.", "Raise them out to the sides to shoulder height and lower. That's one rep."],
    cues: ["Light weights", "Stop at shoulder height"],
  },
  "Lunge to Overhead Press": {
    steps: ["Hold dumbbells at your shoulders.", "Step into a forward lunge and press the weights overhead.", "Lower them and push back to standing."],
    cues: ["Ribs down on the press", "Light weights first"],
  },
  "Side Lunge to Row": {
    steps: ["Hold dumbbells at your sides.", "Step into a side lunge, hinging forward with a flat back, and row both weights to your ribs.", "Lower them and push back to standing."],
    cues: ["Flat back", "Hips sit back"],
  },
  "Curl to Press": {
    steps: ["Stand with dumbbells at your sides.", "Curl them to your shoulders, then rotate your palms forward and press overhead.", "Reverse the path down."],
    cues: ["No leaning back", "Elbows stay in on the curl"],
  },
  "Burpee": {
    steps: ["Squat and place your hands on the floor.", "Jump your feet back to a plank and do a push-up.", "Jump your feet to your hands and jump up with arms overhead."],
    cues: ["Land softly", "Use the no-jump version if anything hurts"],
  },
  "Jump Squat": {
    steps: ["Squat to about parallel.", "Drive up into a jump.", "Land toes-then-heels straight into the next squat."],
    cues: ["Knees track over toes on landing", "Quiet landings only"],
  },
  "Box Jump": {
    steps: ["Stand a foot from a stable box or step.", "Swing your arms and jump, landing with your whole feet on the box in a soft squat.", "Stand tall, then step — don't jump — back down."],
    cues: ["Start low", "Always step down"],
  },
  "Jump Lunge": {
    steps: ["Start in a lunge.", "Jump and switch legs in the air.", "Land softly in a lunge on the other side."],
    cues: ["Back knee never hits the floor", "Stop when landings get loud"],
  },
  "Sprinter Lunge": {
    steps: ["Step one leg back into a lunge, fingertips near the floor.", "Drive that knee forward and up explosively, hopping off the standing foot.", "Land softly and return to the lunge."],
    cues: ["Leave out the hop to make it low-impact", "Arms drive like a sprinter"],
  },
  "Clap Push-up": {
    steps: ["Lower into a push-up.", "Press explosively so your hands leave the floor and clap.", "Land with soft elbows straight into the next rep."],
    cues: ["Master 15 clean push-ups first", "Start on an incline"],
  },
  "Star Jump": {
    steps: ["Start in a quarter squat, arms by your sides.", "Jump up, spreading arms and legs wide.", "Bring them back in and land softly."],
    cues: ["Soft knees on landing", "Full reset between reps"],
  },
  "Jumping Jack": {
    steps: ["Stand feet together, arms down.", "Jump your feet wide while raising your arms overhead.", "Jump back to the start."],
    cues: ["Land on the balls of your feet", "Step it out if the knees complain"],
  },
  "Plank Jack": {
    steps: ["High plank, feet together.", "Jump both feet wide.", "Jump them back together."],
    cues: ["Hips stay level", "Step instead of jump if your back sags"],
  },
  "Mountain Climber": {
    steps: ["High plank, hands under shoulders.", "Drive one knee to your chest, then switch quickly.", "Keep a running rhythm."],
    cues: ["Hips stay low", "Slow down before your form breaks"],
  },
  "Kipping Pull-up": {
    steps: ["Hang and swing between a hollow and an arched body position.", "As you swing back to hollow, drive your hips up and pull your chin over the bar.", "Push away and flow into the next swing. Butterfly pull-ups link this into a continuous circle."],
    cues: ["Only once you own 5 strict pull-ups", "Hard on shoulders — skip with any shoulder history"],
  },
  "L-Sit Hold": {
    steps: ["Sit between two chairs or parallettes, hands by your hips.", "Press down, lock your arms, and lift your hips.", "Straighten your legs to hip height and hold."],
    cues: ["Shoulders pressed down", "One leg straight at a time is the bridge from the tuck"],
  },
  "Pistol Squat": {
    steps: ["Stand on one leg, the other held straight in front.", "Sit back and down as low as you can control, arms forward.", "Drive up through the whole foot."],
    cues: ["Heel stays down", "Use a doorframe until it's smooth"],
  },
  "One-Arm Push-up": {
    steps: ["Plank with feet very wide, one hand under your chest, the other behind your back.", "Lower under control, keeping your hips as square as you can.", "Press back up."],
    cues: ["Start on an incline", "Tension through the whole body"],
  },
  "Wall Handstand Hold": {
    steps: ["From a push-up position with feet at a wall, walk your feet up and hands in.", "Stop when your chest is close to the wall and your body is straight.", "Push tall through your shoulders, hold, then walk down."],
    cues: ["Come down before you tire", "Skip with high blood pressure or dizziness"],
  },
  "Back Bridge": {
    steps: ["Lie on your back, feet by your hips, hands by your ears with fingers toward your shoulders.", "Press through hands and feet to lift onto the top of your head, then straighten your arms.", "Hold, then tuck your chin and lower."],
    cues: ["Needs open shoulders — don't force it", "Glute bridge is the same pattern, scaled down"],
  },
  "Chest-to-Bar Pull-up": {
    steps: ["Hang with an overhand grip.", "Pull hard, leaning back slightly, until your chest touches the bar.", "Lower under control."],
    cues: ["Elbows drive down and back", "Strict — no swing"],
  },
  "L Pull-up": {
    steps: ["Hang and lift your legs straight out to hip height.", "Hold the L and pull your chin over the bar.", "Lower while keeping the legs up."],
    cues: ["Tuck the knees to scale it", "No swinging"],
  },
  "Typewriter Pull-up": {
    steps: ["Pull up with a wide grip until your chin clears the bar.", "Shift your body toward one hand as the other arm straightens, then travel across to the other side.", "Return to centre and lower."],
    cues: ["Chin stays above the bar", "Build to it with archer-style rows"],
  },
  "Weighted Pull-up": {
    steps: ["Add load with a dip belt, a backpack, or a dumbbell between your feet.", "Do a strict pull-up from a full hang.", "Lower slowly."],
    cues: ["Only after 10 strict bodyweight reps", "Add weight in small steps"],
  },
  "One-Arm Pull-up": {
    steps: ["Hang from one arm with the shoulder pulled down.", "Pull your chin over the bar without twisting open.", "Lower as slowly as you can."],
    cues: ["Train one-arm negatives and assisted versions first", "Stop at any elbow pain"],
  },
  "Muscle-up": {
    steps: ["Hang with a slightly false grip, thumbs over the bar.", "Pull explosively to your lower chest and roll your chest over the bar.", "Press out to straight arms, then lower with control."],
    cues: ["You need strong chest-to-bar pull-ups and deep dips first", "Don't chicken-wing one elbow over"],
  },
  "Inverted Hang": {
    steps: ["Hang from a bar or rings and tuck your knees to your chest.", "Roll back until your hips are above your hands, then straighten your legs toward the ceiling.", "Hold, then tuck and lower slowly."],
    cues: ["Keep a firm grip and tight core", "Skip with high blood pressure or eye conditions"],
  },
  "Skin the Cat": {
    steps: ["From a hang, tuck and roll back through an inverted hang.", "Keep rotating, lowering your feet behind you as far as your shoulders allow.", "Pull back the way you came."],
    cues: ["Low bar or rings so your feet can touch down", "Never drop into the stretch"],
  },
  "Tuck Back Lever": {
    steps: ["From an inverted hang, tuck your knees.", "Lower your hips behind the bar until your back is parallel to the floor.", "Hold, then pull back to inverted."],
    cues: ["Arms locked", "Open the tuck gradually over weeks"],
  },
  "Single-Leg Back Lever": {
    steps: ["Hold a tuck back lever.", "Extend one leg straight behind you.", "Hold, then switch legs on the next set."],
    cues: ["Hips stay level with shoulders", "Squeeze the straight leg's glute"],
  },
  "Straddle Back Lever": {
    steps: ["From a tuck back lever, extend both legs out wide.", "Hold your body flat and parallel to the floor.", "Tuck and return."],
    cues: ["Wider legs = easier", "Body in one line"],
  },
  "Full Back Lever": {
    steps: ["From an inverted hang, lower with a straight body.", "Stop when you are parallel to the floor, legs together.", "Hold, then pull back up or tuck out."],
    cues: ["Elbows locked", "Glutes and core fully tight"],
  },
  "Tuck Front Lever": {
    steps: ["Hang from the bar and tuck your knees to your chest.", "Lean back with straight arms until your back is parallel to the floor.", "Hold, then lower."],
    cues: ["Arms straight — pull the bar toward your hips", "Shoulders stay down"],
  },
  "Single-Leg Front Lever": {
    steps: ["Hold a tuck front lever.", "Extend one leg straight out.", "Hold, then alternate legs on the next set."],
    cues: ["Hips stay at shoulder height", "No bending the arms"],
  },
  "Straddle Front Lever": {
    steps: ["From a tuck front lever, extend both legs wide.", "Hold your body flat.", "Tuck and lower."],
    cues: ["Wider is easier", "Squeeze everything"],
  },
  "Full Front Lever": {
    steps: ["Hang, then raise your straight body until it is parallel to the floor.", "Hold with legs together and arms locked.", "Lower under control."],
    cues: ["Pull down hard through straight arms", "No sag at the hips"],
  },
  "Frog Stand": {
    steps: ["Squat and place your hands on the floor, knees resting on the backs of your upper arms.", "Lean forward until your feet float off the floor.", "Hold, looking a little ahead of your hands."],
    cues: ["Put a cushion in front of you at first", "Fingers spread and gripping"],
  },
  "Tuck Swing": {
    steps: ["Support yourself on parallel bars or parallettes with locked arms.", "Tuck your knees and swing them gently forward and back from the shoulders.", "Lean further forward on each back-swing as you get stronger."],
    cues: ["Arms stay straight", "Small swings"],
  },
  "Tuck Planche": {
    steps: ["Hands on the floor or parallettes, arms locked.", "Lean forward and lift your tucked knees to your chest, feet off the floor.", "Hold with hips at shoulder height."],
    cues: ["Elbows stay locked", "Round your upper back and push the floor away"],
  },
  "Advanced Tuck Planche": {
    steps: ["Hold a tuck planche.", "Push your hips back and up until your back is flat and knees are below your hips.", "Hold."],
    cues: ["Lean further forward as the hips go back", "Arms straight"],
  },
  "Single-Leg Planche": {
    steps: ["Hold an advanced tuck planche.", "Extend one leg straight behind you.", "Hold, then switch legs on the next set."],
    cues: ["More forward lean than you expect", "Hips don't drop"],
  },
  "Straddle Planche": {
    steps: ["From an advanced tuck, extend both legs out wide behind you.", "Hold your body parallel to the floor.", "Tuck and lower."],
    cues: ["Years, not weeks", "Stop at any wrist or elbow pain"],
  },
  "Full Planche": {
    steps: ["Lean forward on locked arms.", "Lift your straight body, legs together, until it is parallel to the floor.", "Hold."],
    cues: ["An elite skill", "Build it through every earlier step"],
  },
  "Support Press": {
    steps: ["Stand side-on to a vertical pole. Grip low with one hand, fingers down, and high with the other.", "Lock the bottom arm and push; pull with the top arm.", "Lean your weight onto your arms with feet still lightly on the ground."],
    cues: ["Bottom arm stays locked", "This is the grip and push-pull the flag is built on"],
  },
  "Chamber Hold": {
    steps: ["Take the flag grip on a pole.", "Push and pull to lift your hips and tuck your knees toward your chest.", "Hold with your feet off the ground."],
    cues: ["Push hard through the bottom arm", "Hips high"],
  },
  "Vertical Flag": {
    steps: ["From the chamber, extend your legs straight up alongside the pole.", "Hold your body vertical.", "Tuck and lower."],
    cues: ["Bottom arm locked", "Controlled descent"],
  },
  "Bent-Knee Flag": {
    steps: ["From the vertical flag, lower your body sideways toward horizontal with knees bent.", "Hold as low as you can control.", "Return to vertical or tuck out."],
    cues: ["Shorter body = easier lever", "Hips stay stacked"],
  },
  "Full Human Flag": {
    steps: ["From the vertical flag, lower your straight body sideways.", "Stop parallel to the ground, legs together.", "Hold, then lower with control."],
    cues: ["An elite skill", "Train both sides"],
  },
  "Assisted Nordic Curl": {
    steps: ["Kneel on a pad with your ankles anchored under a couch or held by a partner.", "Keeping hips straight, lower your body forward as slowly as you can.", "Catch yourself with your hands, then push off the floor to help yourself back up."],
    cues: ["Hips stay extended — don't fold at the waist", "The slow lowering is the exercise"],
  },
  "Band Hip Adduction": {
    steps: ["Anchor a band low and loop it around the ankle nearest the anchor.", "Standing tall and holding a support, pull that leg in across the front of the standing leg.", "Return slowly."],
    cues: ["Torso stays upright", "Light band"],
  },
  "Band Leg Extension": {
    steps: ["Sit on a chair with a band anchored behind you and looped around one ankle.", "Straighten that knee until the leg is level.", "Lower slowly."],
    cues: ["Pause at the top", "Pain-free range only"],
  },
  "Band Glute Kickback": {
    steps: ["Loop a mini band around both ankles and hold a wall.", "Press one leg back and slightly out to the side.", "Return under control."],
    cues: ["Don't arch your back", "Small range"],
  },
  "Band Pull-Apart": {
    steps: ["Hold a light band with both hands at shoulder height, arms straight.", "Pull your hands apart until the band touches your chest.", "Return slowly."],
    cues: ["Shoulders stay down", "Squeeze the shoulder blades together"],
  },
  "Farmer's Carry": {
    steps: ["Pick up a heavy dumbbell or kettlebell in each hand.", "Walk slowly and tall for the distance.", "Set them down with a flat back."],
    cues: ["Shoulders back and down", "Short, steady steps"],
  },
  "Barbell Back Squat": {
    steps: ["Set the bar across your upper back and step out of the rack, feet shoulder-width.", "Sit back and down to your depth with a flat back.", "Drive up through your whole foot."],
    cues: ["Brace before every rep", "Use safeties or a spotter"],
  },
  "Wall Handstand Push-up": {
    steps: ["Kick up or walk up into a handstand against a wall.", "Bend your elbows to lower the top of your head gently to a pad.", "Press back to locked arms."],
    cues: ["Own a 30-second wall handstand first", "Use a cushion under your head"],
  },

  // ── Calisteniapp-dictionary additions ──
  "Archer Pull-up": {
    steps: ["Hang with a very wide grip.", "Pull your chin toward one hand while the other arm straightens along the bar.", "Lower and repeat to the other side."],
    cues: ["The straight arm only assists", "Strict, no swing"],
  },
  "Commando Pull-up": {
    steps: ["Stand side-on under the bar and grip it with one hand in front of the other, palms facing each other.", "Pull up, bringing your head to one side of the bar.", "Lower and alternate sides."],
    cues: ["Shoulders stay level", "Swap the front hand each set"],
  },
  "Neutral-Grip Pull-up": {
    steps: ["Hang from parallel handles, palms facing in.", "Pull until your chin clears your hands, elbows close to your ribs.", "Lower to straight arms."],
    cues: ["Full hang each rep", "No swinging"],
  },
  "Mixed-Grip Pull-up": {
    steps: ["Hang with one hand overhand and one underhand, shoulder-width.", "Pull your chin over the bar without twisting.", "Lower. Swap the grip each set."],
    cues: ["Fight the rotation", "Even sets on both grips"],
  },
  "Explosive Pull-up": {
    steps: ["Hang with an overhand grip.", "Pull as fast as you can, aiming to get the bar to your lower chest.", "Lower under control and reset."],
    cues: ["Quality over quantity", "Stop when speed drops"],
  },
  "Clap Pull-up": {
    steps: ["Do an explosive pull-up high enough that you float for a moment.", "Release, clap quickly, and re-grip the bar.", "Absorb the catch with bent arms, then lower."],
    cues: ["Own high explosive pull-ups first", "Only over a safe landing"],
  },
  "False-Grip Hang": {
    steps: ["Place the heel of each palm on top of the bar or ring so your wrist is bent over it.", "Hang with straight or slightly bent arms.", "Hold."],
    cues: ["Uncomfortable at first — build up gradually", "Keep the wrist over the top"],
  },
  "One-Arm Dead Hang": {
    steps: ["Hang from the bar with both hands.", "Pull your shoulder down on one side and release the other hand.", "Hold, then switch."],
    cues: ["Keep the shoulder active, never fully slack", "Use a fingertip of the other hand to assist"],
  },
  "Hanging Leg Raise": {
    steps: ["Hang with shoulders pulled down.", "Raise straight legs to hip height without swinging.", "Lower slowly."],
    cues: ["No swing", "Bend the knees slightly if hamstrings limit you"],
  },
  "Toes-to-Bar": {
    steps: ["Hang from the bar.", "Lift your legs and curl your pelvis up until your toes touch the bar.", "Lower under control."],
    cues: ["Strict — pause at the bottom", "Press down on the bar with straight arms"],
  },
  "Hanging Windshield Wiper": {
    steps: ["Raise your legs until your shins are near the bar.", "Rotate your legs to one side, then the other, like a wiper.", "Lower when your form goes."],
    cues: ["Bend the knees to scale", "Shoulders stay square"],
  },
  "Dragon Flag": {
    steps: ["Lie on a bench and grip it firmly behind your head.", "Roll up onto your shoulders with your body straight and vertical.", "Lower your rigid body as slowly as you can, stopping before your back arches; tuck to return."],
    cues: ["Weight on the shoulders, never the neck", "Start with lowering only, knees tucked"],
  },
  "Tuck Front Lever Raise": {
    steps: ["Hang with knees tucked.", "With straight arms, pull your hips up until your back is horizontal.", "Lower slowly."],
    cues: ["Arms stay straight", "No swinging"],
  },
  "Tuck Front Lever Pull-up": {
    steps: ["Hold a tuck front lever.", "Pull the bar toward your hips, keeping your back horizontal.", "Straighten your arms again."],
    cues: ["Hips stay at bar height", "Small range at first"],
  },
  "Straight Bar Dip": {
    steps: ["Support yourself on top of a bar with locked arms.", "Lean your chest over the bar and bend your elbows to lower it toward the bar.", "Press back to straight arms."],
    cues: ["Elbows point back", "This is the top half of a muscle-up"],
  },
  "Korean Dip": {
    steps: ["Sit on a bar or support yourself with it behind your hips, hands beside you.", "Lower by bending your elbows, hips dropping behind the bar.", "Press back up."],
    cues: ["Needs very good shoulder extension — small range first", "Stop at any front-shoulder pain"],
  },
  "Negative Dip": {
    steps: ["Jump or step into a locked-arm support on parallel bars.", "Lower as slowly as you can until your upper arms are about parallel.", "Step down and repeat."],
    cues: ["Stop at a comfortable depth", "Shoulders stay down"],
  },
  "Weighted Dip": {
    steps: ["Add load with a dip belt or a dumbbell between your feet.", "Dip to a comfortable depth.", "Press to locked arms."],
    cues: ["Only after 10 clean bodyweight dips", "Small jumps in weight"],
  },
  "Elevated Pike Push-up": {
    steps: ["Put your feet on a chair and walk your hands back until your hips are over your shoulders.", "Lower the top of your head toward the floor in front of your hands.", "Press back up."],
    cues: ["Elbows about 45°, not flared", "Head travels forward, making a triangle with your hands"],
  },
  "Wall Walk": {
    steps: ["Start in a push-up position with feet against a wall.", "Walk your feet up the wall while walking your hands back toward it.", "Go as far as you can control, then walk back down."],
    cues: ["Never collapse — walk out", "Stop short of vertical until it's easy"],
  },
  "Freestanding Handstand": {
    steps: ["Kick up gently from a lunge, hands shoulder-width.", "Stack hips over shoulders over hands and squeeze everything tight.", "Balance with your fingers; step or cartwheel out."],
    cues: ["Learn to bail safely first", "Short attempts, lots of them"],
  },
  "Press to Handstand": {
    steps: ["Stand in a wide straddle with hands on the floor.", "Lean your shoulders over your hands until your feet float, then lift your hips over your shoulders.", "Bring your legs together overhead."],
    cues: ["Needs strong compression and open hamstrings", "Practise against a wall"],
  },
  "Tiger Bend": {
    steps: ["From a handstand against a wall, lower your forearms to the floor one at a time or together.", "Shift forward and press back up to straight arms.", "Come down under control."],
    cues: ["Extremely demanding on elbows and triceps", "Wall support only until it's solid"],
  },
  "Planche Lean": {
    steps: ["Start in a push-up position, fingers turned slightly out.", "Lean your shoulders forward past your hands with locked elbows.", "Hold, rounding your upper back."],
    cues: ["Elbows locked", "Lean a little further each week"],
  },
  "Tuck Planche Push-up": {
    steps: ["Hold a tuck planche on parallettes.", "Bend your elbows to lower your shoulders, keeping your feet off the floor.", "Press back to straight arms."],
    cues: ["Hips stay at shoulder height", "Tiny range at first"],
  },
  "Sphinx Push-up": {
    steps: ["Start in a forearm plank with hands flat and ahead of your shoulders.", "Press through your palms to straighten your arms.", "Lower your forearms back down together."],
    cues: ["From the knees first", "Elbows stay narrow"],
  },
  "Superman Push-up": {
    steps: ["Lower into a push-up.", "Explode up so hands and feet leave the floor, reaching your arms forward.", "Land with soft elbows."],
    cues: ["Only on a forgiving surface", "Master clap push-ups first"],
  },
  "T Push-up": {
    steps: ["Do one push-up.", "At the top, rotate onto one hand and reach the other arm to the ceiling.", "Return and repeat to the other side."],
    cues: ["Hips stay high in the T", "Feet can pivot or stack"],
  },
  "Knuckle Push-up": {
    steps: ["Make fists and set them on a padded surface, shoulder-width.", "Do a push-up with wrists perfectly straight.", "Press back up."],
    cues: ["Padded surface", "Weight on the first two knuckles"],
  },
  "Sliding Push-up": {
    steps: ["Put one hand on a towel or slider on a smooth floor.", "As you lower, slide that hand out to the side.", "Pull it back in as you press up."],
    cues: ["Slide only as far as you can pull back", "Slow"],
  },
  "Aztec Push-up": {
    steps: ["Lower into a push-up.", "Explode up, piking your hips so your hands touch your toes in the air.", "Open out and land softly."],
    cues: ["Elite plyometric", "Padded surface"],
  },
  "Typewriter Push-up": {
    steps: ["Set your hands very wide and lower toward one hand.", "Staying low, shift across to the other hand.", "Press up from there."],
    cues: ["Chest stays low during the travel", "Wide, turned-out hands"],
  },
  "Weighted Push-up": {
    steps: ["Wear a loaded backpack high on your back, or have a partner place a plate there.", "Do a strict push-up.", "Keep your hips from sagging."],
    cues: ["Only after 20 clean push-ups", "Load sits on the upper back"],
  },
  "Airborne Squat": {
    steps: ["Stand on one leg with the other knee bent behind you.", "Lower until the back knee lightly touches the floor behind your standing heel.", "Drive back up."],
    cues: ["Reach your arms forward", "Use a pad under the knee"],
  },
  "Single-Leg Wall Sit": {
    steps: ["Set up in a wall sit, thighs parallel.", "Lift one foot and straighten that knee.", "Hold, then switch."],
    cues: ["Sit higher to make it easier", "Back flat on the wall"],
  },
  "Hamstring Bridge": {
    steps: ["Lie on your back with heels on the floor and knees only slightly bent.", "Dig your heels in and lift your hips.", "Lower slowly. Elevate your heels on a step to make it harder."],
    cues: ["Feel hamstrings, not lower back", "Toes up"],
  },
  "Sliding Leg Curl": {
    steps: ["Lie on your back with heels on towels or sliders, hips lifted.", "Slide your heels away until your legs are nearly straight.", "Curl them back in without dropping your hips."],
    cues: ["Hips stay high", "Lowering only at first"],
  },
  "Spiderman Plank": {
    steps: ["Hold a high or forearm plank.", "Bring one knee out and up toward the same-side elbow.", "Return and switch."],
    cues: ["Hips stay level", "Slow"],
  },
  "Straight-Arm Side Plank": {
    steps: ["From a high plank, rotate onto one hand, feet stacked or staggered.", "Lift your hips into a straight line.", "Hold, top arm up."],
    cues: ["Hand under shoulder", "Use the forearm version if the wrist hurts"],
  },
  "Tuck Hollow Hold": {
    steps: ["Lie on your back and press your low back into the floor.", "Lift your shoulders and tuck your knees over your hips, arms by your sides.", "Hold."],
    cues: ["Low back stays down", "Extend one leg to progress"],
  },
  "Pike Compression": {
    steps: ["Sit tall with legs straight, hands on the floor beside your knees.", "Lift both heels off the floor without leaning back.", "Lower."],
    cues: ["Hands further forward = harder", "Expect cramps in the hip flexors at first"],
  },
  "Front Split": {
    steps: ["From a low lunge, slide the front heel forward and the back knee back.", "Support your weight on your hands or blocks.", "Hold where the stretch is strong but calm."],
    cues: ["Hips square to the front", "Never bounce"],
  },
  "Side Split": {
    steps: ["Stand with feet wide and hands on the floor.", "Slide your feet apart, toes forward or up.", "Hold on your hands at your limit."],
    cues: ["Keep weight on your hands", "Come out slowly"],
  },
  "Pancake Stretch": {
    steps: ["Sit with legs wide and knees pointing up.", "Hinge forward from the hips with a long back.", "Hold."],
    cues: ["Sit on a cushion if your back rounds", "Lead with your chest"],
  },
  "Half Burpee": {
    steps: ["Squat and put your hands on the floor.", "Jump your feet back to a plank.", "Jump them back in and stand."],
    cues: ["Hips don't sag in the plank", "Step instead of jump to make it low-impact"],
  },
  "Double Under": {
    steps: ["Skip with single jumps to find a rhythm.", "Jump a little higher and spin the rope twice with your wrists before landing.", "Land softly and continue."],
    cues: ["Wrists, not arms", "Stay tall — don't pike or tuck"],
  },
  "Butterfly Stretch": {
    steps: ["Sit tall with the soles of your feet together.", "Let your knees drop toward the floor.", "Hold, or pulse gently for the dynamic version."],
    cues: ["Sit on a cushion to keep your back long", "Don't push the knees down"],
  },
  "Wrist Extension Stretch": {
    steps: ["On all fours, turn your hands so your fingers point toward your knees, palms down.", "Gently sit your hips back.", "Hold at a mild stretch."],
    cues: ["Mild only", "Palms stay flat"],
  },
  "Wrist Flexion Stretch": {
    steps: ["On all fours, place the backs of your hands on the floor, fingers toward your knees.", "Keep most of your weight on your knees.", "Hold at a gentle stretch."],
    cues: ["Very little weight on the hands", "Skip if it pinches"],
  },
  "Standing Quad Stretch": {
    steps: ["Stand holding a wall and bend one knee, catching the ankle behind you.", "Bring the heel toward your glute, knees together.", "Tuck your tailbone and hold."],
    cues: ["Knee points at the floor", "Don't arch your back"],
  },
  "Lat Stretch": {
    steps: ["Hold a doorframe or post at waist height with one hand.", "Sit your hips back and away, letting that arm lengthen.", "Hold, then switch."],
    cues: ["Feel it down your side", "Relax the neck"],
  },
  "Upper Trap Stretch": {
    steps: ["Sit or stand tall.", "Tilt one ear toward the shoulder while reaching the other hand toward the floor.", "Hold gently, then switch."],
    cues: ["No pulling on your head", "Gentle"],
  },
  "Shoulder Pass-Through": {
    steps: ["Hold a broomstick or towel with a very wide grip in front of your hips.", "With straight arms, lift it overhead and down behind you as far as is comfortable.", "Bring it back the same way."],
    cues: ["Wide grip — narrow slowly over weeks", "Never force it past a pinch"],
  },
  "Ring Support Hold": {
    steps: ["Jump to a support on the rings with straight arms.", "Keep the rings close to your hips and turn your palms slightly forward.", "Hold still."],
    cues: ["Shaking is normal", "Shoulders pressed down"],
  },
  "Ring Dip": {
    steps: ["Start in a ring support hold.", "Lower until your shoulders are just below your elbows, rings close to your body.", "Press up and turn the rings out at the top."],
    cues: ["Own a 30-second support first", "Rings stay close"],
  },
  "Ring Row": {
    steps: ["Hold the rings and lean back with a straight body.", "Pull your chest to your hands, turning your palms in.", "Lower with control."],
    cues: ["Walk your feet forward to make it harder", "Body stays a plank"],
  },
  "Ring Pull-up": {
    steps: ["Hang from the rings, palms forward.", "Pull up, letting the rings rotate so your palms face you at the top.", "Lower to a full hang."],
    cues: ["Let the rings turn", "No swing"],
  },
  "Ring Fly": {
    steps: ["Set the rings low and take a plank holding them, arms straight.", "Open your arms wide with a slight elbow bend, lowering your chest.", "Squeeze the rings back together."],
    cues: ["Very demanding on shoulders — stand more upright first", "Small range"],
  },
  "Reverse Ring Fly": {
    steps: ["Hold the rings and lean back slightly, arms straight in front.", "Open your arms out to a T, pulling your chest forward.", "Return slowly."],
    cues: ["Stay fairly upright", "Squeeze the shoulder blades"],
  },
  "Ring Face Pull": {
    steps: ["Lean back holding the rings, arms straight.", "Pull your hands to either side of your face with elbows high and wide.", "Return with control."],
    cues: ["Elbows above wrists", "Great for shoulder health"],
  },
  "Ring Bicep Curl": {
    steps: ["Lean back holding the rings, palms up, body straight.", "Bend only your elbows to bring your hands to your forehead.", "Straighten slowly."],
    cues: ["Elbows stay high and still", "More upright = easier"],
  },
  "Ring Tricep Extension": {
    steps: ["Face away from the anchor holding the rings, arms straight in front, leaning forward.", "Bend your elbows so your hands move toward your forehead.", "Press back to straight arms."],
    cues: ["Elbows stay narrow", "More upright = easier"],
  },
  "Ring Rollout": {
    steps: ["Kneel with hands in low rings in front of you.", "Reach your arms forward, letting your body lower as one piece.", "Pull back with your abs and lats."],
    cues: ["Stop before your back arches", "Short range first"],
  },
  "Ring L-Sit": {
    steps: ["Hold a ring support.", "Lift your legs straight out to hip height.", "Hold with the rings steady."],
    cues: ["Tuck first", "Rings close to the hips"],
  },
  "Ring Muscle-up": {
    steps: ["Hang from the rings in a false grip.", "Pull the rings to your chest, then roll your shoulders forward over your hands.", "Press out of the dip."],
    cues: ["Keep the false grip throughout", "Rings stay close to the body in the transition"],
  },
  "Bulgarian Ring Dip": {
    steps: ["Start in a ring support.", "Lower while letting the rings travel out wide and your elbows flare.", "Press back in and up."],
    cues: ["Advanced shoulder loading — ring dips must be easy first", "Shallow depth"],
  },
  "Pelican Curl": {
    steps: ["Hold low rings and lean forward with your arms bent, palms forward.", "Let your body fall forward slowly as your arms open behind you.", "Curl back to the start."],
    cues: ["Very advanced for biceps and shoulders", "Feet stay on the floor"],
  },
  "Standing Ab Wheel Rollout": {
    steps: ["Stand, fold forward, and set the wheel on the floor.", "Roll out until your body is nearly flat, hips not sagging.", "Pull back to standing."],
    cues: ["Roll toward a wall to limit range", "Kneeling version must be easy"],
  },
  "Kettlebell Swing": {
    steps: ["Stand over the bell, hinge, and hike it back between your legs.", "Snap your hips forward so the bell floats to chest height.", "Let it fall and guide it back between your legs."],
    cues: ["It's a hinge, not a squat", "Arms are ropes — the hips do the work"],
  },
  "Kettlebell Deadlift": {
    steps: ["Stand with the bell between your ankles.", "Hinge with a flat back and grip the handle.", "Stand tall, then set it down the same way."],
    cues: ["Back flat", "Push the floor away"],
  },
  "Kettlebell High Pull": {
    steps: ["Swing the bell with one hand.", "As it rises, pull your elbow back and high so the bell comes toward your shoulder.", "Punch it back out and let it swing down."],
    cues: ["Elbow higher than wrist", "Light bell"],
  },
  "Kettlebell Snatch": {
    steps: ["Swing the bell with one hand.", "Pull it up close to your body and punch your hand through so it lands softly overhead.", "Drop it back into the swing."],
    cues: ["No banging the forearm — punch through earlier", "Learn the swing and high pull first"],
  },
  "Kettlebell Thruster": {
    steps: ["Hold one or two bells at your shoulders.", "Squat, then drive up and use the momentum to press overhead.", "Lower the bells as you squat again."],
    cues: ["Ribs down at the top", "One smooth motion"],
  },
  "Kettlebell Half Get-Up": {
    steps: ["Lie on your back with the bell pressed up in one hand, same-side knee bent.", "Roll up onto the opposite elbow, then onto the hand.", "Reverse slowly."],
    cues: ["Eyes on the bell", "Arm stays vertical"],
  },
  "Barbell Deadlift": {
    steps: ["Stand with the bar over mid-foot, hinge, and grip it just outside your legs.", "Flatten your back, brace, and push the floor away until you stand tall.", "Lower the bar along your legs."],
    cues: ["Back flat throughout", "The bar stays against your legs"],
  },
  "Barbell Row": {
    steps: ["Hinge with a flat back, bar hanging at arm's length.", "Pull it to your lower ribs.", "Lower under control."],
    cues: ["No jerking with the hips", "Neck long"],
  },
  "Barbell Bicep Curl": {
    steps: ["Stand holding the bar with palms up, shoulder-width.", "Curl it to your shoulders without moving your elbows.", "Lower slowly."],
    cues: ["No swinging", "Elbows at your sides"],
  },
  "Military Press": {
    steps: ["Hold the bar at your collarbones, elbows slightly forward.", "Press it straight up, moving your head back then through.", "Lower to your collarbones."],
    cues: ["Glutes and abs tight — no leaning back", "Dumbbells work the same way"],
  },
  "Front Squat": {
    steps: ["Rest the bar on the front of your shoulders, elbows high.", "Squat with an upright torso.", "Drive up, keeping the elbows up."],
    cues: ["Elbows up or the bar rolls", "Cross-arm grip if wrists are tight"],
  },
  "Barbell Bench Press": {
    steps: ["Lie on a bench, eyes under the bar, hands a little wider than shoulders.", "Lower the bar to your mid-chest, elbows about 45°.", "Press back up."],
    cues: ["Use a spotter or safeties", "Shoulder blades pinned back"],
  },
  "DB Lateral Raise": {
    steps: ["Stand with light dumbbells at your sides.", "Raise them out to shoulder height, elbows soft.", "Lower slowly."],
    cues: ["Stop at shoulder height", "Light weights"],
  },
  "DB Tricep Kickback": {
    steps: ["Hinge forward with one hand on a bench, upper arm along your ribs.", "Straighten the elbow, pressing the dumbbell back.", "Bend it again without dropping the upper arm."],
    cues: ["Upper arm stays still", "Light weight"],
  },
  "Trap Shrug": {
    steps: ["Stand holding dumbbells or a bar.", "Lift your shoulders straight up toward your ears.", "Pause, then lower."],
    cues: ["No rolling", "Arms stay straight"],
  },
  "Band-Assisted Dip": {
    steps: ["Loop a band across the dip bars and kneel on it.", "Dip to a comfortable depth.", "Press back up."],
    cues: ["Thinner band as you improve", "Controlled lowering"],
  },
  "Band-Assisted Push-up": {
    steps: ["Loop a band around both arms just above the elbows, or anchor one overhead around your chest.", "Do a push-up — the band helps most at the bottom.", "Press up."],
    cues: ["Full body line", "A higher incline does the same job"],
  },
  "Band Hamstring Curl": {
    steps: ["Anchor a band low and loop it around one ankle; lie face down.", "Curl your heel toward your glute.", "Lower slowly."],
    cues: ["Hips stay down", "Slow return"],
  },

  // ── Wall Pilates, chair yoga, somatic, tai chi ──
  "Cross-Body Mountain Climber": {
    steps: ["High plank, hands under shoulders.", "Draw one knee across your body toward the opposite elbow.", "Step it back and switch sides at a steady pace."],
    cues: ["Hips stay low", "Slow enough to feel the obliques"],
  },
  "Reverse Hyperextension": {
    steps: ["Lie face down with your hips at the edge of a sturdy bench or bed, legs hanging, holding on in front.", "Squeeze your glutes to raise straight legs to body height.", "Lower slowly."],
    cues: ["Lift to level, not higher", "Glutes do the work, not the lower back"],
  },
  "Wall Roll Down": {
    steps: ["Stand with your back against a wall, feet a step forward, knees soft.", "Tuck your chin and peel your spine off the wall one segment at a time, arms hanging.", "Roll back up, pressing each segment into the wall."],
    cues: ["Hips stay on the wall", "As slow as you can"],
  },
  "Wall Squat": {
    steps: ["Stand with your back on the wall, feet hip-width and a step forward.", "Slide down until your knees are comfortably bent.", "Pause, then press through your feet to slide back up."],
    cues: ["Knees over ankles", "Depth is your choice"],
  },
  "Plié Wall Sit": {
    steps: ["Stand against a wall with feet wide and turned out.", "Slide down until your thighs are as low as is comfortable.", "Hold, knees tracking over your toes."],
    cues: ["Knees press out, not in", "Sit higher to ease the knees"],
  },
  "Wall Cat-Cow": {
    steps: ["Stand facing a wall, hands on it at shoulder height, hips back.", "Let your chest sink and tailbone lift.", "Then round your back and tuck your chin."],
    cues: ["Move with your breath", "Easy on the wrists"],
  },
  "Wall Plank": {
    steps: ["Place your hands on a wall at shoulder height and step your feet back.", "Make a straight line from head to heels.", "Hold, breathing steadily."],
    cues: ["Step further back to make it harder", "Ribs down"],
  },
  "Wall Bridge": {
    steps: ["Lie on your back with your feet flat on a wall, knees bent about 90°.", "Press into the wall and peel your hips off the floor.", "Lower one vertebra at a time."],
    cues: ["Small range is fine", "Don't push so hard you slide"],
  },
  "Wall Side Lean": {
    steps: ["Stand side-on to a wall with your forearm on it at shoulder height.", "Keeping your body in one straight line, lean in toward the wall.", "Press back to upright."],
    cues: ["Body moves as one piece", "Feet further away = harder"],
  },
  "Wall Pelvic Tilt": {
    steps: ["Stand with your back near a wall, knees soft.", "Gently tuck your pelvis so your low back moves toward the wall.", "Release to neutral."],
    cues: ["Small, easy movement", "Never force the back flat"],
  },
  "Lunge Pulse": {
    steps: ["Take a split stance and lower into a lunge, a hand on the wall for balance.", "Pulse up and down a couple of inches.", "Finish the reps, then switch legs."],
    cues: ["Front heel down", "Shallow is fine"],
  },
  "Clamshell": {
    steps: ["Lie on your side with hips and knees bent, feet together, back against a wall if you like.", "Keeping your feet touching, lift the top knee.", "Lower slowly."],
    cues: ["Hips stay stacked — don't roll back", "Small range, glute working"],
  },
  "Prone Scorpion": {
    steps: ["Lie face down with arms out in a T.", "Bend one knee and reach that foot across your body toward the opposite hand.", "Return and switch sides."],
    cues: ["Move slowly", "Stop where the lower back stays comfortable"],
  },
  "Standing Heel Tap": {
    steps: ["Stand tall with a hand on the wall.", "Extend one leg and tap the heel on the floor in front of you.", "Bring it back and switch."],
    cues: ["Standing knee stays soft", "Tall posture"],
  },
  "Seated Mountain": {
    steps: ["Sit toward the front of a chair, feet flat and knees over ankles.", "Lengthen your spine and relax your shoulders.", "Reach your arms overhead as you breathe in; lower as you breathe out."],
    cues: ["Sit bones heavy, crown tall", "Shoulders away from the ears"],
  },
  "Chair Cat-Cow": {
    steps: ["Sit tall with hands on your knees.", "Breathe in, lift your chest and arch gently.", "Breathe out, round your back and tuck your chin."],
    cues: ["Move with the breath", "Small and smooth"],
  },
  "Seated Eagle Arms": {
    steps: ["Sit tall and cross one elbow over the other in front of your chest.", "Bring the backs of your hands or your palms together.", "Lift your elbows slightly and breathe, then switch."],
    cues: ["Hug your shoulders instead if the wrap doesn't work", "Feel it between the shoulder blades"],
  },
  "Seated Pigeon": {
    steps: ["Sit tall and rest one ankle on the opposite thigh.", "Keep that foot flexed.", "Hinge forward from the hips until you feel the outer hip, then switch."],
    cues: ["Long spine", "Ease off if the knee complains"],
  },
  "Seated Forward Fold": {
    steps: ["Sit at the front of the chair and extend one leg, heel down.", "Hinge forward from your hips over that leg.", "Hold, then switch."],
    cues: ["Flat back", "Hands on your thigh for support"],
  },
  "Seated Spinal Twist": {
    steps: ["Sit sideways on the chair so one side faces the backrest.", "Hold the backrest and gently rotate toward it.", "Breathe, then turn around and repeat."],
    cues: ["Grow tall, then twist", "Never force it"],
  },
  "Reverse Arm Hold": {
    steps: ["Sit tall at the front of the chair.", "Reach both arms behind you and clasp your hands, wrists, or elbows.", "Lift your chest and breathe; swap the clasp."],
    cues: ["Shoulders roll back and down", "Any grip you can reach is fine"],
  },
  "Chair Horse Pose": {
    steps: ["Sit with knees wide, feet turned out, hands on your thighs.", "Breathe in and sit tall.", "Breathe out and turn your chest gently to one side; alternate."],
    cues: ["Knees over ankles", "Twist from the ribs"],
  },
  "Chair Downward Dog": {
    steps: ["Stand facing a sturdy chair and place your hands on the seat.", "Walk your feet back and push your hips up and back.", "Hold with a long spine, then step in and stand slowly."],
    cues: ["Chair against a wall so it can't slide", "Bend the knees freely"],
  },
  "Diaphragmatic Breathing": {
    steps: ["Sit or lie comfortably with one hand on your belly and one on your chest.", "Breathe in through your nose so the lower hand rises.", "Breathe out slowly; the upper hand stays fairly still."],
    cues: ["Slow, unforced breaths", "Longer exhale than inhale"],
  },
  "Grounding Sway": {
    steps: ["Stand with feet hip-width and knees soft.", "Notice the pressure under your feet.", "Sway slowly side to side, then front to back, finding your centre."],
    cues: ["Small sways", "Hold a chair if balance is unsure"],
  },
  "Body Scan": {
    steps: ["Lie or sit comfortably and close your eyes.", "Bring your attention to your toes, then slowly up through each part of your body.", "Where you find tension, breathe out and let it soften."],
    cues: ["No fixing — just noticing", "Take your time"],
  },
  "Walking Meditation": {
    steps: ["Walk more slowly than usual.", "Notice each foot lifting, moving, and landing.", "When your mind wanders, return to the feeling of your feet."],
    cues: ["Any space works", "Natural breathing"],
  },
  "Progressive Muscle Relaxation": {
    steps: ["Lie or sit comfortably.", "Starting with your feet, tense one muscle group for about five seconds.", "Release fully, notice the difference, and move up the body."],
    cues: ["Tense firmly but not to the point of cramp", "Skip any injured area"],
  },
  "Sensory Awareness": {
    steps: ["Sit comfortably and close your eyes.", "Notice what you can hear, then what you can feel, then smell and taste.", "Open your eyes and notice what you see."],
    cues: ["One sense at a time", "No judging"],
  },
  "Voo Breath": {
    steps: ["Sit comfortably and breathe in gently.", "Breathe out slowly while making a low \"voo\" sound.", "Feel the vibration in your chest and belly, then pause before the next breath."],
    cues: ["Low and long", "Stop if you feel light-headed"],
  },
  "Self-Hug": {
    steps: ["Cross your arms and hold your upper arms or shoulders.", "Apply gentle, steady pressure.", "Breathe slowly and rock a little if it feels good."],
    cues: ["Comfortable pressure", "Soft shoulders"],
  },
  "Shaking Out Tension": {
    steps: ["Stand with knees soft.", "Shake your hands, then arms, shoulders, torso, and legs.", "Slow down gradually and stand still, noticing how you feel."],
    cues: ["Loose and easy", "Keep feet on the floor"],
  },
  "Pendulation": {
    steps: ["Sit comfortably and find somewhere in your body that feels tense.", "Then find somewhere that feels neutral or at ease.", "Move your attention slowly back and forth between the two."],
    cues: ["Spend longer on the calm place", "Stop if it becomes overwhelming"],
  },
  "Tree Pose": {
    steps: ["Stand tall beside a wall or chair.", "Place one foot against the opposite ankle or calf — never the knee.", "Hands at your chest or overhead; hold and switch."],
    cues: ["Eyes on a fixed point", "Toes on the floor is a fine starting point"],
  },
  "Tai Chi: Commencement": {
    steps: ["Stand feet shoulder-width, knees soft, arms at your sides.", "Breathe in and let your arms float forward to shoulder height.", "Breathe out, bend your knees slightly, and let your hands sink to your hips."],
    cues: ["Slow and continuous", "Shoulders stay relaxed"],
  },
  "Tai Chi: Parting the Wild Horse's Mane": {
    steps: ["Hold an imaginary ball at one side, weight on the back leg.", "Step forward and shift your weight as the lower hand sweeps up and forward, palm up.", "The other hand presses down beside your hip. Repeat on the other side."],
    cues: ["Shift weight gradually", "Front knee stays behind the toes"],
  },
  "Tai Chi: White Crane Spreads Wings": {
    steps: ["Shift your weight onto your back leg, front toes resting lightly.", "Raise one hand to head height, palm in.", "Lower the other beside your hip, palm down, and pause."],
    cues: ["Tall spine", "Light front foot"],
  },
  "Tai Chi: Brush Knee and Push": {
    steps: ["Step forward with one foot.", "The same-side hand brushes down and across past that knee.", "The other hand pushes forward from beside your ear as your weight shifts forward."],
    cues: ["Push from the legs and waist", "Smooth, not snapped"],
  },
  "Tai Chi: Wave Hands Like Clouds": {
    steps: ["Stand with knees soft.", "Turn your waist as one hand passes in front of your face and the other in front of your belly.", "Side-step and let the hands swap as you turn the other way."],
    cues: ["The waist leads, the hands follow", "Small steps"],
  },
  "Tai Chi: Repulse Monkey": {
    steps: ["Stand with one hand extended, palm up.", "Step straight back with the opposite foot, placing the toes first.", "Push the rear hand forward past your ear as the front hand draws back."],
    cues: ["Look where you're stepping until it's familiar", "Weight shifts slowly"],
  },
  "Tai Chi: Grasp the Bird's Tail": {
    steps: ["Step forward and raise your front forearm as if holding a ball (ward off).", "Turn and draw both hands back toward your hip (roll back), then press forward with hands together.", "Separate the hands, sit back, and push forward."],
    cues: ["Four parts, one flow", "Learn each part on its own first"],
  },
  "Tai Chi: Single Whip": {
    steps: ["Shift onto one leg and form a hook with that hand, fingertips together pointing down.", "Turn and step out with the other leg.", "Push the free hand out, palm forward, as your weight shifts."],
    cues: ["Shoulders level", "Step wide enough to stay stable"],
  },
  "Tai Chi: Closing Form": {
    steps: ["Bring both hands in front of your chest, wrists crossed.", "Turn the palms down and let your hands lower to your sides as you straighten your knees.", "Bring your feet together and stand quietly."],
    cues: ["Finish slowly", "A few calm breaths at the end"],
  },
};
