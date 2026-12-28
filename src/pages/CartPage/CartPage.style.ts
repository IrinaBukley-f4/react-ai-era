import styled from 'styled-components';

export const Wrapper = styled.section`
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
`;

export const Title = styled.h1`
  font-size: 1.75rem;
  margin-bottom: 24px;
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Item = styled.li`
  display: grid;
  grid-template-columns: 80px 1fr auto auto;
  gap: 16px;
  align-items: center;
  padding: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
`;

export const ItemTitle = styled.h3`
  font-size: 1rem;
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
`;

export const ItemPrice = styled.p`
  margin: 4px 0 0;
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.9rem;
`;

export const QtyControl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const QtyButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.1rem;
  line-height: 1;
`;

export const QtyValue = styled.span`
  min-width: 24px;
  text-align: center;
  font-weight: 600;
`;

export const LineTotal = styled.p`
  margin: 0;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  min-width: 80px;
  text-align: right;
`;

export const RemoveButton = styled.button`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.85rem;
  text-decoration: underline;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Summary = styled.div`
  margin-top: 24px;
  padding: 16px 20px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

export const Total = styled.p`
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
`;

export const SummaryActions = styled.div`
  display: flex;
  gap: 12px;
`;

export const ClearButton = styled.button`
  padding: 10px 16px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
`;

export const CheckoutButton = styled.button`
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accent};
  color: #fff;
  font-weight: 600;
`;

export const Empty = styled.p`
  padding: 24px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;
