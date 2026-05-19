export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <span className="footer__logo">Gem<span style={{ opacity: 0.5 }}>supply</span></span>

          <div className="footer__links">
            <a href="#categories" className="footer__link">Категории</a>
            <a href="#format" className="footer__link">Формат работы</a>
            <a href="#contact" className="footer__link">Контакт</a>
          </div>

          <span className="footer__copy">© {year} · Все права защищены</span>
        </div>
      </div>
    </footer>
  );
}
