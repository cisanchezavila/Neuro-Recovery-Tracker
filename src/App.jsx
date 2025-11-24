import React, { useEffect, useMemo, useState } from 'react';
import {
  Brain,
  Activity,
  Wind,
  Moon,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Settings,
  Thermometer,
  Zap,
  HeartPulse,
  Smile,
  Meh,
  Pill,
} from 'lucide-react';

const PHASES = [
  { id: 'acute', name: 'Acute Withdrawal', range: [0, 3], theme: 'Somatic Shock', description: 'Rapid THC clearance. Autonomic nervous system rebound.' },
  { id: 'peak', name: 'The Peak', range: [3, 7], theme: 'Maximum Intensity', description: 'Peak physical discomfort and craving intensity.' },
  { id: 'transition', name: 'The Transition', range: [7, 28], theme: 'Psychological Persistence', description: 'Physical symptoms fade; sleep and mood issues persist.' },
  { id: 'post_acute', name: 'Post-Acute', range: [28, 90], theme: 'Restoration', description: 'Cognitive repair and dopamine homeostasis.' },
  { id: 'maintenance', name: 'Maintenance', range: [90, 3650], theme: 'New Baseline', description: 'Long-term stability and growth.' },
];

const MILESTONES = [
  {
    id: 'n01',
    dayStart: 1,
    dayEnd: 3,
    title: 'The Autonomic Rebound',
    body: 'Your hypothalamus is struggling to regulate temperature without THC. Expect night sweats and chills.',
    type: 'symptom',
    category: 'general',
    icon: Thermometer,
  },
  {
    id: 'n01-adhd',
    dayStart: 1,
    dayEnd: 3,
    title: 'Motor-Driven Restlessness',
    body: 'ADHD Specific: You may feel an extreme, painful boredom and physical need to move. This is the hyperactivity rebound.',
    type: 'symptom',
    category: 'adhd',
    icon: Zap,
  },
  {
    id: 'med-concerta-acute',
    dayStart: 1,
    dayEnd: 5,
    title: 'Stimulant Overdrive',
    body: 'Medication Insight: Concerta is a stimulant. Combined with the natural "speeding up" of withdrawal, you may feel heart palpitations or extreme anxiety. This is interaction, not relapse.',
    type: 'warning',
    category: 'medication-stimulant',
    icon: Zap,
  },
  {
    id: 'n01-bpd',
    dayStart: 1,
    dayEnd: 3,
    title: 'Abandonment Sensitivity',
    body: 'BPD Specific: Anxiety may manifest as a fear of being alone or rejected. Use TIPP skills immediately.',
    type: 'symptom',
    category: 'bpd',
    icon: HeartPulse,
  },
  {
    id: 'p01',
    dayStart: 1,
    dayEnd: 2,
    title: 'Heart Rate Normalization',
    body: 'Your resting heart rate is dropping as the acute sympathetic stimulation of THC is removed.',
    type: 'reward',
    category: 'general',
    icon: Activity,
  },
  {
    id: 'med-risk-1',
    dayStart: 2,
    dayEnd: 5,
    title: 'CYP1A2 De-induction (Toxic Risk)',
    body: 'CRITICAL: Your liver enzymes are slowing down. If you take Clozapine or Olanzapine, levels in your blood can spike to toxic amounts rapidly.',
    type: 'warning',
    category: 'medication-risk',
    icon: AlertTriangle,
  },
  {
    id: 'med-bupropion',
    dayStart: 3,
    dayEnd: 10,
    title: 'The "Jitters" Amplification',
    body: 'Medication Insight: Bupropion can be stimulating. During peak withdrawal, this might manifest as increased irritability or shaking hands. Monitor your sleep hygiene closely.',
    type: 'symptom',
    category: 'medication-bupropion',
    icon: Activity,
  },
  {
    id: 'p03',
    dayStart: 5,
    dayEnd: 6,
    title: 'Sensory Awakening',
    body: 'Taste sensitivity begins to sharpen naturally, not driven by "munchies".',
    type: 'reward',
    category: 'general',
    icon: Smile,
  },
  {
    id: 'n03',
    dayStart: 3,
    dayEnd: 10,
    title: 'The Brain Fog',
    body: 'Cerebral blood flow in the prefrontal cortex is lagging. You may feel "stuck" or unable to plan complex tasks.',
    type: 'symptom',
    category: 'general',
    icon: Brain,
  },
  {
    id: 'p04',
    dayStart: 7,
    dayEnd: 10,
    title: 'The Cilia Purge',
    body: 'You might be coughing more. This is GOOD. Your bronchial cilia are "waking up" and sweeping out accumulated debris.',
    type: 'reward',
    category: 'general',
    icon: Wind,
  },
  {
    id: 'bpd-burst',
    dayStart: 7,
    dayEnd: 14,
    title: 'The Emotional Extinction Burst',
    body: 'BPD Specific: While physical symptoms fade, emotional pain peaks now. This is the "Extinction Burst". It is temporary.',
    type: 'symptom',
    category: 'bpd',
    icon: AlertTriangle,
  },
  {
    id: 'adhd-trough',
    dayStart: 10,
    dayEnd: 20,
    title: 'The Dopamine Trough',
    body: 'ADHD Specific: Your Concerta might feel ineffective right now. This is due to withdrawal fatigue and dopamine depletion, not tolerance. Do not increase dose without advice.',
    type: 'symptom',
    category: 'adhd',
    icon: Meh,
  },
  {
    id: 'rem-rebound',
    dayStart: 14,
    dayEnd: 21,
    title: 'REM Rebound Cinema',
    body: 'Your brain is catching up on lost REM sleep. Dreams will be vivid, bizarre, or intense. This is necessary for memory repair.',
    type: 'neutral',
    category: 'general',
    icon: Moon,
  },
  {
    id: 'p06',
    dayStart: 28,
    dayEnd: 35,
    title: 'CB1 Receptor Recovery',
    body: 'PET scans suggest your CB1 receptor density is returning to near-normal levels. Physical dependency is largely resolved.',
    type: 'reward',
    category: 'general',
    icon: CheckCircle2,
  },
  {
    id: 'adhd-clarity',
    dayStart: 30,
    dayEnd: 40,
    title: 'Symptom Clarity',
    body: 'ADHD Specific: Without the "haze", your natural distractibility is undeniable. Now is the best time to calibrate meds with your doctor.',
    type: 'neutral',
    category: 'adhd',
    icon: Brain,
  },
  {
    id: 'p08',
    dayStart: 60,
    dayEnd: 90,
    title: 'Dopamine Homeostasis',
    body: 'Natural pleasure response returns. Music sounds better, food tastes good, and motivation is internally generated.',
    type: 'reward',
    category: 'general',
    icon: Smile,
  },
];

const App = () => {
  const getInitialData = (key, fallback) => {
    const stored = localStorage.getItem('neuroData');
    if (!stored) return fallback;
    try {
      return JSON.parse(stored)[key] ?? fallback;
    } catch (error) {
      console.error('Failed to parse stored data', error);
      return fallback;
    }
  };

  const [view, setView] = useState(() => (getInitialData('quitDate') ? 'dashboard' : 'setup'));
  const [quitDate, setQuitDate] = useState(() => getInitialData('quitDate', ''));
  const [hasADHD, setHasADHD] = useState(() => getInitialData('hasADHD', false));
  const [hasBPD, setHasBPD] = useState(() => getInitialData('hasBPD', false));
  const [takingMeds, setTakingMeds] = useState(() => getInitialData('takingMeds', false));
  const [selectedMeds, setSelectedMeds] = useState(() => getInitialData('selectedMeds', {
    concerta: false,
    bupropion: false,
    paroxetine: false,
    clozapine: false,
    olanzapine: false,
  }));

  const [daysClean, setDaysClean] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(PHASES[0]);

  useEffect(() => {
    const dataToSave = { quitDate, hasADHD, hasBPD, takingMeds, selectedMeds };
    localStorage.setItem('neuroData', JSON.stringify(dataToSave));
  }, [quitDate, hasADHD, hasBPD, takingMeds, selectedMeds]);

  const calculateProgress = () => {
    if (!quitDate) return;
    const start = new Date(quitDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysClean(diffDays);

    const phase = PHASES.find((phaseOption) => diffDays >= phaseOption.range[0] && diffDays < phaseOption.range[1])
      || PHASES[PHASES.length - 1];
    setCurrentPhase(phase);
  };

  useEffect(() => {
    calculateProgress();
    const interval = setInterval(calculateProgress, 60000);
    return () => clearInterval(interval);
  }, [quitDate]);

  const handleStart = () => {
    if (quitDate) {
      calculateProgress();
      setView('dashboard');
    }
  };

  const relevantMilestones = useMemo(() => (
    MILESTONES.filter((milestone) => {
      if (milestone.category === 'general') return true;
      if (milestone.category === 'adhd' && hasADHD) return true;
      if (milestone.category === 'bpd' && hasBPD) return true;

      if (takingMeds) {
        if (milestone.category === 'medication-risk' && (selectedMeds.clozapine || selectedMeds.olanzapine)) return true;
        if (milestone.category === 'medication-stimulant' && selectedMeds.concerta) return true;
        if (milestone.category === 'medication-bupropion' && selectedMeds.bupropion) return true;
      }
      return false;
    }).sort((a, b) => a.dayStart - b.dayStart)
  ), [hasADHD, hasBPD, takingMeds, selectedMeds]);

  const activeMilestones = relevantMilestones.filter((milestone) => daysClean >= milestone.dayStart && daysClean <= milestone.dayEnd);
  const upcomingMilestones = relevantMilestones.filter((milestone) => daysClean < milestone.dayStart).slice(0, 3);
  const passedMilestones = relevantMilestones.filter((milestone) => daysClean > milestone.dayEnd).reverse().slice(0, 3);

  if (view === 'setup') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 p-6 font-sans flex items-center justify-center">
        <div className="max-w-lg w-full bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <Brain className="w-8 h-8 text-indigo-400" />
            <h1 className="text-2xl font-bold text-white">Neuro-Restoration Setup</h1>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">When was your last dose?</label>
              <input
                type="date"
                value={quitDate}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                onChange={(event) => setQuitDate(event.target.value)}
              />
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-medium text-slate-400">Neurodivergence & Factors</label>

              <button
                onClick={() => setHasADHD(!hasADHD)}
                className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${hasADHD ? 'bg-indigo-900/40 border-indigo-500 text-indigo-100' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
              >
                <span className="flex items-center gap-2"><Zap size={18} /> I have ADHD</span>
                {hasADHD && <CheckCircle2 size={18} />}
              </button>

              <button
                onClick={() => setHasBPD(!hasBPD)}
                className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${hasBPD ? 'bg-purple-900/40 border-purple-500 text-purple-100' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
              >
                <span className="flex items-center gap-2"><HeartPulse size={18} /> I have BPD</span>
                {hasBPD && <CheckCircle2 size={18} />}
              </button>

              <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                <div className="flex items-center justify-between mb-3">
                  <span className="flex items-center gap-2 text-slate-300"><Pill size={18} /> Taking Medication?</span>
                  <input
                    type="checkbox"
                    checked={takingMeds}
                    onChange={() => setTakingMeds(!takingMeds)}
                    className="w-5 h-5 rounded bg-slate-700 border-slate-600 text-indigo-500 focus:ring-indigo-500"
                  />
                </div>

                {takingMeds && (
                  <div className="pl-6 space-y-2 border-l-2 border-slate-700 pt-2 mt-2 text-sm">
                    <p className="text-xs text-slate-500 mb-2">Select your current medications:</p>

                    <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:bg-slate-700/50 p-1 rounded">
                      <input
                        type="checkbox"
                        checked={selectedMeds.concerta}
                        onChange={() => setSelectedMeds({ ...selectedMeds, concerta: !selectedMeds.concerta })}
                        className="rounded bg-slate-700 border-slate-600"
                      />
                      Concerta (Methylphenidate)
                    </label>

                    <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:bg-slate-700/50 p-1 rounded">
                      <input
                        type="checkbox"
                        checked={selectedMeds.bupropion}
                        onChange={() => setSelectedMeds({ ...selectedMeds, bupropion: !selectedMeds.bupropion })}
                        className="rounded bg-slate-700 border-slate-600"
                      />
                      Bupropion (Wellbutrin)
                    </label>

                    <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:bg-slate-700/50 p-1 rounded">
                      <input
                        type="checkbox"
                        checked={selectedMeds.paroxetine}
                        onChange={() => setSelectedMeds({ ...selectedMeds, paroxetine: !selectedMeds.paroxetine })}
                        className="rounded bg-slate-700 border-slate-600"
                      />
                      Paroxetine (Paxil)
                    </label>

                    <div className="border-t border-slate-700 my-2" />
                    <p className="text-[10px] text-slate-500 uppercase font-bold mt-2">High Risk Interactions</p>

                    <label className="flex items-center gap-2 text-slate-400 cursor-pointer hover:bg-slate-700/50 p-1 rounded">
                      <input
                        type="checkbox"
                        checked={selectedMeds.clozapine}
                        onChange={() => setSelectedMeds({ ...selectedMeds, clozapine: !selectedMeds.clozapine })}
                        className="rounded bg-slate-700 border-slate-600"
                      />
                      Clozapine / Olanzapine
                    </label>
                  </div>
                )}
              </div>
            </div>

            <button
              disabled={!quitDate}
              onClick={handleStart}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-900/20"
            >
              Start Tracking
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="text-indigo-400" />
            <span className="font-bold text-lg tracking-tight hidden sm:block">Neuro-Recovery</span>
          </div>
          <button onClick={() => setView('setup')} className="p-2 hover:bg-slate-800 rounded-full text-slate-400">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-8">
        <section className="text-center py-8">
          <div className="inline-block px-3 py-1 rounded-full bg-indigo-900/30 text-indigo-300 text-xs font-medium tracking-wider uppercase mb-3">
            Current Phase
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">{daysClean} Days Clean</h2>
          <h3 className="text-xl text-indigo-400 font-medium">{currentPhase.name}</h3>
          <p className="text-slate-400 mt-2 max-w-md mx-auto text-sm leading-relaxed">
            {currentPhase.description}
          </p>
        </section>

        {takingMeds && daysClean >= 2 && daysClean <= 5 && (selectedMeds.clozapine || selectedMeds.olanzapine) && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 flex gap-4 items-start animate-pulse">
            <AlertTriangle className="text-red-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-red-100">Urgent Medication Warning</h4>
              <p className="text-sm text-red-200/80 mt-1">
                You are in the <strong>CYP1A2 De-induction window</strong>. The removal of smoke means your liver is processing meds slower.
                Toxic levels of Clozapine/Olanzapine can build up rapidly. Watch for extreme sedation or tremors.
              </p>
            </div>
          </div>
        )}

        {takingMeds && daysClean <= 5 && (selectedMeds.concerta || selectedMeds.bupropion) && (
          <div className="bg-amber-900/20 border border-amber-500/50 rounded-xl p-4 flex gap-4 items-start">
            <Zap className="text-amber-500 shrink-0 mt-1" />
            <div>
              <h4 className="font-bold text-amber-100">Stimulant Caution</h4>
              <p className="text-sm text-amber-200/80 mt-1">
                You are taking stimulants (Concerta/Bupropion) while your body is naturally rebounding from cannabis.
                <strong>Expect higher heart rate and potential anxiety.</strong> This is a known interaction, not a sign you are "going crazy".
              </p>
            </div>
          </div>
        )}

        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-300 font-medium">
            <Activity size={18} />
            <h2>Happening Now</h2>
          </div>

          <div className="grid gap-4">
            {activeMilestones.length === 0 ? (
              <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl text-center text-slate-500">
                No major milestones specifically for today. Stay the course.
              </div>
            ) : (
              activeMilestones.map((milestone) => (
                <MilestoneCard key={milestone.id} data={milestone} status="active" />
              ))
            )}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-400 font-medium text-sm">
            <Clock size={16} />
            <h2>Coming Soon</h2>
          </div>
          <div className="space-y-3 opacity-70">
            {upcomingMilestones.map((milestone) => (
              <MilestoneCard key={milestone.id} data={milestone} status="future" />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-500 font-medium text-sm">
            <CheckCircle2 size={16} />
            <h2>Completed Milestones</h2>
          </div>
          <div className="space-y-3 opacity-50 grayscale">
            {passedMilestones.map((milestone) => (
              <MilestoneCard key={milestone.id} data={milestone} status="past" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

const MilestoneCard = ({ data, status }) => {
  const Icon = data.icon;

  let containerClass = 'p-5 rounded-xl border transition-all relative overflow-hidden ';
  if (status === 'active') {
    if (data.type === 'reward') containerClass += 'bg-emerald-950/40 border-emerald-500/50 shadow-lg shadow-emerald-900/10';
    else if (data.type === 'symptom') containerClass += 'bg-rose-950/40 border-rose-500/50 shadow-lg shadow-rose-900/10';
    else if (data.type === 'warning') containerClass += 'bg-amber-950/40 border-amber-500/50 shadow-lg shadow-amber-900/10';
    else containerClass += 'bg-slate-800 border-slate-600 shadow-lg';
  } else {
    containerClass += 'bg-slate-900 border-slate-800';
  }

  const categoryClass = data.category === 'adhd'
    ? 'bg-indigo-500/20 text-indigo-300'
    : data.category === 'bpd'
      ? 'bg-purple-500/20 text-purple-300'
      : data.category.includes('medication')
        ? 'bg-amber-500/20 text-amber-300'
        : 'bg-slate-700 text-slate-300';

  const iconWrapperClass = data.type === 'reward'
    ? 'bg-emerald-500/10 text-emerald-400'
    : data.type === 'symptom'
      ? 'bg-rose-500/10 text-rose-400'
      : data.type === 'warning'
        ? 'bg-amber-500/10 text-amber-400'
        : 'bg-slate-700/50 text-slate-400';

  return (
    <div className={containerClass}>
      <div className="flex justify-between items-start mb-2">
        <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold ${categoryClass}`}>
          {data.category === 'general'
            ? 'Biology'
            : data.category.includes('medication')
              ? 'Medication Interaction'
              : data.category.toUpperCase()}
        </div>
        <span className="text-xs text-slate-500 font-mono">Day {data.dayStart}-{data.dayEnd}</span>
      </div>

      <div className="flex gap-4">
        <div className={`p-2 rounded-lg h-fit shrink-0 ${iconWrapperClass}`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className={`font-bold text-lg ${status === 'active' ? 'text-white' : 'text-slate-400'}`}>
            {data.title}
          </h3>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed">
            {data.body}
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
