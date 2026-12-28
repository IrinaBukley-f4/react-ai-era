import styled from 'styled-components';

export const Wrapper = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
`;

export const Title = styled.h1`
  font-size: 1.75rem;
  margin: 0 0 24px;
`;

export const Grid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
`;

export const Card = styled.li`
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 16px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 12px;
`;

export const ProductTitle = styled.h3`
  font-size: 0.95rem;
  margin: 0 0 8px;
  color: ${({ theme }) => theme.colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const Price = styled.p`
  font-weight: 700;
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.accent};
  margin: 0 0 12px;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: auto;
`;

export const Button = styled.button<{ $active?: boolean }>`
  flex: 1;
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.85rem;
  background: ${({ theme, $active }) => ($active ? theme.colors.accentHover : theme.colors.accent)};
  color: #fff;

  &:disabled {
    background: ${({ theme }) => theme.colors.border};
    color: ${({ theme }) => theme.colors.muted};
    cursor: default;
  }
`;

export const FavButton = styled.button<{ $active?: boolean }>`
  width: 40px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.surface)};
  color: ${({ theme, $active }) => ($active ? '#fff' : theme.colors.text)};
`;

export const Empty = styled.div`
  padding: 48px 24px;
  text-align: center;
  color: ${({ theme }) => theme.colors.muted};
`;

export const EmptyLink = styled.span`
  display: inline-block;
  margin-top: 12px;
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: underline;
`;
