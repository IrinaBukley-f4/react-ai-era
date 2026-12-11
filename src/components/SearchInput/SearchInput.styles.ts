import styled from 'styled-components';

export const InputWrapper = styled.div`
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
`;

export const SearchIcon = styled.svg`
  position: absolute;
  left: 12px;
  width: 18px;
  height: 18px;
  color: #94a3b8;
  pointer-events: none;
  transition: color 0.2s ease;

  ${InputWrapper}:focus-within & {
    color: var(--color-primary, #2457f5);
  }
`;

export const StyledInput = styled.input`
  width: 100%;
  height: 40px;
  padding: 0 12px 0 38px;

  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.9375rem;
  color: var(--color-text, #0f172a);
  background: transparent;
  border: none;
  outline: none;

  &::placeholder {
    color: #94a3b8;
    opacity: 1;
  }
`;
