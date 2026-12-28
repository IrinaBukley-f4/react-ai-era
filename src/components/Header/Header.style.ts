import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

export const HeaderEl = styled.header`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 10;
`;

export const Inner = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;
`;

export const LogoLink = styled(NavLink)`
  display: inline-flex;
  align-items: center;
  justify-self: start;
  border-radius: 10px;
  padding: 4px 8px;
  background: ${({ theme }) => theme.logoBg};
  transition: background 0.2s;
`;

export const LogoImg = styled.img`
  height: 50px;
  width: auto;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 24px;
  justify-self: center;
`;

export const NavItem = styled(NavLink)`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  padding: 4px 0;
  border-bottom: 2px solid transparent;
  transition:
    color 0.15s,
    border-color 0.15s;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }

  &.active {
    color: ${({ theme }) => theme.colors.accent};
    border-bottom-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  justify-self: end;
`;

export const IconLink = styled(NavLink)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.text};
  transition:
    background 0.15s,
    color 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.accent};
  }

  &.active {
    color: ${({ theme }) => theme.colors.accent};
  }

  svg {
    width: 22px;
    height: 22px;
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: 2px;
  right: 2px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border-radius: 9px;
  background: ${({ theme }) => theme.colors.accent};
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 18px;
  text-align: center;
`;

export const ThemeButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  color: ${({ theme }) => theme.colors.text};
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.bg};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;
