import styled from 'styled-components';
import { Link, NavLink } from 'react-router-dom';

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 24px;
  background: linear-gradient(90deg, #3b4cca, #16213a);
  border-bottom: 2px solid #ffcb05;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
`;

export const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  border-radius: 999px;
  transition:
    transform 0.15s,
    filter 0.15s;

  &:hover {
    transform: scale(1.05);
    filter: drop-shadow(0 0 10px rgba(255, 203, 5, 0.6));
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 4px;
  }
`;

export const LogoImg = styled.img`
  width: 44px;
  height: 44px;
  object-fit: contain;
  display: block;

  @media (max-width: 600px) {
    width: 36px;
    height: 36px;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 600px) {
    gap: 4px;
  }
`;

export const NavItem = styled(NavLink)`
  padding: 8px 16px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.3px;
  color: #e8eefc;
  background: transparent;
  transition:
    background 0.15s,
    color 0.15s,
    transform 0.15s;

  &:hover {
    background: #ffd93d;
    color: #0b1220;
    transform: translateY(-1px);
  }

  &.active {
    background: #ffcb05;
    color: #0b1220;
    box-shadow: 0 0 24px rgba(255, 203, 5, 0.35);
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }

  @media (max-width: 600px) {
    padding: 4px 12px;
    font-size: 0.85rem;
  }
`;
