import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import FloatingHearts from "./components/FloatingHearts";
import AskScreen from "./components/AskScreen";
import StoryScene from "./components/StoryScene";
import YesScreen from "./components/YesScreen";
import { config } from "./components/data/config";


type Stage = "story" | "ask" | "yes";

export default function App() {
  const [stage, setStage] = useState<Stage>("story");
  const [step, setStep] = useState(0);
  const total = config.scenes.length;

  useEffect(() => {
    new Image().src = config.yesPhoto;
  }, []);

  const next = () => (step < total - 1 ? setStep(step + 1) : setStage("ask"));
  const back = () => setStep((s) => Math.max(0, s - 1));

  return (
    <>
      <FloatingHearts />
      <main className="stage">
        <AnimatePresence mode="wait">
          {stage === "story" && (
            <StoryScene
              key={`scene-${step}`}
              scene={config.scenes[step]}
              index={step}
              total={total}
              onNext={next}
              onBack={back}
            />
          )}

          {stage === "ask" && <AskScreen key="ask" onYes={() => setStage("yes")} />}

          {stage === "yes" && <YesScreen key="yes" />}
        </AnimatePresence>
      </main>
    </>
  );
}