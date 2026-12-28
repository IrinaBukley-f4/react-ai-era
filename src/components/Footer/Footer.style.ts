import styled from 'styled-components';

export const FooterEl = styled.footer`
  margin-top: 48px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.85rem;
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
`;

export const Links = styled.nav`
  display: flex;
  gap: 16px;
`;

export const Link = styled.a`
  color: ${({ theme }) => theme.colors.muted};
  transition: color 0.15s;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;
