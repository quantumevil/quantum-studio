import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import './MusicPlayer.css';

const TRACKS = [
  { src: asset('music/too-bad.mp3'), title: 'Too Bad', artist: '林俊杰' },
  { src: asset('music/one-thing-left.mp3'), title: '如果我还剩一件事情可以做', artist: '林俊杰' },
  { src: asset('music/perfect.mp3'), title: 'Perfect', artist: 'Ed Sheeran' },
  { src: asset('music/tear-bridge.mp3'), title: '泪桥', artist: '伍佰' },
  { src: asset('music/simple-song.mp3'), title: '简单的歌', artist: '赵雷' },
];

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
};

const ICONS = {
  music: (
    <path d="M12 3v9.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-4z" />
  ),
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M6 5h4v14H6zM14 5h4v14h-4z" />,
  prev: (
    <>
      <path d="M6 6h2v12H6z" />
      <path d="M20 5v14l-9-7z" />
    </>
  ),
  next: (
    <>
      <path d="M16 6h2v12h-2z" />
      <path d="M4 5v14l9-7z" />
    </>
  ),
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

function Equalizer({ className }) {
  return (
    <span className={className} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const track = current !== null ? TRACKS[current] : null;

  const play = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.play().catch(() => {});
    setPlaying(true);
  };

  const pause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setPlaying(false);
  };

  const selectTrack = (index) => {
    if (index === current) {
      if (playing) pause();
      else play();
      return;
    }
    const audio = audioRef.current;
    audio.src = TRACKS[index].src;
    audio.load();
    setCurrent(index);
    setProgress(0);
    setDuration(0);
    play();
  };

  const next = () => {
    if (current === null) selectTrack(0);
    else selectTrack((current + 1) % TRACKS.length);
  };

  const prev = () => {
    if (current === null) selectTrack(0);
    else selectTrack((current - 1 + TRACKS.length) % TRACKS.length);
  };

  const onTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const onLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) setDuration(audio.duration || 0);
  };

  const onEnded = () => {
    if (current === null) setPlaying(false);
    else selectTrack((current + 1) % TRACKS.length);
  };

  const seek = (event) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div
      className={`music-player${open ? ' is-open' : ''}${playing ? ' is-playing' : ''}`}
      style={{ '--music-noise': `url("${asset('noise.svg')}")` }}
    >
      <button
        type="button"
        className="music-player__toggle"
        aria-label={open ? '收起音乐播放器' : '打开音乐播放器'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="music-player__toggle-icon" aria-hidden="true">
          <Icon name="music" />
        </span>
        {playing && <Equalizer className="music-player__eq" />}
      </button>

      <div className="music-player__panel" aria-hidden={!open}>
        <div className="music-player__now">
          <div className="music-player__disc" data-spin={playing ? '' : undefined}>
            <span className="music-player__disc-label">
              {track ? track.title.charAt(0) : '♪'}
            </span>
          </div>
          <div className="music-player__meta">
            <div className="music-player__title">
              {track ? track.title : '选择一首歌曲'}
            </div>
            <div className="music-player__artist">
              {track ? track.artist : 'Quantum studio · 翻唱'}
            </div>
          </div>
        </div>

        <div
          className="music-player__progress"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin="0"
          aria-valuemax="100"
          onClick={seek}
        >
          <div className="music-player__progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="music-player__times">
          <span>{formatTime((progress / 100) * duration)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="music-player__controls">
          <button
            type="button"
            className="music-player__btn"
            aria-label="上一首"
            onClick={prev}
          >
            <Icon name="prev" />
          </button>
          <button
            type="button"
            className="music-player__btn music-player__btn--play"
            aria-label={playing ? '暂停' : '播放'}
            onClick={() => {
              if (playing) pause();
              else if (current === null) selectTrack(0);
              else play();
            }}
          >
            <Icon name={playing ? 'pause' : 'play'} size={22} />
          </button>
          <button
            type="button"
            className="music-player__btn"
            aria-label="下一首"
            onClick={next}
          >
            <Icon name="next" />
          </button>
        </div>

        <ol className="music-player__playlist">
          {TRACKS.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                className={`music-player__track${index === current ? ' is-active' : ''}`}
                onClick={() => selectTrack(index)}
              >
                <span className="music-player__track-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="music-player__track-info">
                  <span className="music-player__track-title">{item.title}</span>
                  <span className="music-player__track-artist">{item.artist}</span>
                </span>
                {index === current && playing ? (
                  <Equalizer className="music-player__track-eq" />
                ) : (
                  <span className="music-player__track-play" aria-hidden="true">
                    <Icon name="play" size={12} />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={onTimeUpdate}
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
      />
    </div>
  );
}
