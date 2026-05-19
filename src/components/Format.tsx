const formatItems = [
  'Закрытый каталог-витрина по запросу',
  'Фото и видео по позициям',
  'Характеристики камней — вес, цвет, чистота, огранка',
  'Документы по части позиций',
  'Подбор под конкретный ювелирный проект',
  'B2B-коммуникация с ювелирами, ателье и закупщиками',
];

export default function Format() {
  return (
    <section className="section section--alt" id="format">
      <div className="container">
        <div className="format__grid">
          <div>
            <div className="section__header">
              <span className="section__eyebrow">Формат работы</span>
              <h2 className="section__title">
                Без публичного каталога.<br />
                <strong>Только по обращению.</strong>
              </h2>
              <p className="section__subtitle">
                Мы работаем в закрытом B2B-формате. Никаких витрин с ценами — только адресная коммуникация под конкретную задачу.
              </p>
            </div>

            <ul className="format__list">
              {formatItems.map((item, i) => (
                <li key={i} className="format__item">
                  <span className="format__item-num">0{i + 1}</span>
                  <span className="format__item-text">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="format__aside">
              <div className="format__aside-label">Почему закрытый формат</div>
              <p className="format__aside-text">
                Открытые прайсы и публичные витрины не подходят для этого рынка.
                Каждый проект требует <strong>индивидуального подхода</strong> — по параметрам камней, объёму и задачам конкретного мастера или закупщика.
              </p>
              <p className="format__aside-text">
                Мы не работаем с розницей. Коммуникация ведётся напрямую — с ювелирами, ателье и теми, кто понимает, что именно ему нужно.
              </p>
              <a href="#contact" className="format__aside-cta">
                Запросить preview
                <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
