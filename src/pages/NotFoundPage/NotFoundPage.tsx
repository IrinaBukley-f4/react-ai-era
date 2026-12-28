import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Code, Text, Title, Wrapper } from './NotFoundPage.styles';

const HomeLink = styled(Link)`
  display: inline-block;
  padding: 10px 20px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.colors.accent};
  color: #fff;
  font-weight: 600;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;

export const NotFoundPage = () => {
  return (
    <Wrapper>
      <Code>404</Code>
      <Title>Страница не найдена</Title>
      <Text>
        Возможно, ссылка устарела или в адресе опечатка. Загляните в каталог — там всё на месте.
      </Text>
      <HomeLink to="/catalog">Перейти в каталог</HomeLink>
    </Wrapper>
  );
};
