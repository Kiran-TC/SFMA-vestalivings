import video from "../assets/VESTA.mp4";
import { useEffect, useRef } from "react";

export default function GetQuote() {
  const videoRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        entry.isIntersecting ? videoRef.current.play() : videoRef.current.pause();
      },
      { threshold: 0.5 }
    );

    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="quote-section">
      <div className="quote-grid">
        
        <div className="quote-form">
          <h2>Get Quote</h2>
          <input placeholder="Name" />
          <input placeholder="Email" />
          <input placeholder="Phone" />
          <textarea placeholder="Message"></textarea>
          <button>Send</button>
        </div>

        <div className="quote-video">
          <video ref={videoRef} src={video} muted playsInline />
        </div>

      </div>
    </section>
  );
}

