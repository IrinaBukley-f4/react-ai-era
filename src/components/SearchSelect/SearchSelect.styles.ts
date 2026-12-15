import styled from 'styled-components';

export const StyledSelect = styled.select`
  height: 40px;
  padding: 0 12px;
  border-radius: 10px;

  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);

  background: #f4f7fb;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  outline: none;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    background: #ebf0f7;
  }

  &:focus {
    border-color: var(--color-primary, #2457f5);
  }
`;
