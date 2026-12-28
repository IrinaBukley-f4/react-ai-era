import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(11, 18, 32, 0.75);
  backdrop-filter: blur(4px);
  animation: ${fadeIn} 0.15s ease-out;
`;

export const Panel = styled.div`
  position: relative;
  width: 100%;
  max-width: 460px;
  max-height: 90vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 28px 24px 24px;
  background: linear-gradient(180deg, #16213a, #0b1220);
  border: 2px solid #ffcb05;
  border-radius: 20px;
  box-shadow:
    0 0 40px rgba(255, 203, 5, 0.35),
    0 20px 60px rgba(0, 0, 0, 0.6);
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  border: 2px solid #2b3a5c;
  background: #16213a;
  color: #93a4c4;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    color 0.15s,
    border-color 0.15s,
    transform 0.15s;

  &:hover {
    color: #ef4444;
    border-color: #ef4444;
    transform: scale(1.05);
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }
`;

export const Spinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #2b3a5c;
  border-top-color: #ffcb05;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

export const ErrorText = styled.p`
  margin: 0;
  padding: 12px 16px;
  border-radius: 12px;
  border: 2px solid #ef4444;
  background: #16213a;
  color: #e8eefc;
  text-align: center;

  &::before {
    content: '⚠ ';
    color: #ef4444;
  }
`;

export const PokemonImage = styled.img`
  width: 160px;
  height: 160px;
  object-fit: contain;
  image-rendering: pixelated;
  background: radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.1), transparent 70%);
  border-radius: 16px;
`;

export const PokemonName = styled.h2`
  margin: 0;
  font-size: 1.6rem;
  font-weight: 900;
  text-transform: capitalize;
  color: #ffcb05;
  letter-spacing: 0.5px;
`;

export const InfoRow = styled.p`
  margin: 0;
  font-size: 0.95rem;
  color: #93a4c4;
  text-align: center;

  strong {
    color: #e8eefc;
    text-transform: capitalize;
  }
`;

export const TypeBadge = styled.span<{ $type?: string }>`
  display: inline-block;
  padding: 2px 10px;
  margin: 0 4px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #0b1220;
  background: ${({ $type }) => {
    switch ($type) {
      case 'fire':
        return '#ff7c2a';
      case 'water':
        return '#3b82f6';
      case 'grass':
        return '#4caf50';
      case 'electric':
        return '#f7d02c';
      default:
        return '#4f63e0';
    }
  }};
`;

export const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
`;

export const StatsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const StatRow = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: #93a4c4;
`;

export const StatName = styled.span`
  width: 90px;
  text-transform: capitalize;
  color: #e8eefc;
`;

export const StatBarTrack = styled.div`
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: #1f2d4d;
  overflow: hidden;
`;

export const StatBarFill = styled.div<{ $value: number }>`
  height: 100%;
  width: ${({ $value }) => Math.min(100, ($value / 255) * 100)}%;
  background: linear-gradient(90deg, #ffcb05, #f7d02c);
  border-radius: 999px;
`;

export const StatValue = styled.span`
  width: 32px;
  text-align: right;
  color: #e8eefc;
  font-weight: 600;
`;
