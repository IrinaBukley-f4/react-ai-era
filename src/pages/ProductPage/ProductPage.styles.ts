import styled from 'styled-components';

export const Wrapper = styled.section`
  max-width: 1000px;
  margin: 0 auto;
  padding: 24px;
`;

export const BackLink = styled.span`
  display: inline-block;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.colors.muted};
  text-decoration: underline;
`;

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const Image = styled.img`
  width: 100%;
  max-height: 420px;
  object-fit: contain;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 24px;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Category = styled.span`
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.muted};
`;

export const Title = styled.h1`
  font-size: 1.5rem;
  margin: 0;
`;

export const Price = styled.p`
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  margin: 0;
`;

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.6;
  margin: 0;
`;

export const Rating = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 0.9rem;
  margin: 0;
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const Button = styled.button`
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accent};
  color: #fff;
  font-weight: 600;

  &:disabled {
    background: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.muted};
  }
`;

export const FavButton = styled.button<{ $active?: boolean }>`
  width: 44px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.surface)};
  color: ${({ theme, $active }) => ($active ? '#fff' : theme.colors.text)};
`;

export const QtyControl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const QtyButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
`;

export const QtyValue = styled.span`
  min-width: 24px;
  text-align: center;
  font-weight: 600;
`;

export const NotFound = styled.p`
  padding: 24px;
  color: ${({ theme }) => theme.colors.muted};
`;
