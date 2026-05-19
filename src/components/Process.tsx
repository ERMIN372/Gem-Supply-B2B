const steps = [
  {
    num: '01',
    title: 'Укажите категорию',
    text: 'Напишите, что вас интересует — меlee бриллианты, fancy stones или сапфиры. Можно добавить параметры: размер, качество, количество.',
  },
  {
    num: '02',
    title: 'Получите подборку',
    text: 'Мы отправляем короткую адресную подборку по вашему запросу. Без лишних позиций — только релевантное.',
  },
  {
    num: '03',
    title: 'Изучите детали',
    text: 'По интересным позициям направляем дополнительные фото, видео и документы. Обсуждаем детали напрямую.',
  },
];

export default function Process() {
  return (
    <section className="section section--alt" id="process">
      <div className="container">
        <div className="section__header section__header--center">
          <span className="section__eyebrow">Как запросить preview</span>
          <h2 className="section__title">
            Три шага до первой подборки
          </h2>
          <p className="section__subtitle">
            Всё просто. Без форм регистрации, без ожидания менеджера — только прямая коммуникация.
          </p>
        </div>

        <div className="process__steps">
          {steps.map((step) => (
            <div key={step.num} className="process__step">
              <div className="process__step-num">{step.num}</div>
              <div className="process__step-title">{step.title}</div>
              <p className="process__step-text">{step.text}</p>
            </div>
          ))}
        </div>

        <p className="process__note">
          Обычно первый ответ приходит в течение рабочего дня.
        </p>
      </div>
    </section>
  );
}
