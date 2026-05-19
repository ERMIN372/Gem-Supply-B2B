const categories = [
  {
    num: '01',
    icon: '◇',
    title: 'Мелкие белые бриллианты',
    desc: 'Для паве, дорожек, инкрустации часов, гриллз, подвесов и кастомных изделий. Подбор по размеру, качеству и количеству под конкретную задачу.',
    tag: 'Melee',
  },
  {
    num: '02',
    icon: '◈',
    title: 'Fancy stones 2–4 ct',
    desc: 'Для центральных вставок, private orders и визуально выразительных ювелирных проектов. Характеристики и медиаматериалы по позициям — по запросу.',
    tag: 'Fancy',
  },
  {
    num: '03',
    icon: '◉',
    title: 'Сапфиры',
    desc: 'Для колец, подвесов, серёг и центральных вставок. Параметры и документы по части позиций доступны по запросу.',
    tag: 'Sapphires',
  },
];

export default function Categories() {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Направления</span>
          <h2 className="section__title">
            Три категории камней —<br />
            <strong>для разных ювелирных задач</strong>
          </h2>
          <p className="section__subtitle">
            Каждая категория формируется под запрос. Открытый каталог не публикуется — preview доступен по обращению.
          </p>
        </div>

        <div className="categories__grid">
          {categories.map((cat) => (
            <div key={cat.num} className="category-card">
              <div className="category-card__number">{cat.num}</div>
              <div className="category-card__icon-wrap" aria-hidden="true">
                {cat.icon}
              </div>
              <h3 className="category-card__title">{cat.title}</h3>
              <p className="category-card__desc">{cat.desc}</p>
              <span className="category-card__tag">{cat.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
