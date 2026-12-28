import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px 24px;
  background: linear-gradient(90deg, #16213a, #3b4cca);
  border-top: 2px solid #ffcb05;
  box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.35);
  font-size: 0.9rem;
  color: #93a4c4;
`;

export const Copyright = styled.p`
  margin: 0;
  line-height: 1.4;
`;

export const GitHubLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: 600;
  color: #e8eefc;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition:
    background 0.15s,
    color 0.15s,
    border-color 0.15s,
    transform 0.15s;

  &:hover {
    background: #ffcb05;
    color: #0b1220;
    border-color: #ffcb05;
    transform: translateY(-1px);
    box-shadow: 0 0 20px rgba(255, 203, 5, 0.35);
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }

  svg {
    width: 18px;
    height: 18px;
    fill: currentColor;
    flex-shrink: 0;
  }
`;
