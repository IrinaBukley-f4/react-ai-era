import styled from 'styled-components';

export const StyledButton = styled.button`
  height: 40px;
  padding: 0 20px;
  border-radius: 10px;
  border: none;

  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 0.9375rem;
  font-weight: 600;
  color: #ffffff;

  background: var(--color-primary, #2457f5);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.15s ease,
    box-shadow 0.2s ease;

  &:hover {
    background: #1d4ed8;
    box-shadow: 0 4px 12px rgba(36, 87, 245, 0.25);
  }

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
`;
