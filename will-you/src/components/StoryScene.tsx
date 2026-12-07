import { useState } from "react";
import { motion } from "framer-motion";
import { type Scene, config } from "./data/config";


type Props = {
  scene: Scene;
  index: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
};


function withName(text: string) {
  const parts = text.split("{her}");
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <em>{config.herName}</em>}
    </span>
  ));
}

export default function StoryScene({ scene, index, total, onNext, onBack }: Props) {
  const isLast = index === total - 1;
  const firstVideo = Math.floor((index * config.yesVideos.length) / total);
  const endVideo = Math.floor(((index + 1) * config.yesVideos.length) / total);
  const sceneVideos = config.yesVideos.slice(firstVideo, endVideo);
  const [videoIndex, setVideoIndex] = useState(0);

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {scene.photo && (
        <motion.figure
          className="polaroid"
          initial={{ rotate: 0, opacity: 0, y: 10 }}
          animate={{ rotate: index % 2 ? 2 : -2, opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={scene.photo} alt="" />
        </motion.figure>
      )}

      {sceneVideos.length > 0 && (
        <figure
          className="story-video"
          style={{ rotate: index % 2 === 0 ? "-2deg" : "2deg" }}
        >
          <video
            key={sceneVideos[videoIndex]}
            src={sceneVideos[videoIndex]}
            aria-label={`Story video ${videoIndex + 1} of ${sceneVideos.length}`}
            autoPlay
            muted
            playsInline
            controls
            preload="metadata"
            onEnded={() => setVideoIndex((current) => (current + 1) % sceneVideos.length)}
          />
          <figcaption>
            Video {videoIndex + 1} of {sceneVideos.length}
          </figcaption>
        </figure>
      )}

      <h1>{withName(scene.title)}</h1>
      <p>{withName(scene.text)}</p>

      <div className="spacer" />

      <nav className="nav">
        <button
          className="back"
          onClick={onBack}
          style={{ visibility: index === 0 ? "hidden" : "visible" }}
        >
          ← Back
        </button>
        <div className="dots" aria-label={`Part ${index + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i === index ? "on" : ""} />
          ))}
        </div>
        <button className="next" onClick={onNext}>
          {isLast ? "Show me 💌" : "Next →"}
        </button>
      </nav>
    </motion.div>
  );
}