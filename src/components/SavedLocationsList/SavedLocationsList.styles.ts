import styled from 'styled-components';

export const ListWrapper = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  @media (max-width: 900px) {
    max-height: none;
    overflow-y: visible;
  }
`;
export const EmptyState = styled.p`
  margin: 15px 0 0 0;
  padding: 16px;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-text-muted, #64748b);
`;
