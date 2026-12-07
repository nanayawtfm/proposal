import { useState } from "react";
import { motion } from "framer-motion";
import { config } from "./data/config";

const confettiColors = ["#ff4d7e", "#ffc861", "#b58cff", "#79d7c4"];

const confetti = Array.from({ length: 36 }, (_, index) => ({
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 2}s`,
  duration: `${2.5 + Math.random() * 2}s`,
  color: confettiColors[index % confettiColors.length],
}));

export default function YesScreen() {
  const [video] = useState(
    () => config.yesVideos[Math.floor(Math.random() * config.yesVideos.length)],
  );
  const whatsappUrl = new URL(`https://wa.me/${config.whatsappNumber}`);
  whatsappUrl.searchParams.set("text", "I said yes! 💖");

  return (
    <>
      <div className="confetti" aria-hidden="true">
        {confetti.map((piece, index) => (
          <span
            key={index}
            className="confetti-piece"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              backgroundColor: piece.color,
            }}
          />
        ))}
      </div>

      <motion.section
        className="card yes-card"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>{config.yesTitle}</h1>
        <p className="yes-message">You just made me the happiest person 💖</p>

        <div className="yes-media">
          <figure className="yes-photo">
            <img src={config.yesPhoto} alt="A photo of us" />
          </figure>

          <figure className="yes-video">
            <video
              src={video}
              aria-label="A video of us"
              autoPlay
              loop
              muted
              playsInline
              controls
              preload="metadata"
            />
            <figcaption>A little moment together</figcaption>
          </figure>
        </div>

        <p className="whatsapp-prompt">Tap below to send me your answer.</p>
        <a
          className="whatsapp-cta"
          href={whatsappUrl.toString()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Send your answer on WhatsApp 💬
        </a>
      </motion.section>
    </>
  );
}
