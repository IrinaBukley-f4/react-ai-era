import styled from 'styled-components';
import ErrorTrigger from '../ErrorTrigger/ErrorTrigger';

export const FooterWrapper = styled.footer`
  flex-shrink: 0;
  width: 100%;

  background: #ffffff;
  border-top: 1px solid #cbd5e1;
  box-shadow: 0 -4px 12px rgba(15, 23, 42, 0.04);
`;

export const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 24px;

  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;

  font-size: 0.875rem;
  color: var(--color-text-muted, #64748b);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 8px;
  }
`;

export const FooterLeft = styled.div`
  justify-self: start;

  @media (max-width: 640px) {
    justify-self: center;
  }
`;

export const FooterCenter = styled.div`
  justify-self: center;
  font-weight: 500;
`;

export const FooterRight = styled.div`
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 640px) {
    justify-self: center;
  }
`;

export const FooterLink = styled.a`
  color: var(--color-text, #0f172a);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;

  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    color: var(--color-primary, #2457f5);
  }

  img {
    height: 20px;
    width: auto;
    display: block;
  }

  span {
    display: block;
  }
`;

export const StyledErrorTrigger = styled(ErrorTrigger)`
  padding: 4px 10px;
  font-size: 0.75rem;
  font-family: inherit;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  background: rgba(245, 147, 0, 0.1);
  color: #d97706;
  border: 1px solid rgba(245, 147, 0, 0.3);

  &:hover {
    color: #ef4444;
    border-color: #ef4444;
    background: rgba(239, 68, 68, 0.06);
  }
`;
