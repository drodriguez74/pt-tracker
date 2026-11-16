import { describe, it, expect } from "vitest";
import { ALL_EXERCISES, findExercise } from "../data/exercises";
import { EXERCISE_DEMOS } from "../data/exerciseDemos";
import { weekSchedule } from "../data/schedule";
import { buildDayExercises, applySwaps, safeSubstitute } from "../utils/rotation";

// Every exercise named in the competitor material we could find, mapped to the
// entry in our library that covers it. Sources (fetched 2026-11-16):
//   A  betterme.world/articles/calisthenics-workout-plan-for-beginners
//   B  betterme.world/articles/good-calisthenics-workout-for-beginners
//   C  betterme.world/articles/calisthenics-exercises
//   D  betterme.world/articles/basic-calisthenics
//   E  betterme.world/articles/21-days-workout-schedule
//   F  gymaholic.co 21-day calisthenics workout plan
//   G  betterme.world/articles/28-day-calisthenics-workout-challenge
//   H  betterme.world/articles/calisthenics-program
//   I  betterme.world/articles/90-day-calisthenics-workout
//   J  betterme.world/articles/{beginner-calisthenics-program, complete-calisthenics, calisthenics-workout-routine-2}
//   K  betterme.world/articles/{wall-pilates-exercises, wall-pilates-workout-plan}
//   L  betterme.world/articles/{list-of-chair-yoga-exercises, chair-yoga-stretches-for-seniors}
//   M  betterme.world/articles/somatic-exercises
// BetterMe's store listing also advertises tai chi; no BetterMe tai chi list was found, so the
// tai chi entries are the standard opening moves of the 24-form.
// Not covered: Calisteniapp's ~735-entry dictionary (calisteniapp.com/exercises), which is
// mostly rings, bar freestyle, and elite statics — see README.
// Weighted entries may map to a weighted alternative (gym mode) rather than a library row.
const CROSSWALK = {
  // ── A: BetterMe beginner plan
  "Squats": "Bodyweight Squat", "Push-ups": "Standard Push-up", "Planks": "Plank (standard)", "Lunges": "Forward Lunge",
  "Pull-ups": "Pull-up (overhand)", "Hanging knee raises": "Hanging Knee Raise", "Handstands": "Wall Handstand Hold",
  "Chair squats": "Chair Squat", "Tempo squats": "Tempo Squat", "Split squats": "Split Squat",
  "Wall push-ups": "Wall Push-up", "Incline push-ups": "Incline Push-up", "Floor push-ups": "Standard Push-up",
  "Kneeling plank": "Kneeling Plank", "Full plank": "Plank (standard)", "Single-leg plank": "Single-Leg Plank",
  "Reverse lunges": "Reverse Lunge", "Forward lunges": "Forward Lunge", "Alternating lunges": "Forward Lunge",
  "Lateral lunges": "Side Lunge", "Assisted reverse lunges": "Reverse Lunge", "Jumping jacks": "Jumping Jack",
  "Step jacks": "Low-Impact Jumping Jacks", "Box jumps": "Box Jump", "High knees": "High Knee March",
  "Marching in place": "March in Place", "Mountain climbers": "Mountain Climber", "Skaters": "Skater Step",
  "Arm circles": "Arm Circles (forward & back)", "Hip circles": "Hip Circle (standing)", "Ankle rolls": "Ankle Circle",
  "Bodyweight good mornings": "Good Morning (bodyweight)", "Leg swings": "Leg Swing (front/back)", "Arm swings": "Arm Swings",
  "Hip openers": "90/90 Hip Switch", "Walking lunges": "Walking Lunge", "Knee push-ups": "Knee Push-up",
  // ── B: BetterMe "good calisthenics workout"
  "Jumping rope": "Invisible Jump Rope", "Jogging in place": "Jog in Place (soft)", "Wrist circles": "Wrist Circle",
  "Butt kicks": "Butt Kicker March", "Hip thrust": "Hip Thrust (bench)", "Elbow plank": "Forearm Plank",
  "Flutter kicks": "Flutter Kick", "Tricep dips": "Chair Dip", "Banded body rows": "Australian Pull-up",
  "Bicep curls": "Towel Bicep Curl", "Seated rows": "Towel Row", "Modified deadlifts": "Romanian Deadlift (BW)",
  "Sit-ups": "Sit-up (controlled)", "Crunches": "Crunch (controlled)",
  // ── C: BetterMe "calisthenics exercises"
  "Burpees": "Burpee", "Dips": "Parallel Bar Dip", "Bar dips": "Parallel Bar Dip", "Glute bridges": "Glute Bridge",
  "Hip thrusts": "Hip Thrust (bench)", "Step-ups": "Step-up (low step)", "Donkey kicks": "Donkey Kick",
  "Jump rope hops": "Invisible Jump Rope", "Jump squats": "Jump Squat", "Unstable planks": "Unstable Plank",
  "Butterfly sit-ups": "Butterfly Sit-up", "Full sit-ups": "Sit-up (controlled)", "Traditional sit-ups": "Sit-up (controlled)",
  "Bicycle crunches": "Bicycle Crunch", "Double crunches": "Double Crunch", "Hollow body crunches": "Hollow Body Rock",
  "Oblique crunches": "Oblique Crunch", "Reverse crunches": "Reverse Crunch", "Vertical leg crunches": "Vertical Leg Crunch",
  "Archer squats": "Cossack Squat", "Goblet squats": "Goblet Squat", "Close stance squats": "Close-Stance Squat",
  "Half squats": "Half Squat", "Pistol squats": "Pistol Squat", "Prisoner squats": "Prisoner Squat",
  "5 o'clock lunges": "Clock Lunge", "Curtsy lunges": "Curtsy Lunge", "Explosive sprinter's lunges": "Sprinter Lunge",
  "Lunge jumps": "Jump Lunge", "Traditional lunges": "Forward Lunge", "Strict pull-ups": "Pull-up (overhand)",
  "Butterfly pull-ups": "Kipping Pull-up", "Kipping pull-ups": "Kipping Pull-up", "Narrow-grip push-ups": "Tricep Push-up",
  "Clap push-ups": "Clap Push-up", "Decline push-ups": "Decline Push-up", "Decline narrow-grip push-ups": "Decline Close-Grip Push-up",
  "Dynamic push-ups": "Clap Push-up", "Elevated push-ups": "Incline Push-up", "Kneeling push-ups": "Knee Push-up",
  "Parallette push-ups": "Parallette Push-up", "Pike push-ups": "Pike Push-up", "Single-handed push-ups": "One-Arm Push-up",
  "Uneven push-ups": "Uneven Push-up", "Wide-grip push-ups": "Wide-Arm Push-up", "Bench presses": "DB Floor Press",
  "Side plank abductions": "Side Plank Leg Lift", "3 limb planks": "Single-Leg Plank", "2 limb planks": "Two-Point Plank",
  "Decline planks": "Decline Plank", "Front plank hip extensions": "Single-Leg Plank", "Side planks": "Side Plank",
  "Wide-grip pull-ups": "Wide-Grip Pull-up", "Chest-to-bar pull-ups": "Chest-to-Bar Pull-up", "Chin-ups": "Chin-up (underhand)",
  "Close-grip pull-ups": "Close-Grip Pull-up", "L pull-ups": "L Pull-up", "Muscle-ups": "Muscle-up",
  "Resistance band pull-ups": "Assisted Pull-up", "Single-handed pull-ups": "One-Arm Pull-up", "Typewriter pull-ups": "Typewriter Pull-up",
  "Weighted pull-ups": "Weighted Pull-up", "Inverted hang": "Inverted Hang", "Skin the cat": "Skin the Cat",
  "Tuck-back lever": "Tuck Back Lever", "Single-leg back lever": "Single-Leg Back Lever", "Straddle back lever": "Straddle Back Lever",
  "Full back lever": "Full Back Lever", "Inverted row": "Australian Pull-up", "Tuck lever": "Tuck Front Lever",
  "Single-leg front lever": "Single-Leg Front Lever", "Straddle front lever": "Straddle Front Lever", "Full front lever": "Full Front Lever",
  "Frog stand": "Frog Stand", "Tuck swings": "Tuck Swing", "Tuck planche": "Tuck Planche", "Advanced tuck planche": "Advanced Tuck Planche",
  "Single-leg planche": "Single-Leg Planche", "Straddle planche": "Straddle Planche", "Full planche": "Full Planche",
  "Support press": "Support Press", "Chamber hold": "Chamber Hold", "Vertical flag": "Vertical Flag",
  "Bent-knee flag": "Bent-Knee Flag", "Full human flag": "Full Human Flag",
  // ── D: BetterMe "basic calisthenics"
  "Broad grip push-ups": "Wide-Arm Push-up", "Narrow grip push-ups": "Tricep Push-up", "Countertop push-ups": "Incline Push-up",
  "Step push-ups": "Incline Push-up", "Suspended push-ups": "Suspended Push-up", "Modified push-ups": "Knee Push-up",
  "Parallel bar dips": "Parallel Bar Dip", "Bench dips": "Bench Dip (shallow)", "Beginner dips": "Chair Dip",
  "Australian pull-ups": "Australian Pull-up", "Jackknife pull-ups": "Jackknife Pull-up", "Negative pull-ups": "Negative Pull-up",
  "Dead hangs": "Dead Hang", "Active hangs": "Active Hang", "Scap pulls": "Scapular Pull-up", "Back bridges": "Back Bridge",
  "Modified Australian rows": "Doorframe Row", "Box squats": "Chair Squat", "Side lunges": "Side Lunge",
  "Bridge": "Glute Bridge", "Drinking birds": "Single-Leg Romanian Deadlift", "Heel raises": "Calf Raise",
  "Jack-knife": "Jackknife (V-Up)", "Leg lifts": "Lying Leg Raise", "L-sit holds": "L-Sit Hold",
  // ── E: BetterMe 21-day schedule (dumbbell, Pilates, and yoga days included)
  "Squat into side leg lift": "Squat to Side Leg Lift", "Standing side crunch": "Standing Side Crunch",
  "Single leg deadlift to reverse lunge": "Single-Leg Deadlift to Reverse Lunge", "Renegade row to triceps kickback": "Renegade Row",
  "Side lunge into a bent-over row": "Side Lunge to Row", "Forward lunge into the overhead press": "Lunge to Overhead Press",
  "Good mornings": "Good Morning (bodyweight)", "Woodchop": "Kneeling Woodchop", "Incline dumbbell chest fly": "DB Chest Fly",
  "Seated dumbbell shoulder press": "DB Shoulder Press", "Bent-over dumbbell rear-deltoid raise": "Prone DB Rear Delt Fly",
  "Dumbbell pullover": "DB Pullover", "Bicep curl to overhead press": "Curl to Press",
  "Alternating forward to lateral raise": "DB Front-to-Lateral Raise", "Bent over row": "DB Bent-Over Row",
  "Bulgarian split squat": "Bulgarian Split Squat", "Alternating plyo lunge": "Jump Lunge", "Dumbbell goblet squat": "Goblet Squat",
  "Weighted step-ups": "DB Step-up", "Weighted hip thrusters": "DB Hip Thrust (bench)", "Weighted calf raises": "DB Calf Raise",
  "Support single leg deadlift": "Single-Leg Romanian Deadlift", "Knee hover with marching": "Bear Plank March",
  "Knee hover with a pulse": "Bear Plank March", "Opposite arm and leg reach": "Bird Dog", "Standing roll down": "Standing Roll Down",
  "Fire hydrants": "Fire Hydrant", "Side teaser": "Side Teaser", "Double leg stretch": "Double Leg Stretch", "Scissors": "Scissors",
  "Warrior I": "Warrior I", "Warrior II": "Warrior II", "Triangle pose": "Triangle Pose", "One leg T standing": "Warrior III",
  "Sailboat": "V-Sit Hold", "Camel pose": "Camel Pose", "Downward facing dog": "Downward Dog", "Upward facing dog": "Upward Dog",
  "Birddog": "Bird Dog", "Cat-cow": "Cat-Cow", "Cobra": "Cobra Stretch", "Plank jacks": "Plank Jack",
  "Stiff-legged dumbbell deadlift": "DB Romanian Deadlift", "Hammer bent over row": "DB Bent-Over Row", "Reverse flye": "Prone DB Rear Delt Fly",
  "Floor press": "DB Floor Press", "Seated triceps press": "DB Overhead Tricep Extension",
  // ── F: 21-day calisthenics plan
  "Arm Circle": "Arm Circles (forward & back)", "Walking High Knee": "High Knee March", "Air Squat": "Bodyweight Squat",
  "Torso Rotation": "Standing Torso Rotation", "Hamstring Scoop": "Hamstring Scoop", "Star Jump": "Star Jump",
  "Reverse Cross Lunge": "Curtsy Lunge", "Reverse Snow Angel": "Reverse Snow Angel", "Leg Raise": "Lying Leg Raise",
  "Russian Twist": "Russian Twist (feet down)", "Push Up To Plank": "Plank Up-Down", "Bench or Chair Dip": "Chair Dip",
  "Full Plank Shoulder Tap": "Plank Shoulder Tap", "Knee Bicep Push Up": "Bicep Push-up", "Superman": "Superman",
  "Jump Lunge": "Jump Lunge", "Squat To Alternate Leg Kickback": "Squat to Kickback", "Alternate Glute Kickback": "Glute Kickback",
  "Superman Pull": "Superman Pull", "Close Grip Push Up": "Tricep Push-up", "Crunch Punch": "Crunch Punch",
  "V Sit Leg Raise": "Jackknife (V-Up)", "Alternate Heel Touch": "Heel Tap", "Toe Touch Crunch": "Vertical Leg Crunch",
  "Floor Tricep Dip": "Floor Tricep Dip", "Body Up": "Body-Up", "Air Bike": "Bicycle Crunch", "Alternate Side Lunge": "Side Lunge",
  "Glute Kickback To Fire Hydrant": "Kickback to Fire Hydrant", "Single Leg Glute Bridge": "Single-Leg Glute Bridge",
  "Alternate Superman": "Alternating Superman", "Plank To Forward Plank": "Plank Up-Down", "Side Plank Pulse": "Side Plank Hip Lift",
  "Leg Pull In": "Seated Knee Tuck", "Pause Squat": "Pause Squat", "Bent Knee Floor Tricep Dip": "Floor Tricep Dip",
  // ── G: BetterMe 28-day calisthenics challenge
  "Squat with a pause": "Pause Squat", "Sit-to-stand": "Chair Squat", "Supported split squat": "Split Squat",
  "Dead bug": "Dead Bug", "Heel tap": "Heel Tap", "Plank from knees": "Kneeling Plank", "Short forearm plank": "Forearm Plank",
  "Supported row": "Doorframe Row", "Suspended row": "Australian Pull-up", "Marching": "March in Place",
  // ── H: BetterMe "calisthenics program" (12 exercises + progressions)
  "Nordic Curl": "Assisted Nordic Curl", "Band Hip Adduction": "Band Hip Adduction", "Band Resisted Leg Extension": "Band Leg Extension",
  "Band Glute Med Kickback": "Band Glute Kickback", "Windshield Wiper": "Windshield Wiper (bent knee)", "Hollow Body Hold": "Hollow Body Hold",
  "Band Pull-Apart": "Band Pull-Apart", "Dead Hang": "Dead Hang", "Downward Dog": "Downward Dog", "Jogging": "Jog in Place (soft)",
  "Handstand Push-up": "Wall Handstand Push-up", "Pistol Squat": "Pistol Squat", "Muscle-up": "Muscle-up", "Forearm Plank": "Forearm Plank",
  // ── I: BetterMe 90-day calisthenics workout
  "Assisted row": "Doorframe Row", "Bench press": "DB Floor Press", "Barbell back squat": "Barbell Back Squat", "Static lunge": "Split Squat",
  "Farmer's carry": "Farmer's Carry", "Suitcase carry": "Suitcase Carry", "Loaded carry": "Farmer's Carry", "Assisted pull-up": "Assisted Pull-up",
  "Slow negative": "Slow Negative Push-up", "Slow-tempo squat": "Tempo Squat", "Single-leg bridge": "Single-Leg Glute Bridge",
  "Supported single-leg squat": "Assisted Pistol Squat",
  // ── J: three more BetterMe calisthenics articles (beginner program, complete calisthenics, workout routine)
  "Cross-Body Mountain Climbers": "Cross-Body Mountain Climber", "Spiderman Mountain Climbers": "Spiderman Plank",
  "Jumping Squats": "Jump Squat", "Knee Planks": "Kneeling Plank", "Weighted Dips": "Weighted Dip", "One-Arm Push-Ups": "One-Arm Push-up",
  "Shoulder Rolls": "Shoulder Rolls", "Hamstring Stretch": "Standing Hamstring Stretch", "Quad Stretch": "Standing Quad Stretch",
  "Knee raises": "Hanging Knee Raise", "Pike presses": "Pike Push-up", "Calf raises": "Calf Raise", "Close-grip chin-ups": "Close-Grip Pull-up",
  "Rows": "Australian Pull-up", "Pallof Press": "Half Kneeling Pallof Press", "Reverse Hyperextension": "Reverse Hyperextension",
  "Planche": "Tuck Planche", "Hinge": "Romanian Deadlift (BW)",
  // ── K: BetterMe Wall Pilates (exercise list + 30-minute plan)
  "Leg lifts (wall)": "Lateral Leg Raise (standing)", "Shoulder circles": "Shoulder Rolls", "Wall squats": "Wall Squat",
  "Cat/Cow stretch against the wall": "Wall Cat-Cow", "Double leg lifts": "Lying Leg Raise", "Abdominal crunches": "Crunch (controlled)",
  "Bicycle legs": "Bicycle Crunch", "Side planking": "Side Plank", "Push-ups against the wall": "Wall Push-up",
  "Shoulder presses": "DB Shoulder Press", "Bicep curls against the wall": "DB Bicep Curl", "Alternating heel taps": "Standing Heel Tap",
  "Lunge pulses": "Lunge Pulse", "Plié wall sits": "Plié Wall Sit", "Clamshells": "Clamshell", "Lateral leg lifts": "Lateral Leg Raise (standing)",
  "Back extensions": "Superman Hold", "Superman holds": "Superman Hold", "Bird dogs": "Bird Dog", "Scorpions": "Prone Scorpion",
  "Wall plank": "Wall Plank", "Wall bridge": "Wall Bridge", "Supported side leg lift": "Lateral Leg Raise (standing)",
  "Supported calf raise": "Calf Raise", "Wall angel": "Wall Angels", "Standing side lean": "Wall Side Lean",
  "Supported marching": "March in Place", "Small pelvic tilt": "Wall Pelvic Tilt", "Wall Roll Down": "Wall Roll Down",
  // ── L: BetterMe chair yoga (exercise list + stretches for seniors)
  "Seated Mountain Pose": "Seated Mountain", "Neck Stretch": "Upper Trap Stretch", "Seated Eagle Arms": "Seated Eagle Arms",
  "Seated Pigeon Pose": "Seated Pigeon", "Seated Head-to-Knee Forward Fold": "Seated Forward Fold", "Seated Spinal Twists": "Seated Spinal Twist",
  "Chair Cat-Cow": "Chair Cat-Cow", "Chair Pigeon": "Seated Pigeon", "Reverse Arm Hold": "Reverse Arm Hold",
  "Chair Horse Pose": "Chair Horse Pose", "Downward Facing Dog on a Chair": "Chair Downward Dog",
  // ── M: BetterMe somatic exercises
  "Diaphragmatic Breathing": "Diaphragmatic Breathing", "Grounding": "Grounding Sway", "Body Scanning": "Body Scan",
  "Walking Meditation": "Walking Meditation", "Progressive Muscle Relaxation": "Progressive Muscle Relaxation",
  "Sensory Awareness": "Sensory Awareness", "The Voo Breath": "Voo Breath", "Self-Hug": "Self-Hug",
  "Shaking Out Tension": "Shaking Out Tension", "Pendulation": "Pendulation", "Gentle Hip Circles": "Hip Circle (standing)",
  "Warrior Pose": "Warrior II", "Tree Pose": "Tree Pose", "Child's Pose": "Child's Pose",
};

// Calisteniapp's public dictionary (calisteniapp.com/exercises, ~735 entries, fetched 2026-11-16).
// PARTIAL by design: this maps the entries we cover. Deliberately not covered: bar-freestyle
// tricks (540s, tornado swings, side vaults), named combination sequences, one-arm lever and
// hefesto / impossible-dip families, most ring-planche variants, and the many "weighted",
// "explosive", "isometric", "partial" and "assisted" sub-variants of moves listed here.
const CALISTENIAPP_COVERED = {
  "Abdominal crunch with bent legs": "Crunch (controlled)", "Abdominal wheel with supported knees": "Ab Wheel Rollout (from knees)",
  "Advanced tucked planche": "Advanced Tuck Planche", "Airborne squat": "Airborne Squat", "Ankle rotation": "Ankle Circle",
  "Archer pull-ups": "Archer Pull-up", "Archer push-ups": "Archer Push-up", "Assisted nordic curl": "Assisted Nordic Curl",
  "Assisted pistol squat": "Assisted Pistol Squat", "Assisted squat": "Chair Squat", "Asymmetric push-ups": "Uneven Push-up",
  "Australian pull-ups": "Australian Pull-up", "Australian pull-ups at home with a table": "Australian Pull-up",
  "Australian pull-ups level 0": "Doorframe Row", "Aztec push-ups": "Aztec Push-up", "Back bridge": "Back Bridge",
  "Back lever": "Full Back Lever", "Back lunges": "Reverse Lunge", "Bar knee raises": "Hanging Knee Raise",
  "Bar L sit raises": "Hanging Leg Raise", "Barbell row": "Barbell Row", "Bench dips": "Bench Dip (shallow)",
  "Bench press": "Barbell Bench Press", "Bicep curl on rings": "Ring Bicep Curl", "Biceps curl with bar": "Barbell Bicep Curl",
  "Box jumps": "Box Jump", "Bulgarian dips on rings": "Bulgarian Ring Dip", "Bulgarian squat": "Bulgarian Split Squat",
  "Burpees": "Burpee", "Calf raises": "Calf Raise", "Calf stretch": "Calf Stretch (wall)", "Chest pull-ups": "Chest-to-Bar Pull-up",
  "Chin-ups": "Chin-up (underhand)", "Chin-ups in L": "L Pull-up", "Clap pull-ups": "Clap Pull-up", "Clap push-ups": "Clap Push-up",
  "Close grip chin ups": "Close-Grip Pull-up", "Cobra push-ups": "Hindu Push-up", "Cobra stretch": "Cobra Stretch",
  "Commando pull-ups": "Commando Pull-up", "Dead hang": "Dead Hang", "Deadlift": "Barbell Deadlift", "Decline push-ups": "Decline Push-up",
  "Deep squat": "Deep Squat Hold", "Diamond push-ups": "Diamond Push-up", "Dips": "Parallel Bar Dip",
  "Double unders with jump rope": "Double Under", "Dragon flag": "Dragon Flag", "Dumbbell biceps curl": "DB Bicep Curl",
  "Dumbbell lateral lunges": "DB Lateral Lunge", "Dumbbell lateral raises": "DB Lateral Raise", "Dumbbell military press": "DB Shoulder Press",
  "Dumbbell reverse fly": "Prone DB Rear Delt Fly", "Dumbbell step ups": "DB Step-up", "Dumbbell triceps kickback": "DB Tricep Kickback",
  "Dynamic butterfly stretch": "Butterfly Stretch", "Elastic band assisted dips": "Band-Assisted Dip",
  "Elastic band assisted pull-ups": "Assisted Pull-up", "Elastic band assisted push-ups": "Band-Assisted Push-up",
  "Explosive pull-ups": "Explosive Pull-up", "Explosive push-ups": "Clap Push-up", "Explosive squat": "Jump Squat",
  "Explosive switching lunges": "Jump Lunge", "External shoulder rotation": "Side-Lying External Rotation",
  "Face pull on rings": "Ring Face Pull", "False grip hang with stretched arms": "False-Grip Hang",
  "Forearm-to-hand plank (plank up-down)": "Plank Up-Down", "Frogstand": "Frog Stand", "Front lever": "Full Front Lever",
  "Front lever pull-ups": "Tuck Front Lever Pull-up", "Front lever raises": "Tuck Front Lever Raise", "Front split": "Front Split",
  "Front squat": "Front Squat", "Full planche": "Full Planche", "Good mornings": "Good Morning (bodyweight)", "Half burpees": "Half Burpee",
  "Hamstring bridge": "Hamstring Bridge", "Hamstring curl with elastic band": "Band Hamstring Curl", "Handstand": "Freestanding Handstand",
  "Handstand push-ups": "Wall Handstand Push-up", "High bar squat": "Barbell Back Squat", "Hindu push-ups": "Hindu Push-up",
  "Hip flexor stretch": "Hip Flexor Stretch (kneeling)", "Hip rotation": "Hip Circle (standing)", "Hip thrust": "Hip Thrust (bench)",
  "Hollow body hold": "Hollow Body Hold", "Human flag": "Full Human Flag", "Incline push-ups": "Incline Push-up",
  "Incline push-ups level 0": "Wall Push-up", "Isometric butterfly stretch": "Butterfly Stretch", "Isometric deep squat": "Deep Squat Hold",
  "Isometric dips": "Support Hold", "Isometric chin-ups": "Flex Hang (hold at top)", "Isometric L sit on parallel bars": "L-Sit Hold",
  "Isometric pike compression": "Pike Compression", "Isometric squat": "Squat Hold", "Isometric wall squat": "Wall Sit",
  "Single leg isometric wall squat": "Single-Leg Wall Sit", "Jump rope": "Invisible Jump Rope", "Jumping jacks": "Jumping Jack",
  "Kettlebell deadlift": "Kettlebell Deadlift", "Kettlebell half get up": "Kettlebell Half Get-Up", "Kettlebell high pull": "Kettlebell High Pull",
  "Kettlebell russian twists": "Weighted Russian Twist", "Kettlebell shoulder halo": "Tall Kneeling Halo", "Kettlebell snatch": "Kettlebell Snatch",
  "Kettlebell squat": "Goblet Squat", "Kettlebell swing": "Kettlebell Swing", "Kettlebell thrusters": "Kettlebell Thruster",
  "Knee push-ups": "Knee Push-up", "Knuckle push-ups": "Knuckle Push-up", "Korean dips": "Korean Dip", "L-sit on rings": "Ring L-Sit",
  "Leg curl on floor": "Sliding Leg Curl", "Leg raises": "Hanging Leg Raise", "Leg raises on the ground": "Lying Leg Raise",
  "Lunges": "Forward Lunge", "Military press": "Military Press", "Mixed grip pull-ups": "Mixed-Grip Pull-up",
  "Mountain climbers": "Mountain Climber", "Muscle up": "Muscle-up", "Muscle up on rings": "Ring Muscle-up",
  "Narrow grip pull-ups": "Close-Grip Pull-up", "Negative chin-ups": "Negative Pull-up", "Negative dips with jump": "Negative Dip",
  "Negative pull-ups": "Negative Pull-up", "Neutral pull-ups": "Neutral-Grip Pull-up", "Neutral support position on rings": "Ring Support Hold",
  "One arm dead hang": "One-Arm Dead Hang", "One arm pull-ups": "One-Arm Pull-up", "One arm push-ups": "One-Arm Push-up",
  "Overhead triceps extension with dumbbell": "DB Overhead Tricep Extension", "Pancake stretch on the floor": "Pancake Stretch",
  "Pelicans on rings": "Pelican Curl", "Pike compressions": "Pike Compression", "Pike push-ups": "Pike Push-up",
  "Pike push-ups with elevation": "Elevated Pike Push-up", "Pistol squat": "Pistol Squat", "Planche lean": "Planche Lean",
  "Plank": "Plank (standard)", "Platform step-ups": "Step-up (low step)", "Press to handstand": "Press to Handstand",
  "Pseudo push-ups": "Pseudo Planche Push-up", "Pull-ups": "Pull-up (overhand)", "Pull-ups on rings": "Ring Pull-up", "Push-ups": "Standard Push-up",
  "Push-ups with scapular protraction": "Scapular Push-up", "Quad stretch": "Standing Quad Stretch", "Quadruped shoulder taps": "Plank Shoulder Tap",
  "Reverse ring fly": "Reverse Ring Fly", "Ring flies": "Ring Fly", "Ring rollout": "Ring Rollout", "Running in place": "Jog in Place (soft)",
  "Russian twist": "Russian Twist (feet down)", "Scapular protractions": "Scapular Push-up", "Scapular retraction": "Scapular Pull-up",
  "Scissors on the ground": "Scissors", "Seated glute stretch": "Figure-4 Stretch", "Shoulder dislocation": "Shoulder Pass-Through",
  "Shoulder rotation": "Shoulder Rolls", "Shoulder taps": "Plank Shoulder Tap", "Side leg raises": "Lateral Leg Raise (standing)",
  "Side lunges": "Side Lunge", "Side plank": "Side Plank", "Side plank with extended arms": "Straight-Arm Side Plank",
  "Side split stretch": "Side Split", "Single leg back lever": "Single-Leg Back Lever", "Single leg front lever": "Single-Leg Front Lever",
  "Single leg hamstring bridge": "Single-Leg Glute Bridge", "Sit-up": "Sit-up (controlled)", "Skaters": "Skater Step",
  "Skin the cat": "Skin the Cat", "Sliding push-ups": "Sliding Push-up", "Sphinx push-ups": "Sphinx Push-up", "Spiderman plank": "Spiderman Plank",
  "Spiderman push-ups": "Spiderman Push-up", "Squat": "Bodyweight Squat", "Squat and kettlebell press": "Kettlebell Thruster",
  "Standing ab wheel rollout": "Standing Ab Wheel Rollout", "Straddle planche": "Straddle Planche", "Straddle press": "Press to Handstand",
  "Straddle split": "Side Split", "Straight bar dips": "Straight Bar Dip", "Straight handstand": "Freestanding Handstand",
  "Strict muscle up": "Muscle-up", "Sumo squat": "Sumo Squat", "Superman push-ups": "Superman Push-up", "T push-ups": "T Push-up",
  "Tiger bend": "Tiger Bend", "Toe-touch pull-ups": "Toes-to-Bar", "Trap shrugs": "Trap Shrug", "Trap stretch": "Upper Trap Stretch",
  "Tricep extensions on rings": "Ring Tricep Extension", "Triceps extensions against low bar": "Incline Tricep Extension",
  "Tucked front lever": "Tuck Front Lever", "Tucked front lever pull-ups": "Tuck Front Lever Pull-up", "Tucked front lever raises": "Tuck Front Lever Raise",
  "Tucked hollow body hold": "Tuck Hollow Hold", "Tucked planche": "Tuck Planche", "Tucked planche push-ups": "Tuck Planche Push-up",
  "Supine tucked back lever": "Tuck Back Lever", "Two-legged calf raises": "Calf Raise", "Typewriter pull-ups": "Typewriter Pull-up",
  "V-sit": "V-Sit Hold", "Waist rotation": "Standing Torso Rotation", "Wall assisted handstand": "Wall Handstand Hold", "Wall climb": "Wall Walk",
  "Weighted calf raises": "DB Calf Raise", "Weighted dips": "Weighted Dip", "Weighted lunges": "DB Reverse Lunge", "Weighted pull-ups": "Weighted Pull-up",
  "Weighted push-ups": "Weighted Push-up", "Weighted squat": "Barbell Back Squat", "Wide grip pull-ups": "Wide-Grip Pull-up",
  "Wide grip push-ups": "Wide-Arm Push-up", "Windshield wiper on the ground": "Windshield Wiper (bent knee)", "Windshield wipers": "Hanging Windshield Wiper",
  "Wrist extension stretch": "Wrist Extension Stretch", "Wrist flexion stretch on the floor": "Wrist Flexion Stretch", "Wrist rotation": "Wrist Circle",
};

const ALL = Object.values(ALL_EXERCISES).flatMap(c => c.exercises);
const ALT_NAMES = new Set(ALL.filter(e => e.freeWeightAlt).map(e => e.freeWeightAlt.name));
const SCHEDULED = new Set(weekSchedule.flatMap(d => d.cats));

describe("competitor exercise coverage", () => {
  it("has an entry, with instructions, for every exercise in the competitor sources", () => {
    expect(Object.keys(CROSSWALK).length).toBeGreaterThan(230);
    for (const [theirs, ours] of Object.entries(CROSSWALK)) {
      expect(findExercise(ours) !== null || ALT_NAMES.has(ours), `${theirs} → ${ours}`).toBe(true);
      expect(EXERCISE_DEMOS[ours]?.steps?.length, `${ours} instructions`).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("gentle sessions", () => {
  it("builds a short session from each gentle category and rotates it day to day", async () => {
    const { GENTLE_CATEGORIES, buildGentleSession } = await import("../utils/rotation");
    expect(GENTLE_CATEGORIES.map(c => c.key).sort()).toEqual(["chairYoga", "mindBody", "wallPilates"]);
    for (const { key } of GENTLE_CATEGORIES) {
      const a = buildGentleSession(key, 1), b = buildGentleSession(key, 2);
      expect(a).toHaveLength(6);
      expect(a.every(e => e.gentle && e.setCount >= 1)).toBe(true);
      expect(new Set(a.map(e => e.name)).size).toBe(6);
      expect(a.map(e => e.name)).not.toEqual(b.map(e => e.name));
    }
    expect(buildGentleSession("plyometrics", 1)).toEqual([]);
    expect(buildGentleSession("pushVariations", 1)).toEqual([]);
  });
});

describe("Calisteniapp dictionary (partial coverage)", () => {
  it("has an entry, with instructions, for each dictionary name we claim to cover", () => {
    expect(Object.keys(CALISTENIAPP_COVERED).length).toBeGreaterThan(190);
    for (const [theirs, ours] of Object.entries(CALISTENIAPP_COVERED)) {
      expect(findExercise(ours) !== null || ALT_NAMES.has(ours), `${theirs} → ${ours}`).toBe(true);
      expect(EXERCISE_DEMOS[ours]?.steps?.length, `${ours} instructions`).toBeGreaterThanOrEqual(2);
    }
  });
});

describe("library-only categories stay out of workouts", () => {
  const libraryOnly = Object.entries(ALL_EXERCISES).filter(([, c]) => c.libraryOnly);
  const libraryOnlyNames = new Set(libraryOnly.flatMap(([, c]) => c.exercises.map(e => e.name)));

  it("plyometrics and skills are marked library-only and are not in the weekly schedule", () => {
    expect(libraryOnly.map(([k]) => k).sort()).toEqual(["chairYoga", "equipment", "mindBody", "plyometrics", "skills", "wallPilates"]);
    for (const [key, cat] of libraryOnly) {
      expect(SCHEDULED.has(key)).toBe(false);
      expect(cat.libraryNote).toMatch(/Never scheduled/);
    }
  });

  it("no plan, in any week or gym mode, with or without auto-swap, contains one", () => {
    const everything = ["shoulders", "lowerBack", "knees", "wrists", "neck", "hips"];
    for (const gymType of ["bodyweight", "home", "commercial"]) {
      for (let week = 0; week < 16; week++) {
        for (const day of weekSchedule) {
          const base = buildDayExercises(day.day, { rotationWeek: week, gymType });
          const swapped = applySwaps(base, { ailments: everything, autoSwap: true, progressionWeek: week });
          for (const ex of [...base, ...swapped]) expect(libraryOnlyNames.has(ex.name), ex.name).toBe(false);
        }
      }
    }
  });

  it("is never offered as a safer substitute", () => {
    for (const ex of ALL) {
      for (const ailments of [["knees"], ["wrists", "shoulders"], ["lowerBack", "hips", "neck"]]) {
        const sub = safeSubstitute(ex, ailments);
        if (sub) expect(libraryOnlyNames.has(sub.name), `${ex.name} → ${sub.name}`).toBe(false);
      }
    }
  });

  it("every high-impact move points to a low-impact version we do schedule", () => {
    for (const ex of ALL_EXERCISES.plyometrics.exercises) {
      expect(ex.substitutes?.length, ex.name).toBeGreaterThan(0);
      expect(ex.substitutes.some(s => !libraryOnlyNames.has(s)), ex.name).toBe(true);
    }
  });
});
