import { useEffect, useRef } from "react";

export default function CinematicMusic({ section }) {
  const storyRef = useRef(null);
  const letterRef = useRef(null);

  useEffect(() => {
    const story = storyRef.current;
    const letter = letterRef.current;

    // Initial states
    story.volume = 0;
    letter.volume = 0;

    if (section === "story") {
      letter.pause();
      story.currentTime = 0;
      story.play();

      fadeIn(story, 0.5);
    }

    if (section === "letter") {
      story.pause();
      letter.currentTime = 50; // 🎯 trim to emotional core
      letter.play();

      fadeIn(letter, 0.6);
    }
  }, [section]);

  return (
    <>
      <audio ref={storyRef} src="/music/story.mp3" loop />
      <audio ref={letterRef} src="/music/letter.mp3" loop />
    </>
  );
}

useEffect(() => {
  const handleScroll = () => {
    const progress =
      window.scrollY /
      (document.body.scrollHeight - window.innerHeight);

    const active =
      section === "story"
        ? storyRef.current
        : letterRef.current;

    if (active) {
      active.volume = Math.min(
        0.7,
        0.2 + progress * 0.7
      );
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, [section]);
