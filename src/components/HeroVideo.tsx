import React, { useRef, useState } from 'react';
import './HeroVideo.css';

const SCHOOL_LINE1 = "Lord Venkateswara";
const SCHOOL_LINE2 = "Matric Hr. Sec. School";
const SCHOOL_QUOTE = "\u201cEducation is the architecture of the soul \u2014 building minds that shape tomorrow.\u201d";
const CTA_TEXT = "Explore Our Legacy";

const HeroVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showOverlay, setShowOverlay] = useState(false);

  const handleVideoEnded = () => {
    setShowOverlay(true);
  };

  return (
    <section className="hero-video-section">
      <video
        ref={videoRef}
        className="hero-video"
        src="/hero_.mp4"
        poster="/hero_1stframe.jpg"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        preload="auto"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <div className={`hero-overlay${showOverlay ? ' show' : ''}`}>
        <div className="hero-text-block">
          <h1 className="hero-title-line1">{SCHOOL_LINE1}</h1>
          <h1 className="hero-title-line2">{SCHOOL_LINE2}</h1>
          <p className="hero-quote">{SCHOOL_QUOTE}</p>
          <a href="#about" className="hero-cta">{CTA_TEXT}</a>
        </div>
      </div>
    </section>
  );
};

export default HeroVideo;
