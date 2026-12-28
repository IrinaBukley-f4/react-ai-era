import { useTheme } from '../../context/ThemeContext';
import { useAppSelector } from '../../store/hooks';
import { selectCartCount, selectFavoritesCount } from '../../store/selectors';
import {
  Actions,
  Badge,
  HeaderEl,
  IconLink,
  Inner,
  LogoImg,
  LogoLink,
  Nav,
  NavItem,
  ThemeButton,
} from './Header.style';
import logo from '../../assets/logo.png';

const CartIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export const Header = () => {
  const { mode, toggleTheme } = useTheme();
  const cartCount = useAppSelector(selectCartCount);
  const favoritesCount = useAppSelector(selectFavoritesCount);

  return (
    <HeaderEl>
      <Inner>
        <LogoLink to="/" aria-label="На главную">
          <LogoImg src={logo} alt="Логотип магазина" />
        </LogoLink>

        <Nav>
          <NavItem to="/" end>
            О магазине
          </NavItem>
          <NavItem to="/catalog">Каталог</NavItem>
        </Nav>

        <Actions>
          <IconLink to="/favorites" aria-label="Избранное">
            <HeartIcon filled={favoritesCount > 0} />
            {favoritesCount > 0 && <Badge>{favoritesCount}</Badge>}
          </IconLink>

          <IconLink to="/cart" aria-label="Корзина">
            <CartIcon />
            {cartCount > 0 && <Badge>{cartCount}</Badge>}
          </IconLink>

          <ThemeButton onClick={toggleTheme} aria-label="Переключить тему">
            {mode === 'light' ? <MoonIcon /> : <SunIcon />}
          </ThemeButton>
        </Actions>
      </Inner>
    </HeaderEl>
  );
};
