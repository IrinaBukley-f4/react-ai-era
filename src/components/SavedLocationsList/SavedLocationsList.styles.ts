import styled from 'styled-components';

export const ListWrapper = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;

  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;
export const EmptyState = styled.p`
  margin: 0;
  padding: 16px;
  text-align: center;
  font-size: 0.875rem;
  color: var(--color-text-muted, #64748b);
`;
