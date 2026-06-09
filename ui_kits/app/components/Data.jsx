/* ui_kits/app/components/Data.jsx — fake content for the prototype */

const PAIN_AREAS = [
  { id: 'lowerback', emoji: '🔥', title: 'Lower back', desc: 'Tight, achy after sitting' },
  { id: 'hips',      emoji: '🦵', title: 'Hips & glutes', desc: 'Stiff hip flexors' },
  { id: 'neck',      emoji: '💆', title: 'Neck & shoulders', desc: 'Desk hunch, tension' },
  { id: 'wrists',    emoji: '✋', title: 'Wrists & forearms', desc: 'Typing strain' },
];

const SITTING_HOURS = [
  { id: '4',  title: '4–6 hours', desc: 'Moderate desk time' },
  { id: '6',  title: '6–8 hours', desc: 'Standard office day' },
  { id: '8',  title: '8–10 hours', desc: 'Heavy desk worker' },
  { id: '10', title: '10+ hours', desc: 'Always at the screen' },
];

const SESSIONS = [
  { id: 'morning', icon: 'sunrise', label: 'Morning', name: 'Wake the spine',  mins: 5, count: 4, time: '7:30 AM',  done: true },
  { id: 'desk',    icon: 'sun',     label: 'Desk break', name: 'Hip flexor release', mins: 5, count: 5, time: '1:00 PM',  done: false },
  { id: 'evening', icon: 'moon',    label: 'Evening', name: 'Unwind the day',  mins: 6, count: 5, time: '8:30 PM',  done: false },
];

const STRETCHES = [
  { emoji: '🧘', name: "Child's Pose",      cue: 'Kneel and reach arms forward. Press chest toward the floor. Breathe deep into the lower back.', secs: 30, muscles: ['Lower back', 'Hips'] },
  { emoji: '🙆', name: 'Kneeling Hip Flexor', cue: 'Half-kneel. Tuck the pelvis and shift gently forward until you feel a stretch at the front of the hip.', secs: 30, muscles: ['Iliopsoas'] },
  { emoji: '🐈', name: 'Cat–Cow',           cue: 'On all fours, alternate arching and rounding the spine with your breath. Slow and smooth.', secs: 25, muscles: ['Spine'] },
  { emoji: '🧎', name: 'Seated Twist',      cue: 'Sit tall, rotate from the ribs, and hold. Lengthen on the inhale, deepen on the exhale.', secs: 25, muscles: ['Thoracic'] },
  { emoji: '🤸', name: 'Figure-4 Glute',    cue: 'Cross ankle over knee and draw the leg in. Keep the back long and shoulders soft.', secs: 30, muscles: ['Glutes', 'Hips'] },
];

const MUSCLES = [
  { id: 'iliopsoas', name: 'Iliopsoas',   sci: 'Iliacus & Psoas Major', region: 'hip',
    body: 'The deepest hip flexor — it connects the lumbar spine directly to the thigh bone.',
    alert: 'After 8 hours of sitting, iliopsoas is measurably shorter. It pulls the lumbar spine forward.' },
  { id: 'erector',   name: 'Erector Spinae', sci: 'Spinalis · Longissimus · Iliocostalis', region: 'back',
    body: 'The long guy-wires running either side of the spine that hold you upright.',
    alert: 'Slumped sitting leaves these lengthened and weak — the source of that end-of-day ache.' },
  { id: 'glutes',    name: 'Gluteus Maximus', sci: 'Gluteus Maximus', region: 'glute',
    body: 'Your largest, most powerful muscle — the engine for standing, walking and lifting.',
    alert: 'Sitting switches the glutes off ("gluteal amnesia"). Other muscles compensate and tire.' },
  { id: 'pecs',      name: 'Pectoralis', sci: 'Pectoralis Major & Minor', region: 'chest',
    body: 'The chest muscles that pull the shoulders forward when shortened.',
    alert: 'A hunched desk posture keeps these tight, rounding the shoulders and closing the chest.' },
];

Object.assign(window, { PAIN_AREAS, SITTING_HOURS, SESSIONS, STRETCHES, MUSCLES });
