import { Controls, HeaderContainer, HeaderWrapper, Logo } from './Header.styles';

import logo from '../../assets/logo.png';
// import sun from '../../assets/sun.png';
// import moon from '../../assets/moon.png';

const Header = () => {
  return (
    <HeaderWrapper>
      <HeaderContainer>
        <Logo>
          <img src={logo} alt="logo" />
          <span>SkyPin</span>
        </Logo>
        <Controls>
          {/* <img src={sun} alt="light" />
                    <img src={moon} alt="dark" /> */}
        </Controls>
      </HeaderContainer>
    </HeaderWrapper>
  );
};

export default Header;
