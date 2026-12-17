import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const glow = keyframes`
  0%, 100% { opacity: 0.55; }
  50% { opacity: 0.9; }
`;

export const NotFoundWrapper = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 48px 16px;
  text-align: center;
`;

export const ImageWrap = styled.div`
  position: relative;
  width: min(420px, 80vw);
  border-radius: 24px;
  padding: 16px;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(255, 203, 5, 0.18),
    rgba(59, 76, 202, 0.12) 55%,
    transparent 75%
  );
  animation: ${glow} 3.5s ease-in-out infinite;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 24px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(4px);
    z-index: -1;
  }
`;

export const NotFoundImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
  border-radius: 16px;
  background: #ffffff;          /* картинка с белым фоном — оставляем белую подложку */
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45);
  animation: ${float} 4s ease-in-out infinite;
`;

export const NotFoundCode = styled.h1`
  margin: 0;
  font-size: 4.5rem;
  font-weight: 900;
  letter-spacing: 6px;
  line-height: 1;
  background: linear-gradient(90deg, #ffcb05, #3b4cca, #ffcb05);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 32px rgba(255, 203, 5, 0.25);
`;

export const Message = styled.p`
  margin: 0;
  max-width: 520px;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #93a4c4;
`;

export const BackLink = styled(Link)`
  margin-top: 8px;
  padding: 12px 28px;
  border-radius: 999px;
  font-weight: 700;
  color: #0b1220;
  background: linear-gradient(90deg, #ffcb05, #ffd93d);
  box-shadow: 0 6px 24px rgba(255, 203, 5, 0.45);
  transition: transform 0.15s, box-shadow 0.15s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 32px rgba(255, 203, 5, 0.65);
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }
`;