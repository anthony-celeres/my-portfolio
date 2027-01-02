import { useMemo, useState } from 'react';
import {
  DEFAULT_BUILD_ANSWERS,
  resolveBuildPlan,
  type BuildAnswers,
} from './data/portfolio';
import { IntroGate } from './components/IntroGate';
import { StudioNav } from './components/StudioNav';
import { HeroStage } from './components/HeroStage';
import { ManifestoScene } from './components/ManifestoScene';
import { AboutStudioPass } from './components/AboutStudioPass';
import { ProjectVault } from './components/ProjectVault';
import { FourHats } from './components/FourHats';
import { MethodTrack } from './components/MethodTrack';
import { CapabilitiesAccordion } from './components/CapabilitiesAccordion';
import { BuildFinder } from './components/BuildFinder';
import { ProofReceipts } from './components/ProofReceipts';
import { RedDoorFinale } from './components/RedDoorFinale';
import { StudioFooter } from './components/StudioFooter';
import { VinylPlayer } from './components/VinylPlayer';
import { CustomCursor } from './components/CustomCursor';
import { RedThread } from './components/RedThread';

export default function App() {
  const [gateOpen, setGateOpen] = useState(true);
  const [xrayMode, setXrayMode] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [buildAnswers, setBuildAnswers] = useState<BuildAnswers>(DEFAULT_BUILD_ANSWERS);

  const buildPlan = useMemo(() => resolveBuildPlan(buildAnswers), [buildAnswers]);

  const handleEnter = () => {
    setSoundOn(true);
    setGateOpen(false);
  };

  const rootClass = [
    'ac-studio',
    xrayMode ? 'ac-xray' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClass}>
      <IntroGate
        open={gateOpen}
        onEnter={handleEnter}
        onStartAudio={() => setSoundOn(true)}
      />

      <StudioNav
        xrayMode={xrayMode}
        soundOn={soundOn}
        onToggleXray={() => setXrayMode((prev) => !prev)}
        onToggleSound={() => setSoundOn((prev) => !prev)}
      />

      <RedThread />

      <main>
        <HeroStage />
        <ManifestoScene />
        <AboutStudioPass />
        <ProjectVault />
        <FourHats />
        <MethodTrack />
        <CapabilitiesAccordion />
        <BuildFinder
          answers={buildAnswers}
          plan={buildPlan}
          onChange={setBuildAnswers}
        />
        <ProofReceipts />
        <RedDoorFinale plan={buildPlan} />
      </main>

      <StudioFooter
        onReplayIntro={() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setGateOpen(true);
        }}
      />

      <VinylPlayer
        playing={soundOn}
        onTogglePlay={() => setSoundOn((prev) => !prev)}
      />

      <CustomCursor disabled={false} />
    </div>
  );
}
