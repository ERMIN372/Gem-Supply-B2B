export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid-overlay" aria-hidden="true" />

      <div className="container">
        <div className="hero__inner">
          <div className="hero__content">
            <span className="hero__eyebrow">B2B · Натуральные камни · Закрытый формат</span>

            <h1 className="hero__title">
              Натуральные камни<br />
              для <strong>ювелирных проектов</strong>
            </h1>

            <p className="hero__subtitle">
              Мелкие белые бриллианты для паве и инкрустации, fancy&nbsp;stones&nbsp;2–4&nbsp;ct
              и сапфиры под центральные вставки. Закрытый preview по запросу.
            </p>

            <div className="hero__actions">
              <a href="#contact" className="btn-primary">
                <span>Запросить preview</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="https://t.me/your_telegram"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Написать в Telegram</span>
              </a>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__stat-card">
              <div className="hero__stat-icon">◇</div>
              <div className="hero__stat-body">
                <div className="hero__stat-label">Меlee бриллианты</div>
                <div className="hero__stat-value">Паве · Дорожки · Инкрустация часов · Гриллз</div>
              </div>
            </div>

            <div className="hero__stat-card hero__stat-card--indent">
              <div className="hero__stat-icon">◈</div>
              <div className="hero__stat-body">
                <div className="hero__stat-label">Fancy stones 2–4 ct</div>
                <div className="hero__stat-value">Private orders · Центральные вставки</div>
              </div>
            </div>

            <div className="hero__stat-card">
              <div className="hero__stat-icon">◉</div>
              <div className="hero__stat-body">
                <div className="hero__stat-label">Сапфиры</div>
                <div className="hero__stat-value">Кольца · Подвесы · Серьги · Документы по запросу</div>
              </div>
            </div>

            <div className="hero__stat-card hero__stat-card--indent" style={{ borderStyle: 'dashed' }}>
              <div className="hero__stat-icon" style={{ background: 'transparent' }}>✉</div>
              <div className="hero__stat-body">
                <div className="hero__stat-label">Формат</div>
                <div className="hero__stat-value">Закрытый каталог · Фото и видео · B2B-коммуникация</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
