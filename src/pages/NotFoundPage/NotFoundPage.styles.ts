import styled from 'styled-components';

export const Wrapper = styled.section`
  max-width: 600px;
  margin: 0 auto;
  padding: 64px 24px;
  text-align: center;
`;

export const Code = styled.h1`
  font-size: 5rem;
  line-height: 1;
  margin: 0 0 16px;
  color: ${({ theme }) => theme.colors.accent};
`;

export const Title = styled.h2`
  font-size: 1.5rem;
  margin: 0 0 12px;
`;

export const Text = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  margin: 0 0 24px;
`;

export const HomeLink = styled.a`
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
