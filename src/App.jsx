import { HashRouter, Route, Routes } from 'react-router-dom';
import CardNav from './components/CardNav';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Videos from './pages/Videos';

const navItems = [
  {
    label: '首页',
    description: '回到首页，进入 Quantum studio。',
    links: [{ label: '回到首页', href: '#/' }],
  },
  {
    label: '作品',
    description: '人文与风光，两种不同的凝视。',
    links: [
      { label: '人文', href: '#/gallery?cat=renwen' },
      { label: '风光', href: '#/gallery?cat=fengguang' },
    ],
  },
  {
    label: '视频',
    description: '流动的影像，记录下每一个会呼吸的瞬间。',
    links: [{ label: '观看视频', href: '#/videos' }],
  },
  {
    label: '联系',
    description: '合作与交流，欢迎来信。',
    links: [{ label: '邮件联系', href: 'mailto:1690351574@qq.com' }],
  },
];

function Brand() {
  return (
    <span className="nav-logo">
      <span className="nav-logo__quantum">Quantum</span>
      <span className="nav-logo__studio">studio</span>
    </span>
  );
}

export default function App() {
  return (
    <HashRouter>
      <header className="site-header">
        <CardNav
          logo={<Brand />}
          logoHref="#/"
          logoAlt="Quantum studio"
          items={navItems}
          cta={{ label: '浏览作品', href: '#/gallery' }}
          theme="light"
          surface="solid"
          maxWidth={820}
          cardHeight={176}
          accentColor="#c9a96e"
          menuLabel={false}
          ariaLabel="主导航"
        />
      </header>

      <MusicPlayer />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <footer className="site-footer">
        <p>
          © 2026 Quantum studio · <a href="mailto:1690351574@qq.com">1690351574@qq.com</a>
        </p>
      </footer>
    </HashRouter>
  );
}
