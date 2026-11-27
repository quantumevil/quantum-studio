import Grainient from '../components/Grainient';
import Lanyard from '../components/Lanyard';
import { asset } from '../lib/asset';

const palette = ['#0b0b0f', '#1a140f', '#5a3d1f', '#c9a96e', '#f2e3c0'];

export default function Home() {
  return (
    <main className="home">
      <div className="home__bg">
        <Grainient
          colors={palette}
          type="linear"
          angle={135}
          speed={0.8}
          flow={0.85}
          softness={0.55}
          silk={0}
          grainAmount={0.4}
          grainSize={0.8}
          interactive
        />
      </div>

      <div className="home__lanyard">
        <Lanyard
          frontImage={asset('images/guasheng/front.jpg')}
          backImage={asset('images/guasheng/back.jpg')}
          backImageFit="contain"
          backFill="#000000"
          cardColor="#f5f2ea"
          strapColor="#141414"
          metal="gold"
          anchor="right"
          size={0.6}
          strapLength={0.55}
          interactive
        />
      </div>

      <div className="home__inner">
        <div className="home__copy">
          <p className="home__eyebrow">Quantum studio · 摄影作品集</p>
          <h1 className="home__title">留住光，纪录影，显影世界</h1>
          <p className="home__subtitle">用镜头捕捉时光的痕迹，让每一帧都成为可以回望的故事。</p>
          <div className="home__actions">
            <a className="home__cta" href="#/gallery">
              浏览作品
            </a>
            <a className="home__cta home__cta--ghost" href="mailto:1690351574@qq.com">
              与我联系
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
