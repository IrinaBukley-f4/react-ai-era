import styled from 'styled-components';

export const Wrapper = styled.section`
  max-width: 760px;
  margin: 0 auto;
  padding: 32px 16px;
  line-height: 1.6;
`;

export const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 16px;
`;

export const Lead = styled.p`
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 24px;
`;
