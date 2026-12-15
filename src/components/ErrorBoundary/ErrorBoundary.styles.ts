import styled from 'styled-components';

export const FallbackCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 20px;
  border-radius: 20px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  text-align: center;
`;

export const FallbackTitle = styled.h3`
  margin: 0;
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1rem;
  font-weight: 700;
  color: #991b1b;
`;

export const FallbackMessage = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: #b91c1c;
`;

export const ResetButton = styled.button`
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid #fca5a5;
  background: #ffffff;
  color: #991b1b;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #fee2e2;
    border-color: #f87171;
  }
`;
