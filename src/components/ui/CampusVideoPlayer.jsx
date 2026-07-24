import { useRef, useEffect, useState } from 'react';
import { campusVideo } from '../../data/imageAssets';

export default function CampusVideoPlayer({ className = '' }) {
  const videoRef = useRef(null);
  const [clipIndex, setClipIndex] = useState(0);
  const clips = campusVideo.clips;
  const currentClip = clips[clipIndex];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = () => {
      video.play().catch(() => {});
    };

    playVideo();
    video.addEventListener('canplay', playVideo);
    video.addEventListener('loadeddata', playVideo);

    return () => {
      video.removeEventListener('canplay', playVideo);
      video.removeEventListener('loadeddata', playVideo);
    };
  }, [clipIndex]);

  const handleEnded = () => {
    setClipIndex((prev) => (prev + 1) % clips.length);
  };

  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-2xl ${className}`}>
      <video
        ref={videoRef}
        key={clipIndex}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster={campusVideo.poster}
        onEnded={handleEnded}
        className="h-full min-h-[280px] w-full object-cover sm:min-h-[360px] lg:min-h-[420px]"
        aria-label={`Vidya Bharati Institute — ${currentClip.label}`}
      >
        <source src={currentClip.src} type="video/mp4" />
        Your browser does not support video playback.
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/10" />
      <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/50 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md">
        <span className="text-accent-light">VBHI</span> {currentClip.label}
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full border border-red-400/30 bg-red-600/90 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg">
        <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
        CAMPUS LIFE
      </div>
      <div className="absolute bottom-4 right-4 flex gap-1.5">
        {clips.map((clip, i) => (
          <span
            key={clip.src}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === clipIndex ? 'w-5 bg-accent-light' : 'w-1.5 bg-white/40'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}
