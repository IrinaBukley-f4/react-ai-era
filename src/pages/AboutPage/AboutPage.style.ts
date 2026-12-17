import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Wrapper = styled.section`
  max-width: 760px;
  margin: 0 auto;
  padding: 40px 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Title = styled.h1`
  margin: 0;
  text-align: center;
  font-size: 2.4rem;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #ffcb05, #3b4cca, #ffcb05);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const Subtitle = styled.p`
  margin: 0;
  text-align: center;
  color: #93a4c4;
  font-size: 1rem;
`;

export const Card = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  padding: 24px;
  background: linear-gradient(135deg, #16213a, #0b1220);
  border: 2px solid #ffcb05;
  border-radius: 18px;
  box-shadow: 0 0 24px rgba(255, 203, 5, 0.35);

  @media (max-width: 600px) {
    flex-direction: column;
    text-align: center;
  }
`;

export const Avatar = styled.div`
  width: 104px;
  height: 104px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #ffffff;
  box-shadow: 0 0 28px rgba(255, 203, 5, 0.55);
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 35% 30%, #ffcb05, #3b4cca 70%);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Name = styled.h2`
  margin: 0;
  font-size: 1.5rem;
  color: #e8eefc;
`;

export const Role = styled.p`
  margin: 0;
  font-weight: 600;
  color: #ffcb05;
`;

export const Bio = styled.p`
  margin: 0;
  line-height: 1.65;
  color: #93a4c4;

  code {
    padding: 1px 6px;
    border-radius: 4px;
    background: #1f2d4d;
    color: #ffcb05;
    font-size: 0.9em;
  }
`;

export const MagicLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  align-self: center;
  padding: 12px 28px;
  border-radius: 999px;
  font-weight: 800;
  letter-spacing: 0.4px;
  color: #0b1220;
  background: linear-gradient(90deg, #ffcb05, #ffd93d);
  box-shadow: 0 6px 24px rgba(255, 203, 5, 0.45);
  transition:
    transform 0.15s,
    box-shadow 0.15s;

  &:hover {
    transform: translateY(-2px) scale(1.02);
    box-shadow: 0 10px 32px rgba(255, 203, 5, 0.65);
  }
`;

export const BackLink = styled(Link)`
  align-self: center;
  font-weight: 600;
  color: #4f63e0;
  transition: color 0.15s;

  &:hover {
    color: #ffcb05;
    text-decoration: underline;
  }
`;
