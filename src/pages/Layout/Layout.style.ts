import styled from 'styled-components';

export const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const Main = styled.main`
  flex: 1;                 /* ключевое: растягивается и толкает футер вниз */
  padding: 24px;
  display: flex;
  flex-direction: column;
`;