import { useEffect, useMemo, useRef, useState } from 'react';
import { stories, type Story } from './stories';

const placeholderAudioPath = '/audio/our-story-placeholder.mp3';

function App() {
  const availableStory = useMemo(
    () => stories.find((story) => story.status === 'Available')!,
    [],
  );
  const [selectedStory, setSelectedStory] = useState<Story>(availableStory);
  const [progress, setProgress] = useState(0);
  const [visibleScenes, setVisibleScenes] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleScenes((current) => {
          const next = new Set(current);
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              next.add(Number((entry.target as HTMLElement).dataset.sceneIndex));
            }
          });
          return next;
        });
      },
      { threshold: 0.25 },
    );

    document.querySelectorAll<HTMLElement>('[data-scene-index]').forEach((scene) => {
      observer.observe(scene);
    });

    return () => observer.disconnect();
  }, [selectedStory]);

  const openStory = (story: Story) => {
    if (story.status !== 'Available') {
      return;
    }

    setSelectedStory(story);
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <Hero story={selectedStory} />
      <Archive selectedStory={selectedStory} onSelectStory={openStory} />
      <StorySection
        story={selectedStory}
        visibleScenes={visibleScenes}
        onTomorrowClick={() => setIsModalOpen(true)}
      />
      <MusicDock />
      {isModalOpen && <TomorrowModal onClose={() => setIsModalOpen(false)} />}
    </main>
  );
}

function Hero({ story }: { story: Story }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="floating-sparkles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-copy">
        <p className="kicker">Our Little Stories</p>
        <h1 id="hero-title">Viswa &amp; Dhruti</h1>
        <p className="hero-subtitle">
          A collection of the little moments that became our story.
        </p>
        <p className="hero-note">
          “Some stories begin with a grand moment. Ours began with a plate.”
        </p>
        <a className="primary-button" href="#story">
          Read Today’s Story
        </a>
      </div>
      <figure className="hero-illustration">
        <img src={story.coverImage} alt="Viswa and Dhruti at a birthday party" />
      </figure>
    </section>
  );
}

function Archive({
  selectedStory,
  onSelectStory,
}: {
  selectedStory: Story;
  onSelectStory: (story: Story) => void;
}) {
  return (
    <section className="archive" aria-labelledby="archive-title">
      <div className="section-heading">
        <p className="kicker">Private storybook</p>
        <h2 id="archive-title">Our Storybook</h2>
      </div>
      <div className="archive-grid">
        {stories.map((story) => {
          const isLocked = story.status !== 'Available';
          const isSelected = selectedStory.day === story.day;
          return (
            <button
              className={`story-card ${isLocked ? 'is-locked' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              key={story.day}
              onClick={() => onSelectStory(story)}
              disabled={isLocked}
              type="button"
            >
              <span className="status-pill">{story.status}</span>
              <img src={story.coverImage} alt="" />
              <span className="story-card-body">
                <span className="story-day">Day {story.day}</span>
                <span className="story-date">{story.date}</span>
                <strong>{story.title}</strong>
                <span>{story.subtitle}</span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function StorySection({
  story,
  visibleScenes,
  onTomorrowClick,
}: {
  story: Story;
  visibleScenes: Set<number>;
  onTomorrowClick: () => void;
}) {
  return (
    <section className="story" id="story" aria-labelledby="story-title">
      <div className="story-intro">
        <p className="kicker">Day {story.day}</p>
        <h2 id="story-title">{story.title}</h2>
        <p className="story-subtitle">{story.subtitle}</p>
        {story.introduction && <p className="intro-copy">{story.introduction}</p>}
      </div>

      <div className="timeline">
        {story.scenes?.map((scene, index) => (
          <article
            className={`scene ${index % 2 === 1 ? 'scene-reverse' : ''} ${
              visibleScenes.has(index) ? 'is-visible' : ''
            }`}
            data-scene-index={index}
            key={`${scene.title}-${index}`}
          >
            <figure className="scene-image">
              <img src={scene.image} alt={scene.imageAlt} loading={index === 0 ? 'eager' : 'lazy'} />
            </figure>
            <div className="scene-copy">
              <span className="scene-number">Scene {index + 1}</span>
              <h3>{scene.title}</h3>
              <p>{scene.description}</p>
            </div>
          </article>
        ))}
      </div>

      {story.ending && (
        <div className="ending-card">
          <p className="ending-message">
            {story.ending.message.split('\n').map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          <p>{story.ending.note}</p>
          <button className="primary-button" type="button" onClick={onTomorrowClick}>
            See You Tomorrow <span aria-hidden="true">❤️</span>
          </button>
        </div>
      )}
    </section>
  );
}

function MusicDock() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(() => {
    const saved = sessionStorage.getItem('storybook-volume');
    return saved ? Number(saved) : 0.45;
  });

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
    sessionStorage.setItem('storybook-volume', String(volume));
  }, [volume, isMuted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <aside className="music-dock" aria-label="Music controls">
      <audio ref={audioRef} src={placeholderAudioPath} loop preload="none" />
      <button type="button" onClick={togglePlay} aria-label={isPlaying ? 'Pause music' : 'Play music'}>
        {isPlaying ? 'Ⅱ' : '♪'}
      </button>
      <button
        type="button"
        onClick={() => setIsMuted((current) => !current)}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? 'M' : '♬'}
      </button>
      <input
        aria-label="Music volume"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={(event) => setVolume(Number(event.target.value))}
      />
    </aside>
  );
}

function TomorrowModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="tomorrow-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Tomorrow message"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <span className="modal-heart" aria-hidden="true">
          ♥
        </span>
        <p>Good night, Dhruti. Our story continues tomorrow.</p>
      </div>
    </div>
  );
}

export default App;
