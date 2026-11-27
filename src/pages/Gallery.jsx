import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CardSwap from '../components/CardSwap';
import { DraggableCardBody, DraggableCardContainer } from '../components/DraggableCard';
import { humanities, landscape, treasure } from '../data/images';

const toItems = (list) =>
  list.map(({ src, title, alt }) => ({ image: src, title, alt }));

const CARD_W = 260;
const CARD_H = 240;

function spreadLayout(count, cols, cardW, cardH, gap) {
  const rows = Math.ceil(count / cols);
  const stepX = cardW + gap;
  const stepY = cardH + gap;
  const originX = (cols - 1) / 2;
  const originY = (rows - 1) / 2;
  const positions = Array.from({ length: count }, (_, i) => ({
    x: ((i % cols) - originX) * stepX,
    y: (Math.floor(i / cols) - originY) * stepY,
  }));
  const height = (rows - 1) * stepY + cardH + 8;
  return { positions, height };
}

function GalleryDeck({ id, title, items, onFocus }) {
  return (
    <section id={id} className="gallery__col">
      <h2 className="gallery__section-title">{title}</h2>
      <div className="gallery__deck">
        <CardSwap
          items={toItems(items)}
          width={440}
          height={390}
          visibleCards={4}
          delay={3200}
          autoplay
          pauseOnHover
          draggable
          theme="dark"
          onCardClick={(index) => {
            onFocus(id, items[index]);
          }}
        />
      </div>
      <p className="gallery__hint">点击卡片查看大图 · 拖动或方向键翻页</p>
    </section>
  );
}

export default function Gallery() {
  const [params] = useSearchParams();
  const [focus, setFocus] = useState(null);
  const [spread, setSpread] = useState(false);
  const pileRef = useRef(null);
  const cardRef = useRef(null);
  const [pileWidth, setPileWidth] = useState(0);
  const [cardSize, setCardSize] = useState({ w: CARD_W, h: CARD_H });

  const handleFocus = (id, item) => setFocus({ id, item });

  useEffect(() => {
    const cat = params.get('cat');
    if (!cat) return;
    const id = cat === 'fengguang' ? 'fengguang' : 'renwen';
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [params]);

  useEffect(() => {
    const pile = pileRef.current;
    if (!pile) return undefined;
    const measurePile = () => setPileWidth(pile.clientWidth);
    const measureCard = () => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setCardSize({ w: rect.width, h: rect.height });
      }
    };
    measurePile();
    measureCard();
    const ro = new ResizeObserver(() => {
      measurePile();
      measureCard();
    });
    ro.observe(pile);
    if (cardRef.current) ro.observe(cardRef.current);
    const onResize = () => {
      measurePile();
      measureCard();
    };
    window.addEventListener('resize', onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const gap = Math.max(16, Math.round(cardSize.w * 0.14));
  const maxCols = Math.max(1, Math.floor((pileWidth + gap) / (cardSize.w + gap)));
  const cols = Math.min(maxCols, 4, treasure.length);
  const layout = spreadLayout(treasure.length, cols, cardSize.w, cardSize.h, gap);
  const stackedHeight = Math.max(360, Math.round(cardSize.h + 220));

  const stackedTransform = (i) =>
    `translate(-50%, -50%) rotate(${((i * 47) % 13) - 6}deg) translate(${((i % 3) - 1) * (cardSize.w * 0.04)}px, ${((i % 2) * 2 - 1) * (cardSize.h * 0.04 + (i % 3) * cardSize.h * 0.035)}px)`;

  const spreadTransform = (i) => {
    const pos = layout.positions[i] ?? { x: 0, y: 0 };
    return `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) rotate(0deg)`;
  };

  return (
    <main className="gallery">
      <header className="gallery__head">
        <p className="gallery__eyebrow">Selected Works</p>
        <h1 className="gallery__title">作品</h1>
        <p className="gallery__desc">人文与风光并置，两段不同的凝视。点击或拖动卡片翻看。</p>
      </header>

      <div className="gallery__grid">
        <GalleryDeck id="renwen" title="人文" items={humanities} onFocus={handleFocus} />
        <GalleryDeck id="fengguang" title="风光" items={landscape} onFocus={handleFocus} />
      </div>

      <section className="gallery__treasure">
        <h2 className="gallery__section-title">藏宝堆</h2>
        <p className="gallery__treasure-desc">随手拖拽这些卡片，把它们堆成你喜欢的样子。</p>

        <button
          type="button"
          className={`treasure-toggle${spread ? ' is-spread' : ''}`}
          aria-pressed={spread}
          onClick={() => setSpread((value) => !value)}
        >
          <span className="treasure-toggle__icon" aria-hidden="true">
            <svg
              className="treasure-toggle__icon-grid"
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
              <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
              <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
            </svg>
            <svg
              className="treasure-toggle__icon-collapse"
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 7L4 4M7 17l-3 3M17 7l3-3M17 17l3 3" />
              <path d="M12 4v7M12 20v-7M4 12h7M20 12h-7" />
            </svg>
          </span>
          <span className="treasure-toggle__label">
            {spread ? '堆叠起来' : '展开排列'}
          </span>
          <span className="treasure-toggle__shine" aria-hidden="true" />
        </button>

        <DraggableCardContainer
          ref={pileRef}
          className={`treasure-pile${spread ? ' is-spread' : ''}`}
          style={{ minHeight: spread ? layout.height : stackedHeight }}
        >
          {treasure.map((item, i) => (
            <div
              key={item.src}
              className="treasure-slot"
              style={{ transform: spread ? spreadTransform(i) : stackedTransform(i) }}
            >
              <DraggableCardBody
                ref={i === 0 ? cardRef : undefined}
                className="treasure-card"
              >
                <img className="treasure-card__image" src={item.src} alt={item.alt} />
                <div className="treasure-card__caption">{item.title}</div>
              </DraggableCardBody>
            </div>
          ))}
        </DraggableCardContainer>
        <p className="gallery__hint">拖拽卡片即可移动它们</p>
      </section>

      <aside
        className={`gallery__focus${focus ? ' is-open' : ''}`}
        aria-hidden={!focus}
        onClick={() => setFocus(null)}
      >
        {focus && (
          <div className="gallery__focus-stage" onClick={(e) => e.stopPropagation()}>
            <img className="gallery__focus-img" src={focus.item.src} alt={focus.item.alt} />
            <div className="gallery__focus-title">{focus.item.title}</div>
          </div>
        )}
        <button
          type="button"
          className="gallery__focus-close"
          aria-label="关闭大图"
          onClick={() => setFocus(null)}
        >
          ×
        </button>
      </aside>
    </main>
  );
}
