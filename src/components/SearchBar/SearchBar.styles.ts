import styled from 'styled-components';

export const FormWrapper = styled.form`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;

  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  padding: 8px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus-within {
    border-color: var(--color-primary, #2457f5);
    box-shadow: 0 4px 20px rgba(36, 87, 245, 0.1);
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
  }
`;
