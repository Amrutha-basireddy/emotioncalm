export type EmotionId =
  | 'angry'
  | 'happy'
  | 'sad'
  | 'anxious'
  | 'calm'
  | 'stressed'
  | 'lonely'
  | 'excited';

export interface Solution {
  id: string;
  title: string;
  description: string;
  image: string;
  steps: string[];
  duration: string;
}

export interface Emotion {
  id: EmotionId;
  label: string;
  emoji: string;
  color: string;
  gradient: string;
  info: string;
  whyItHappens: string;
  bodySignals: string[];
  solutions: Solution[];
}

export const emotions: Emotion[] = [
  {
    id: 'angry',
    label: 'Angry',
    emoji: '😠',
    color: 'from-red-500 to-orange-500',
    gradient: 'from-red-50 via-orange-50 to-amber-50',
    info: 'Anger is a natural emotional response when you feel threatened, frustrated, or treated unfairly. It can give you energy to protect yourself, but when it builds up it can hurt your body and relationships.',
    whyItHappens: 'Anger often rises when boundaries are crossed, expectations are unmet, or you feel powerless. Stress hormones like adrenaline and cortisol surge, preparing your body to fight or flee.',
    bodySignals: ['Clenched jaw or fists', 'Racing heart', 'Hot face', 'Tight chest', 'Tense muscles'],
    solutions: [
      {
        id: 'breathing',
        title: 'Box Breathing',
        description: 'A simple breathing pattern that calms your nervous system and cools intense anger.',
        image: '/images/breathing.jpg',
        duration: '3–5 minutes',
        steps: [
          'Find a quiet spot and sit comfortably with your back straight.',
          'Inhale slowly through your nose for 4 seconds, filling your belly.',
          'Hold your breath gently for 4 seconds.',
          'Exhale slowly through your mouth for 4 seconds.',
          'Hold empty for 4 seconds, then repeat the cycle 6–8 times.',
          'Notice how your body softens with each round.',
        ],
      },
      {
        id: 'walking',
        title: 'Mindful Walk',
        description: 'Moving your body helps release built-up tension from anger.',
        image: '/images/walking.jpg',
        duration: '10–15 minutes',
        steps: [
          'Step outside or walk around your home slowly.',
          'Feel your feet touching the ground with each step.',
          'Breathe in for 3 steps, breathe out for 3 steps.',
          'Name 5 things you can see around you.',
          'Let angry thoughts pass like clouds — notice them, then let them go.',
          'Continue until your shoulders feel looser.',
        ],
      },
      {
        id: 'journaling',
        title: 'Anger Journal',
        description: 'Writing helps you understand triggers without exploding.',
        image: '/images/journaling.jpg',
        duration: '5–10 minutes',
        steps: [
          'Grab a notebook or open a notes app.',
          'Write freely: “I feel angry because…”',
          'Describe what happened without judging yourself.',
          'Write what you wish you could say, safely on paper.',
          'End with one kind sentence to yourself.',
          'Close the notebook and take three deep breaths.',
        ],
      },
    ],
  },
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😊',
    color: 'from-yellow-400 to-amber-500',
    gradient: 'from-yellow-50 via-amber-50 to-orange-50',
    info: 'Happiness is a warm, uplifting state where you feel joy, contentment, or excitement. Celebrating it helps you store positive memories and build emotional resilience.',
    whyItHappens: 'Happy moments often come from connection, achievement, kindness, or simple pleasures. Your brain releases dopamine and serotonin, boosting mood and motivation.',
    bodySignals: ['Relaxed smile', 'Light chest', 'Energized body', 'Easy breathing', 'Warmth'],
    solutions: [
      {
        id: 'journaling',
        title: 'Gratitude Capture',
        description: 'Lock in this good feeling so you can revisit it later.',
        image: '/images/journaling.jpg',
        duration: '5 minutes',
        steps: [
          'Write down exactly what made you happy today.',
          'Note how your body feels in this moment.',
          'List 3 people or things you are grateful for.',
          'Describe one small way you can share this joy.',
          'Read what you wrote and smile intentionally.',
          'Save it somewhere you can revisit on harder days.',
        ],
      },
      {
        id: 'music',
        title: 'Joy Soundtrack',
        description: 'Music amplifies and preserves positive emotion.',
        image: '/images/music.jpg',
        duration: '5–10 minutes',
        steps: [
          'Put on a song that matches your happy mood.',
          'Close your eyes and listen fully for one full track.',
          'Move gently — sway, tap, or dance if you like.',
          'Hum or sing along if it feels natural.',
          'Notice where joy sits in your body.',
          'Save the song as your “happy reset” track.',
        ],
      },
      {
        id: 'tea',
        title: 'Mindful Celebration Sip',
        description: 'Slow down and fully enjoy this positive moment.',
        image: '/images/tea.jpg',
        duration: '5 minutes',
        steps: [
          'Make a warm drink you enjoy.',
          'Hold the cup and feel its warmth in your hands.',
          'Take a slow sip and notice the taste fully.',
          'Smile and say “thank you” silently for this moment.',
          'Stay present for a few more sips without screens.',
          'Carry this calm joy into your next activity.',
        ],
      },
    ],
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    color: 'from-blue-500 to-indigo-500',
    gradient: 'from-blue-50 via-indigo-50 to-slate-50',
    info: 'Sadness is a gentle but heavy emotion that often appears after loss, disappointment, or loneliness. It helps you process what matters and ask for care.',
    whyItHappens: 'Sadness can follow unmet needs, grief, rejection, or fatigue. Your energy lowers so you can reflect, rest, and seek support.',
    bodySignals: ['Heavy chest', 'Low energy', 'Tearfulness', 'Slumped posture', 'Quiet mind'],
    solutions: [
      {
        id: 'tea',
        title: 'Comfort Ritual',
        description: 'A warm, slow ritual that soothes emotional heaviness.',
        image: '/images/tea.jpg',
        duration: '10 minutes',
        steps: [
          'Prepare a warm drink and find a cozy seat.',
          'Wrap yourself in a soft blanket if you have one.',
          'Hold the cup and breathe in the steam slowly.',
          'Take small sips and let warmth spread through you.',
          'Allow yourself to feel sad without fighting it.',
          'Tell yourself: “This feeling is valid, and it will pass.”',
        ],
      },
      {
        id: 'journaling',
        title: 'Feelings Letter',
        description: 'Putting sadness into words can lighten its weight.',
        image: '/images/journaling.jpg',
        duration: '8 minutes',
        steps: [
          'Write a letter starting with “Dear Me…”',
          'Describe what hurts without editing yourself.',
          'Write what you need right now (rest, hug, space).',
          'Offer yourself one compassionate sentence.',
          'List one tiny supportive action you can take today.',
          'Close by writing “I am allowed to heal slowly.”',
        ],
      },
      {
        id: 'music',
        title: 'Gentle Sound Bath',
        description: 'Soft music can hold you while emotions move through.',
        image: '/images/music.jpg',
        duration: '8–12 minutes',
        steps: [
          'Choose calm, soft music or nature sounds.',
          'Lie down or sit with eyes closed.',
          'Place a hand on your heart and one on your belly.',
          'Breathe slowly while listening.',
          'If tears come, let them — they are release, not weakness.',
          'When ready, open your eyes and stretch gently.',
        ],
      },
    ],
  },
  {
    id: 'anxious',
    label: 'Anxious',
    emoji: '😰',
    color: 'from-purple-500 to-violet-600',
    gradient: 'from-purple-50 via-violet-50 to-fuchsia-50',
    info: 'Anxiety is your mind’s alarm system preparing for possible danger. It can be helpful in small doses, but ongoing anxiety can feel overwhelming and exhausting.',
    whyItHappens: 'Anxiety often comes from uncertainty, pressure, overthinking, or past stress. Your body stays in “what if” mode, scanning for threats.',
    bodySignals: ['Restless thoughts', 'Butterflies in stomach', 'Shaky hands', 'Fast breathing', 'Tight shoulders'],
    solutions: [
      {
        id: 'breathing',
        title: '4-7-8 Breathing',
        description: 'A proven breathing method that reduces anxiety quickly.',
        image: '/images/breathing.jpg',
        duration: '3–5 minutes',
        steps: [
          'Sit upright and relax your shoulders.',
          'Inhale quietly through your nose for 4 seconds.',
          'Hold your breath for 7 seconds.',
          'Exhale completely through your mouth for 8 seconds.',
          'Repeat this cycle 4 times.',
          'Notice your thoughts slowing down.',
        ],
      },
      {
        id: 'stretching',
        title: 'Body Reset Stretch',
        description: 'Gentle movement releases anxiety stored in muscles.',
        image: '/images/stretching.jpg',
        duration: '5 minutes',
        steps: [
          'Stand tall and raise both arms overhead.',
          'Reach up slowly, then fold forward gently.',
          'Roll your shoulders back 5 times.',
          'Stretch your neck side to side carefully.',
          'Shake out your hands and legs for 20 seconds.',
          'Finish with 3 slow breaths standing still.',
        ],
      },
      {
        id: 'walking',
        title: 'Grounding Walk',
        description: 'Use your senses to return to the present moment.',
        image: '/images/walking.jpg',
        duration: '8 minutes',
        steps: [
          'Walk slowly and name 5 things you can see.',
          'Name 4 things you can touch.',
          'Name 3 things you can hear.',
          'Name 2 things you can smell.',
          'Name 1 thing you can taste or imagine tasting.',
          'Repeat if anxious thoughts return.',
        ],
      },
    ],
  },
  {
    id: 'calm',
    label: 'Calm',
    emoji: '😌',
    color: 'from-teal-400 to-cyan-500',
    gradient: 'from-teal-50 via-cyan-50 to-sky-50',
    info: 'Calm is a balanced state where your mind feels clear and your body feels settled. Protecting this state helps you respond wisely instead of reacting impulsively.',
    whyItHappens: 'Calm often follows rest, safety, mindfulness, or resolving tension. Your nervous system shifts into “rest and digest” mode.',
    bodySignals: ['Steady breath', 'Relaxed muscles', 'Clear mind', 'Soft face', 'Present awareness'],
    solutions: [
      {
        id: 'breathing',
        title: 'Deepen the Calm',
        description: 'Strengthen your peaceful state with mindful breathing.',
        image: '/images/breathing.jpg',
        duration: '4 minutes',
        steps: [
          'Sit comfortably and close your eyes.',
          'Breathe naturally and simply observe each breath.',
          'On each exhale, soften your jaw and shoulders.',
          'Silently say “I am calm” on every inhale.',
          'Continue for 10 breaths.',
          'Open your eyes slowly and keep this softness.',
        ],
      },
      {
        id: 'tea',
        title: 'Present Moment Tea',
        description: 'Anchor your calm with a slow sensory ritual.',
        image: '/images/tea.jpg',
        duration: '6 minutes',
        steps: [
          'Prepare your favorite warm drink.',
          'Sit by a window or in a quiet corner.',
          'Notice color, aroma, and warmth before sipping.',
          'Drink slowly without multitasking.',
          'Appreciate this peaceful pause.',
          'Carry one calm breath into your next task.',
        ],
      },
      {
        id: 'music',
        title: 'Soft Focus Session',
        description: 'Maintain serenity with gentle sound and stillness.',
        image: '/images/music.jpg',
        duration: '8 minutes',
        steps: [
          'Play soft instrumental or nature audio.',
          'Sit or lie down with eyes closed.',
          'Let your attention rest on the soundscape.',
          'If thoughts arise, return gently to the music.',
          'Smile softly at the end.',
          'Stretch and resume your day mindfully.',
        ],
      },
    ],
  },
  {
    id: 'stressed',
    label: 'Stressed',
    emoji: '😫',
    color: 'from-rose-500 to-pink-500',
    gradient: 'from-rose-50 via-pink-50 to-orange-50',
    info: 'Stress is your body’s response to demands that feel bigger than your current resources. Short-term stress can motivate you, but chronic stress drains mind and body.',
    whyItHappens: 'Too many tasks, deadlines, conflict, or lack of rest can overload your system. Stress hormones stay elevated when recovery time is missing.',
    bodySignals: ['Tension headaches', 'Irritability', 'Shallow breathing', 'Fatigue', 'Difficulty focusing'],
    solutions: [
      {
        id: 'stretching',
        title: 'Tension Release Stretch',
        description: 'Loosen the physical grip of stress on your body.',
        image: '/images/stretching.jpg',
        duration: '6 minutes',
        steps: [
          'Stand and inhale while reaching arms to the sky.',
          'Exhale and sweep arms down to your sides.',
          'Do gentle side bends left and right.',
          'Roll your neck slowly in half-circles.',
          'Stretch your chest by clasping hands behind your back.',
          'Finish by shaking out arms and legs.',
        ],
      },
      {
        id: 'breathing',
        title: 'Stress-Down Breath',
        description: 'Longer exhales signal safety to your brain.',
        image: '/images/breathing.jpg',
        duration: '4 minutes',
        steps: [
          'Inhale through your nose for 4 counts.',
          'Exhale through your mouth for 6–8 counts.',
          'Keep shoulders relaxed on every breath.',
          'Repeat for 8 cycles.',
          'Whisper “release” on each exhale.',
          'Check in: where did tension ease?',
        ],
      },
      {
        id: 'journaling',
        title: 'Brain Dump',
        description: 'Get stressors out of your head and onto paper.',
        image: '/images/journaling.jpg',
        duration: '7 minutes',
        steps: [
          'Set a 5-minute timer and write every worry.',
          'Do not organize — just dump everything out.',
          'Circle only 1–2 things you can influence today.',
          'Write one next tiny step for each circled item.',
          'Cross out what is not yours to control.',
          'Close with a breath and a short break.',
        ],
      },
    ],
  },
  {
    id: 'lonely',
    label: 'Lonely',
    emoji: '🥺',
    color: 'from-slate-500 to-blue-400',
    gradient: 'from-slate-50 via-blue-50 to-indigo-50',
    info: 'Loneliness is the ache of wanting meaningful connection. It is not only about being alone — you can feel lonely even around people if you feel unseen.',
    whyItHappens: 'Loneliness can grow after isolation, transitions, social rejection, or emotional distance. Humans need belonging, and this feeling signals that need.',
    bodySignals: ['Hollow feeling', 'Low motivation', 'Longing', 'Quiet sadness', 'Restlessness'],
    solutions: [
      {
        id: 'journaling',
        title: 'Connection Letter',
        description: 'Reconnect with yourself first, then others.',
        image: '/images/journaling.jpg',
        duration: '8 minutes',
        steps: [
          'Write about who you miss or want to feel close to.',
          'Describe the kind of connection you need.',
          'Draft a kind message you could send to someone.',
          'If ready, send a simple “thinking of you” text.',
          'Write one way you can be kind to yourself today.',
          'Remind yourself: needing connection is human.',
        ],
      },
      {
        id: 'walking',
        title: 'People & Nature Walk',
        description: 'Gentle exposure to the world can soften isolation.',
        image: '/images/walking.jpg',
        duration: '10–15 minutes',
        steps: [
          'Take a walk in a park, street, or shared space.',
          'Notice life around you — trees, sounds, people.',
          'Offer a small smile or nod if it feels safe.',
          'Focus on belonging to the wider world.',
          'If possible, call or voice-note a friend while walking.',
          'End by naming one moment of connection you felt.',
        ],
      },
      {
        id: 'tea',
        title: 'Self-Companionship Ritual',
        description: 'Practice being a warm friend to yourself.',
        image: '/images/tea.jpg',
        duration: '8 minutes',
        steps: [
          'Make a comforting drink as if for a dear friend.',
          'Sit somewhere cozy and treat this as quality time.',
          'Speak kindly to yourself out loud or silently.',
          'Recall one person who cares about you.',
          'Plan one small social action for this week.',
          'Finish with gratitude for your own company.',
        ],
      },
    ],
  },
  {
    id: 'excited',
    label: 'Excited',
    emoji: '🤩',
    color: 'from-fuchsia-500 to-pink-500',
    gradient: 'from-fuchsia-50 via-pink-50 to-rose-50',
    info: 'Excitement is high-energy anticipation and enthusiasm. It can feel amazing, but too much can tip into restlessness if not grounded.',
    whyItHappens: 'Excitement often appears before events, achievements, or new experiences. Dopamine rises as your brain anticipates reward.',
    bodySignals: ['Butterflies', 'Fast talking', 'High energy', 'Restless legs', 'Big smile'],
    solutions: [
      {
        id: 'breathing',
        title: 'Grounded Excitement Breath',
        description: 'Keep the joy while settling your nervous system.',
        image: '/images/breathing.jpg',
        duration: '3 minutes',
        steps: [
          'Place both feet firmly on the floor.',
          'Inhale for 4, exhale for 6.',
          'Smile while breathing — keep the positive energy.',
          'Feel excitement in your chest without rushing.',
          'Repeat for 6 breaths.',
          'Channel the energy into one focused action.',
        ],
      },
      {
        id: 'stretching',
        title: 'Energy Channel Stretch',
        description: 'Move excess energy through your body intentionally.',
        image: '/images/stretching.jpg',
        duration: '5 minutes',
        steps: [
          'Stand and reach arms high with a big inhale.',
          'Shake your hands and bounce lightly on your feet.',
          'Do 10 gentle arm circles.',
          'Stretch side to side with slow breaths.',
          'Pause and place a hand on your heart.',
          'Say: “I can enjoy this and stay steady.”',
        ],
      },
      {
        id: 'journaling',
        title: 'Excitement Plan',
        description: 'Turn buzzing energy into clear, joyful action.',
        image: '/images/journaling.jpg',
        duration: '6 minutes',
        steps: [
          'Write what you are excited about in one sentence.',
          'List 3 reasons this matters to you.',
          'Write one practical next step.',
          'Note one way to celebrate mindfully.',
          'Set a small reminder so excitement becomes action.',
          'Take one calm breath and begin when ready.',
        ],
      },
    ],
  },
];

export function getEmotionById(id: EmotionId): Emotion {
  return emotions.find((e) => e.id === id) ?? emotions[0];
}
