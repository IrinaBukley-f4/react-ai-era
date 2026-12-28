import { FooterEl, Inner, Links, Link } from './Footer.style';

export const Footer = () => {
  return (
    <FooterEl>
      <Inner>
        <span>© {new Date().getFullYear()} Наш магазин</span>
        <Links>
          <Link href="#">О магазине</Link>
          <Link href="#">Доставка</Link>
          <Link href="#">Контакты</Link>
        </Links>
      </Inner>
    </FooterEl>
  );
};
