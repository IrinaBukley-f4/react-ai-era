import { useTheme } from '../../context/ThemeContext';
import { NavLink } from 'react-router-dom';

export const Header = () => {
  const { mode, toggleTheme } = useTheme();
  return (
    <header>
      <nav>
        <NavLink to="/" end>
          О магазине
        </NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/cart">Корзина</NavLink>
      </nav>
      <button onClick={toggleTheme} aria-label="Переключить тему">
        {mode === 'light' ? '🌙' : '☀️'}
      </button>
    </header>
  );
};
