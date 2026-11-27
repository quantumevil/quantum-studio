'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import './TiltedCard.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function TiltedCard({
  image,
  alt = '',
  title,
  caption,
  duration,
  views,
  href,
  rotateAmplitude = 12,
  scaleOnHover = 1.025,
  showMobileWarning = false,
  className = '',
  style,
}) {
  const containerRef = useRef(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);

  const springConfig = { stiffness: 160, damping: 20, mass: 0.6 };

  const rotateX = useSpring(
    useTransform(pointerY, [0, 1], [rotateAmplitude, -rotateAmplitude]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [0, 1], [-rotateAmplitude, rotateAmplitude]),
    springConfig,
  );
  const glareX = useTransform(pointerX, [0, 1], ['20%', '80%']);
  const glareY = useTransform(pointerY, [0, 1], ['12%', '88%']);
  const imgX = useTransform(pointerX, [0, 1], ['-4%', '4%']);
  const imgY = useTransform(pointerY, [0, 1], ['-4%', '4%']);
  const glareOpacity = useSpring(
    useTransform(pointerX, [0, 0.5, 1], [0.12, 0.32, 0.12]),
    springConfig,
  );

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set(clamp((event.clientX - rect.left) / rect.width, 0, 1));
    pointerY.set(clamp((event.clientY - rect.top) / rect.height, 0, 1));
  };

  const handlePointerLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.div
      ref={containerRef}
      className={`tilted-card${className ? ` ${className}` : ''}`}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ scale: scaleOnHover }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <motion.a
        className="tilted-card__card"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ rotateX, rotateY }}
        aria-label={alt || title || '播放视频'}
      >
        <div className="tilted-card__media">
          <motion.img
            className="tilted-card__image"
            src={image}
            alt={alt || title || ''}
            draggable={false}
            style={{ x: imgX, y: imgY }}
          />
          <motion.span
            className="tilted-card__glare"
            style={{
              opacity: glareOpacity,
              background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.85), transparent 46%)`,
            }}
            aria-hidden="true"
          />
          {duration && <span className="tilted-card__duration">{duration}</span>}
          <span className="tilted-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </div>
        <div className="tilted-card__body">
          <div className="tilted-card__title">{title}</div>
          {caption && <div className="tilted-card__caption">{caption}</div>}
          {views != null && (
            <div className="tilted-card__meta">播放 {views}</div>
          )}
        </div>
      </motion.a>
      {showMobileWarning && (
        <div className="tilted-card__mobile-hint">在桌面端体验倾斜效果更佳</div>
      )}
    </motion.div>
  );
}
