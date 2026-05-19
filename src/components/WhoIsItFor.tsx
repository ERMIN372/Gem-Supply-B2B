const audience = [
  {
    icon: '◻',
    title: 'Ювелирные мастерские',
    desc: 'Производство изделий на заказ и серийные коллекции.',
  },
  {
    icon: '◼',
    title: 'Кастомные ателье',
    desc: 'Уникальные изделия, нестандартные решения, private-проекты.',
  },
  {
    icon: '◱',
    title: 'Производители украшений',
    desc: 'Регулярные закупки под коллекции и производственный цикл.',
  },
  {
    icon: '◲',
    title: 'Мастера по гриллзам',
    desc: 'Инкрустация меlee-бриллиантами. Подбор по размеру и качеству.',
  },
  {
    icon: '◳',
    title: 'Инкрустация часов',
    desc: 'Мелкие белые бриллианты для безеля, циферблата, браслета.',
  },
  {
    icon: '◰',
    title: 'Private orders',
    desc: 'Одиночные запросы под конкретное изделие или проект.',
  },
];

export default function WhoIsItFor() {
  return (
    <section className="section" id="who">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Аудитория</span>
          <h2 className="section__title">
            Кому подойдёт
          </h2>
          <p className="section__subtitle">
            Работаем с теми, кто понимает специфику рынка и готов к прямой коммуникации.
          </p>
        </div>

        <div className="who__grid">
          {audience.map((item, i) => (
            <div key={i} className="who__card">
              <div className="who__card-icon" aria-hidden="true">{item.icon}</div>
              <div className="who__card-title">{item.title}</div>
              <div className="who__card-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
