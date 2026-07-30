import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Heart,
  Home,
  Sparkles,
} from 'lucide-react';
import {
  emotions,
  getEmotionById,
  type EmotionId,
} from './data/emotions';

type Screen = 'welcome' | 'mood' | 'info' | 'solution' | 'thanks';

const floatingEmojis = [
  { emoji: '😊', x: '8%', y: '18%', delay: 0 },
  { emoji: '😠', x: '78%', y: '14%', delay: 0.2 },
  { emoji: '😢', x: '14%', y: '72%', delay: 0.4 },
  { emoji: '😌', x: '82%', y: '68%', delay: 0.1 },
  { emoji: '🤩', x: '50%', y: '10%', delay: 0.3 },
  { emoji: '🥺', x: '88%', y: '40%', delay: 0.5 },
  { emoji: '😰', x: '6%', y: '44%', delay: 0.15 },
  { emoji: '✨', x: '46%', y: '82%', delay: 0.25 },
];

const pageVariants = {
  initial: { opacity: 0, y: 24, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -18, scale: 0.98 },
};

function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [selectedMood, setSelectedMood] = useState<EmotionId | null>(null);
  const [currentSolutionId, setCurrentSolutionId] = useState<string | null>(null);
  const [usedSolutionIds, setUsedSolutionIds] = useState<string[]>([]);
  const [stepDone, setStepDone] = useState(false);
  const [welcomeProgress, setWelcomeProgress] = useState(0);

  const emotion = useMemo(
    () => (selectedMood ? getEmotionById(selectedMood) : null),
    [selectedMood],
  );

  const currentSolution = useMemo(() => {
    if (!emotion || !currentSolutionId) return null;
    return emotion.solutions.find((s) => s.id === currentSolutionId) ?? null;
  }, [emotion, currentSolutionId]);

  const remainingSolutions = useMemo(() => {
    if (!emotion) return [];
    return emotion.solutions.filter((s) => !usedSolutionIds.includes(s.id));
  }, [emotion, usedSolutionIds]);

  const resetToHome = useCallback(() => {
    setScreen('welcome');
    setSelectedMood(null);
    setCurrentSolutionId(null);
    setUsedSolutionIds([]);
    setStepDone(false);
    setWelcomeProgress(0);
  }, []);

  useEffect(() => {
    if (screen !== 'welcome') return;

    setWelcomeProgress(0);
    const started = Date.now();
    const duration = 30000;

    const tick = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - started) / duration) * 100);
      setWelcomeProgress(pct);
      if (pct >= 100) {
        window.clearInterval(tick);
        setScreen('mood');
      }
    }, 100);

    return () => window.clearInterval(tick);
  }, [screen]);

  const handleMoodSelect = (id: EmotionId) => {
    setSelectedMood(id);
    setCurrentSolutionId(null);
    setUsedSolutionIds([]);
    setStepDone(false);
    setScreen('info');
  };

  const startSolutionFlow = () => {
    if (!emotion) return;
    setCurrentSolutionId(emotion.solutions[0].id);
    setUsedSolutionIds([]);
    setStepDone(false);
    setScreen('solution');
  };

  const completeSolution = () => {
    if (!currentSolutionId) return;
    setUsedSolutionIds((prev) =>
      prev.includes(currentSolutionId) ? prev : [...prev, currentSolutionId],
    );
    setStepDone(true);
  };

  const tryAnotherSolution = () => {
    if (!emotion) return;
    const next = emotion.solutions.find(
      (s) => !usedSolutionIds.includes(s.id) && s.id !== currentSolutionId,
    );
    if (!next) {
      setScreen('thanks');
      return;
    }
    setCurrentSolutionId(next.id);
    setStepDone(false);
  };

  const goToThanks = () => setScreen('thanks');

  useEffect(() => {
    if (screen !== 'thanks') return;
    const t = window.setTimeout(resetToHome, 6000);
    return () => window.clearTimeout(t);
  }, [screen, resetToHome]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-violet-100 via-fuchsia-50 to-sky-100">
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-purple-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-pink-300/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-200/30 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 py-6 sm:px-6">
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-300/50">
              <Heart className="h-5 w-5 fill-white/30" />
            </div>
            <div>
              <p className="text-sm font-semibold text-violet-900">Emotion Controller</p>
              <p className="text-xs text-violet-500">Calm your mind, one feeling at a time</p>
            </div>
          </div>
          {screen !== 'welcome' && (
            <button
              type="button"
              onClick={resetToHome}
              className="rounded-full bg-white/70 p-2 text-violet-600 shadow-sm transition hover:bg-white"
              aria-label="Home"
            >
              <Home className="h-4 w-4" />
            </button>
          )}
        </header>

        <main className="flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            {screen === 'welcome' && (
              <motion.section
                key="welcome"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-3xl bg-cover bg-center px-6 py-10 text-center shadow-xl shadow-violet-200/50"
                style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
              >
                <div className="absolute inset-0 bg-white/45 backdrop-blur-[2px]" />

                {floatingEmojis.map((item) => (
                  <motion.span
                    key={`${item.emoji}-${item.x}`}
                    className="pointer-events-none absolute text-3xl sm:text-4xl"
                    style={{ left: item.x, top: item.y }}
                    animate={{ y: [0, -12, 0], rotate: [0, 8, -8, 0] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      delay: item.delay,
                      ease: 'easeInOut',
                    }}
                  >
                    {item.emoji}
                  </motion.span>
                ))}

                <div className="relative z-10 mx-auto max-w-sm">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/80 text-4xl shadow-lg"
                  >
                    👋
                  </motion.div>

                  <h1 className="text-3xl font-bold leading-tight text-violet-950 sm:text-4xl">
                    Hey... Hi! New Friend.
                  </h1>
                  <p className="mt-4 text-lg font-medium text-violet-800/90 sm:text-xl">
                    What&apos;s your mood now?
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-3xl">
                    {['😊', '😠', '😢', '😌'].map((e, i) => (
                      <motion.span
                        key={e}
                        className="rounded-2xl bg-white/70 px-3 py-2 shadow-md"
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                      >
                        {e}
                      </motion.span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setScreen('mood')}
                    className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-400/40 transition hover:scale-[1.03] active:scale-[0.98]"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <div className="mx-auto mt-6 w-48">
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-[width] duration-100"
                        style={{ width: `${welcomeProgress}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs text-violet-700/80">
                      Continues automatically in{' '}
                      {Math.max(0, Math.ceil((30 * (100 - welcomeProgress)) / 100))}s
                    </p>
                  </div>
                </div>
              </motion.section>
            )}

            {screen === 'mood' && (
              <motion.section
                key="mood"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="flex flex-1 flex-col rounded-3xl bg-white/70 p-6 shadow-xl shadow-violet-200/40 backdrop-blur"
              >
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h2 className="text-2xl font-bold text-violet-950">What&apos;s your current mood?</h2>
                  <p className="mt-2 text-sm text-violet-600/80">
                    Tap one feeling below — we&apos;ll guide you gently from there.
                  </p>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  {emotions.map((item, index) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.04 }}
                      onClick={() => handleMoodSelect(item.id)}
                      className={`group rounded-2xl bg-gradient-to-br ${item.gradient} p-4 text-left shadow-sm ring-1 ring-violet-100 transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98]`}
                    >
                      <span className="text-3xl">{item.emoji}</span>
                      <p className="mt-2 font-semibold text-violet-950">{item.label}</p>
                      <p className="mt-1 text-xs text-violet-700/70">Tap to explore</p>
                    </motion.button>
                  ))}
                </div>
              </motion.section>
            )}

            {screen === 'info' && emotion && (
              <motion.section
                key="info"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="flex flex-1 flex-col overflow-hidden rounded-3xl bg-white/80 shadow-xl shadow-violet-200/40 backdrop-blur"
              >
                <div className={`bg-gradient-to-r ${emotion.color} px-6 py-6 text-white`}>
                  <div className="flex items-center gap-3">
                    <span className="text-5xl drop-shadow">{emotion.emoji}</span>
                    <div>
                      <p className="text-sm text-white/80">You selected</p>
                      <h2 className="text-3xl font-bold">{emotion.label}</h2>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-violet-500">
                      About this emotion
                    </h3>
                    <p className="mt-2 leading-relaxed text-violet-950/90">{emotion.info}</p>
                  </div>

                  <div className="rounded-2xl bg-violet-50/80 p-4">
                    <h3 className="font-semibold text-violet-900">Why it happens</h3>
                    <p className="mt-2 text-sm leading-relaxed text-violet-800/90">
                      {emotion.whyItHappens}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-violet-900">Body signals</h3>
                    <ul className="mt-2 space-y-2">
                      {emotion.bodySignals.map((signal) => (
                        <li
                          key={signal}
                          className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm text-violet-800 shadow-sm ring-1 ring-violet-100"
                        >
                          <span className="h-2 w-2 rounded-full bg-violet-400" />
                          {signal}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-dashed border-violet-200 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4">
                    <div className="mb-2 flex items-center gap-2 text-violet-700">
                      <ChevronDown className="h-4 w-4 animate-bounce" />
                      <span className="text-sm font-medium">
                        Helpful solutions for {emotion.label.toLowerCase()}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {emotion.solutions.map((sol) => (
                        <li key={sol.id} className="flex items-start gap-3 rounded-xl bg-white/80 p-3">
                          <img
                            src={sol.image}
                            alt={sol.title}
                            className="h-12 w-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-violet-950">{sol.title}</p>
                            <p className="text-xs text-violet-600/80">{sol.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="sticky bottom-0 -mx-6 border-t border-violet-100 bg-white/95 px-6 py-4 backdrop-blur">
                    <p className="mb-3 text-center text-base font-semibold text-violet-900">
                      Do you want to calm your mind?
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={startSolutionFlow}
                        className="rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3 font-semibold text-white shadow-md shadow-violet-300/40 transition hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={goToThanks}
                        className="rounded-2xl bg-violet-100 px-4 py-3 font-semibold text-violet-700 transition hover:bg-violet-200 active:scale-[0.98]"
                      >
                        No
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {screen === 'solution' && emotion && currentSolution && (
              <motion.section
                key={`solution-${currentSolution.id}`}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="flex flex-1 flex-col overflow-hidden rounded-3xl bg-white/85 shadow-xl shadow-violet-200/40 backdrop-blur"
              >
                <div className="px-6 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-violet-500">
                    Suggested for {emotion.label}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-violet-950">{currentSolution.title}</h2>
                  <p className="mt-2 text-sm text-violet-700/90">{currentSolution.description}</p>
                  <p className="mt-2 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-medium text-violet-700">
                    {currentSolution.duration}
                  </p>
                </div>

                <div className="mt-4 flex-1 overflow-y-auto px-6 pb-6">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={currentSolution.image}
                      alt={currentSolution.title}
                      className="h-52 w-full object-cover"
                    />
                    {currentSolution.id === 'breathing' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-violet-950/20">
                        <div className="breathing-circle flex h-24 w-24 items-center justify-center rounded-full bg-white/80 text-center text-xs font-semibold text-violet-700 shadow-lg">
                          Breathe
                          <br />
                          with me
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="mt-5 font-semibold text-violet-900">Step-by-step guide</h3>
                  <ol className="mt-3 space-y-3">
                    {currentSolution.steps.map((step, i) => (
                      <li key={step} className="flex gap-3 rounded-2xl bg-violet-50/80 p-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                          {i + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-violet-900/90">{step}</p>
                      </li>
                    ))}
                  </ol>

                  {!stepDone ? (
                    <button
                      type="button"
                      onClick={completeSolution}
                      className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 py-3.5 font-semibold text-white shadow-md shadow-violet-300/40 transition hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <CheckCircle2 className="h-5 w-5" />
                      I completed this exercise
                    </button>
                  ) : (
                    <div className="mt-6 space-y-3 rounded-2xl border border-violet-100 bg-white p-4 shadow-sm">
                      <p className="text-center font-semibold text-violet-900">
                        How is your mind feeling now?
                      </p>
                      <button
                        type="button"
                        onClick={goToThanks}
                        className="w-full rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 px-4 py-3 font-semibold text-white shadow-md transition hover:scale-[1.01] active:scale-[0.99]"
                      >
                        I feel calmer ✨
                      </button>
                      <button
                        type="button"
                        onClick={tryAnotherSolution}
                        className="w-full rounded-2xl bg-violet-100 px-4 py-3 font-semibold text-violet-700 transition hover:bg-violet-200 active:scale-[0.99]"
                      >
                        Still not calm — try another solution
                      </button>
                    </div>
                  )}

                  <p className="mt-4 text-center text-xs text-violet-500">
                    {stepDone
                      ? `${remainingSolutions.length} more solution${remainingSolutions.length === 1 ? '' : 's'} available`
                      : `Solution ${usedSolutionIds.length + 1} of ${emotion.solutions.length}`}
                  </p>
                </div>
              </motion.section>
            )}

            {screen === 'thanks' && (
              <motion.section
                key="thanks"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.35 }}
                className="flex flex-1 flex-col items-center justify-center rounded-3xl bg-white/80 px-8 py-12 text-center shadow-xl shadow-violet-200/40 backdrop-blur"
              >
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 12 }}
                  className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-5xl shadow-lg shadow-teal-300/50"
                >
                  💜
                </motion.div>
                <h2 className="text-2xl font-bold text-violet-950 sm:text-3xl">
                  Thank you for using our app
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-violet-700">
                  We hope your mind is calm now. Remember — every emotion is welcome, and you can
                  return anytime you need support.
                </p>
                <button
                  type="button"
                  onClick={resetToHome}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-violet-300/40 transition hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Home className="h-4 w-4" />
                  Return to Home
                </button>
                <p className="mt-4 text-xs text-violet-500">Returning automatically in a few seconds…</p>
              </motion.section>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
