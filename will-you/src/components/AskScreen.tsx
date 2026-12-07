import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { config } from "./data/config";

type Props = { onYes: () => void };

export default function AskScreen({ onYes }: Props) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);

  const [tries, setTries] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);

  const yesScale = Math.min(1 + tries * 0.12, 1.8);
  const noText = config.noTexts[Math.min(tries, config.noTexts.length - 1)];

  // move "No" to a random spot inside the zone that doesn't cover "Yes"
  const dodge = () => {
    const zone = zoneRef.current;
    const yes = yesRef.current;
    const no = noRef.current;
    if (!zone || !yes || !no) return;

    const z = zone.getBoundingClientRect();
    const y = yes.getBoundingClientRect();
    const n = no.getBoundingClientRect();

    const maxX = Math.max(0, z.width - n.width);
    const maxY = Math.max(0, z.height - n.height);

    const pad = 12;
    const yesLeft = y.left - z.left - pad;
    const yesRight = y.right - z.left + pad;
    const yesTop = y.top - z.top - pad;
    const yesBottom = y.bottom - z.top + pad;

    let x = 0;
    let top = 0;
    for (let i = 0; i < 40; i++) {
      x = Math.random() * maxX;
      top = Math.random() * maxY;
      const overlaps =
        x < yesRight && x + n.width > yesLeft && top < yesBottom && top + n.height > yesTop;
      if (!overlaps) break;
    }

    setNoPos({ x, y: top });
    setTries((t) => t + 1);
  };

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="kicker">{config.herName},</p>
      <h1>{config.question}</h1>

      <div className="ask-zone" ref={zoneRef}>
        <motion.button
          ref={yesRef}
          className="btn-yes"
          style={{ x: "-50%" }}
          animate={{ scale: [yesScale, yesScale * 1.06, yesScale] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          onClick={onYes}
        >
          Yes 💖
        </motion.button>

        <button
          ref={noRef}
          className={`btn-no ${noPos ? "moved" : ""}`}
          style={noPos ? { left: noPos.x, top: noPos.y } : undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
          onPointerDown={dodge}
          onClick={dodge}
        >
          {noText}
        </button>
      </div>

      <p className="note">
        {tries >= 5 && "Real talk: no pressure at all. You can always just tell me in person."}
      </p>
    </motion.div>
  );
}