import TiltedCard from '../components/TiltedCard';
import { videos } from '../data/videos';

export default function Videos() {
  return (
    <main className="videos">
      <header className="videos__head">
        <p className="videos__eyebrow">Motion Reel</p>
        <h1 className="videos__title">视频</h1>
        <p className="videos__desc">流动的光影，记录下每一个会呼吸的瞬间。</p>
      </header>

      <div className="videos__grid">
        {videos.map((video) => (
          <TiltedCard
            key={video.bvid}
            image={video.cover}
            alt={video.title}
            title={video.title}
            caption={video.caption}
            duration={video.duration}
            views={video.views}
            href={video.url}
            rotateAmplitude={11}
            scaleOnHover={1.03}
          />
        ))}
      </div>

      <p className="videos__hint">移动鼠标让卡片倾斜 · 点击前往 B 站观看</p>
    </main>
  );
}
