import { useEffect, useRef } from "react";

export default function BackgroundMusic({ section, started }) {
  const audioRef = useRef(null);
  const audioContext = useRef(null);
  const filterRef = useRef(null);

  // Initialize Audio Engine on first "Start"
  useEffect(() => {
    if (started && !audioContext.current) {
      audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
      const source = audioContext.current.createMediaElementSource(audioRef.current);
      filterRef.current = audioContext.current.createBiquadFilter();
      
      // Setup Cinematic Filter (Low Pass)
      filterRef.current.type = "lowpass";
      filterRef.current.frequency.value = 200; // Start muffled

      source.connect(filterRef.current);
      filterRef.current.connect(audioContext.current.destination);
    }
    
    if (started) {
      playBestPart();
    }
  }, [started]);

  const playBestPart = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // Start at the emotional peak (0:48 in your provided piano.mp3)
    audio.currentTime = 48; 
    audio.volume = 0;
    audio.play().catch(err => console.log("Waiting for user interaction..."));
    
    fadeIn(audio, 0.6);
  };

  // 🎚️ Advanced Scroll Effect: Frequency + Volume
  useEffect(() => {
    const handleScroll = () => {
      if (!filterRef.current || !audioRef.current) return;

      const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      
      // 1. Frequency: 200Hz (muffled) to 20000Hz (crisp/clear)
      const freq = 200 + (scrollPercent * 19800);
      filterRef.current.frequency.setTargetAtTime(freq, audioContext.current.currentTime, 0.1);

      // 2. Volume: 0.3 to 0.8
      const vol = 0.3 + (scrollPercent * 0.5);
      audioRef.current.volume = Math.min(vol, 0.8);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [started]);

  return (
    <audio 
      ref={audioRef} 
      src="/music/piano.mp3" 
      loop 
      preload="auto"
    />
  );
}

function fadeIn(audio, targetVolume) {
  let v = 0;
  const interval = setInterval(() => {
    v += 0.05;
    audio.volume = Math.min(v, targetVolume);
    if (v >= targetVolume) clearInterval(interval);
  }, 150);
}