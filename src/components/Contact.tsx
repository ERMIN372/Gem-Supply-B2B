import { useState, type FormEvent, type ChangeEvent } from 'react';

// -------------------------------------------------------
// ✏️  ЗАМЕНИТЕ СЛЕДУЮЩИЕ ЗНАЧЕНИЯ НА СВОИ:
const TELEGRAM_HANDLE = '@your_telegram';         // например: @gemdealer
const WHATSAPP_NUMBER = '+7XXXXXXXXXX';            // например: +79001234567
const EMAIL_ADDRESS   = 'info@example.com';       // например: gems@yourdomain.com
// -------------------------------------------------------

interface FormState {
  name: string;
  company: string;
  contact: string;
  category: string;
  comment: string;
}

const initialForm: FormState = {
  name: '',
  company: '',
  contact: '',
  category: '',
  comment: '',
};

const categoryLabels: Record<string, string> = {
  melee: 'Melee — мелкие белые бриллианты',
  fancy: 'Fancy stones 2–4 ct',
  sapphires: 'Сапфиры',
  custom: 'Custom request / другое',
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Preview request — ${categoryLabels[form.category] ?? form.category}`
    );

    const body = encodeURIComponent(
      [
        `Имя: ${form.name}`,
        `Компания: ${form.company || '—'}`,
        `Telegram / WhatsApp: ${form.contact}`,
        `Категория: ${categoryLabels[form.category] ?? form.category}`,
        '',
        `Комментарий:`,
        form.comment || '—',
      ].join('\n')
    );

    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="section section--dark" id="contact">
      <div className="container">
        <div className="contact__grid">
          {/* LEFT — info */}
          <div className="contact__info">
            <span className="section__eyebrow">Контакт</span>
            <h2 className="contact__info-title">
              Напишите нам —<br />мы отберём<br />подходящие позиции
            </h2>
            <p className="contact__info-text">
              Заполните форму или напишите напрямую в мессенджер. Работаем только с профессиональными запросами.
            </p>

            <div className="contact__channels">
              <a
                href={`https://t.me/${TELEGRAM_HANDLE.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div>
                  <div className="contact__channel-label">Telegram</div>
                  <div className="contact__channel-value">{TELEGRAM_HANDLE}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div>
                  <div className="contact__channel-label">WhatsApp</div>
                  <div className="contact__channel-value">{WHATSAPP_NUMBER}</div>
                </div>
              </a>

              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 6L12 13 2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                <div>
                  <div className="contact__channel-label">Email</div>
                  <div className="contact__channel-value">{EMAIL_ADDRESS}</div>
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT — form */}
          <div>
            {submitted ? (
              <div style={{ padding: '3rem 0', textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✓</div>
                <p style={{ color: 'var(--color-gray-300)', fontSize: '1rem', lineHeight: '1.7' }}>
                  Ваш почтовый клиент должен был открыться с заполненным письмом.<br />
                  Если этого не произошло — напишите нам напрямую.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{
                    marginTop: '1.5rem',
                    padding: '0.7rem 1.4rem',
                    border: '1px solid var(--color-gray-700)',
                    borderRadius: '4px',
                    color: 'var(--color-gray-400)',
                    fontSize: '0.8rem',
                    background: 'none',
                    cursor: 'pointer',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Заполнить ещё раз
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="form__row">
                  <div className="form__field">
                    <label htmlFor="name" className="form__label">Имя *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="form__input"
                      placeholder="Ваше имя"
                      value={form.name}
                      onChange={handleChange}
                      autoComplete="given-name"
                    />
                  </div>
                  <div className="form__field">
                    <label htmlFor="company" className="form__label">Компания</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className="form__input"
                      placeholder="Название (если есть)"
                      value={form.company}
                      onChange={handleChange}
                      autoComplete="organization"
                    />
                  </div>
                </div>

                <div className="form__field">
                  <label htmlFor="contact" className="form__label">Telegram или WhatsApp *</label>
                  <input
                    id="contact"
                    name="contact"
                    type="text"
                    required
                    className="form__input"
                    placeholder="@username или +7..."
                    value={form.contact}
                    onChange={handleChange}
                  />
                </div>

                <div className="form__field">
                  <label htmlFor="category" className="form__label">Интересующая категория *</label>
                  <select
                    id="category"
                    name="category"
                    required
                    className="form__select"
                    value={form.category}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Выберите категорию</option>
                    <option value="melee">Melee — мелкие белые бриллианты</option>
                    <option value="fancy">Fancy stones 2–4 ct</option>
                    <option value="sapphires">Сапфиры</option>
                    <option value="custom">Custom request / другое</option>
                  </select>
                </div>

                <div className="form__field">
                  <label htmlFor="comment" className="form__label">Комментарий</label>
                  <textarea
                    id="comment"
                    name="comment"
                    className="form__textarea"
                    placeholder="Параметры камней, объём, задача — любая деталь поможет подобрать точнее"
                    value={form.comment}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="form__submit">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M22 2L11 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Отправить запрос
                </button>

                <p className="form__note">
                  Нажимая кнопку, вы инициируете отправку письма через свой почтовый клиент.<br />
                  Данные не хранятся и не передаются третьим лицам.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
