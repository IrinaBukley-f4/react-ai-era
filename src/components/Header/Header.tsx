import logo from '../../assets/logo.png';
import { HeaderWrapper, LogoImg, LogoLink, Nav, NavItem } from './Header.style';

export const Header = () => {
  return (
    <HeaderWrapper>
      <LogoLink to="/">
        <LogoImg src={logo} alt="logo" />
      </LogoLink>
      <Nav>
        <NavItem to="/">Главная</NavItem>
        <NavItem to="/about">О нас</NavItem>
      </Nav>
    </HeaderWrapper>
  );
};
