import { useEffect, useState } from "react";
import { getSoundState, playSound, setSoundEnabled, subscribeSound, unlockSound } from "../audio/sounds";
import { profile } from "../data/content";

export default function Nav() {
  const [sound, setSound] = useState(getSoundState);

  useEffect(() => subscribeSound(setSound), []);

  const toggleSound = () => {
    unlockSound();
    const next = !sound.enabled;
    setSoundEnabled(next);
    if (next) playSound("resume");
  };

  return (
    <>
      <button
        className="sound-toggle"
        type="button"
        aria-pressed={sound.enabled}
        onClick={toggleSound}
      >
        {sound.enabled ? "Sound on" : "Sound off"}
      </button>
      <div className="corner-links">
        <a
          className="btn btn-ghost"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          data-sound="github"
        >
          GitHub
        </a>
        <a className="btn btn-solid" href={profile.resume} download data-sound="resume">
          Resume
        </a>
      </div>
    </>
  );
}
