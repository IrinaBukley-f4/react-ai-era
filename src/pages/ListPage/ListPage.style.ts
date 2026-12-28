import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Wrapper = styled.section`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 48px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  box-sizing: border-box;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 2rem;
  font-weight: 900;
  letter-spacing: 1px;
  background: linear-gradient(90deg, #ffcb05, #3b4cca, #ffcb05);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const SearchInput = styled.input`
  width: min(320px, 100%);
  padding: 12px 18px;
  border-radius: 999px;
  border: 2px solid #2b3a5c;
  background: #16213a;
  color: #e8eefc;
  font-size: 0.95rem;
  outline: none;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;

  &::placeholder {
    color: #93a4c4;
  }

  &:focus {
    border-color: #ffcb05;
    box-shadow: 0 0 0 3px rgba(255, 203, 5, 0.25);
  }
`;

export const CardsGrid = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const CardItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 14px 12px;
  background: #16213a;
  border: 2px solid #2b3a5c;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  transition:
    transform 0.15s,
    border-color 0.15s,
    box-shadow 0.15s;
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    border-color: #ffcb05;
    box-shadow: 0 0 24px rgba(255, 203, 5, 0.35);
  }
`;

export const CardLink = styled(Link)<{ $selected?: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #16213a;
  border: 2px solid ${({ $selected }) => ($selected ? '#ffcb05' : '#2b3a5c')};
  border-radius: 16px;
  box-shadow: ${({ $selected }) =>
    $selected ? '0 0 24px rgba(255, 203, 5, 0.35)' : '0 8px 20px rgba(0, 0, 0, 0.3)'};
  text-decoration: none;
  color: inherit;
  transition:
    transform 0.15s,
    border-color 0.15s,
    box-shadow 0.15s;

  &:hover {
    transform: translateY(-3px);
    border-color: #ffcb05;
    box-shadow: 0 0 24px rgba(255, 203, 5, 0.35);
  }
`;

export const CardImage = styled.img`
  width: 100%;
  max-width: 120px;
  height: 120px;
  object-fit: contain;
  image-rendering: pixelated;
  display: block;
  background: radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.1), transparent 70%);
  border-radius: 12px;
`;

export const CardName = styled.p`
  margin: 0;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: capitalize;
  text-align: center;
  color: #e8eefc;
`;

export const Pagination = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 8px;
`;

export const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 38px;
  padding: 8px 12px;
  border-radius: 999px;
  border: 2px solid #2b3a5c;
  background: ${({ $active }) => ($active ? '#ffcb05' : '#16213a')};
  color: ${({ $active }) => ($active ? '#0b1220' : '#e8eefc')};
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s,
    transform 0.15s;

  &:hover:not(:disabled) {
    border-color: #ffcb05;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }
`;

export const PageEllipsis = styled.span`
  padding: 8px 4px;
  color: #93a4c4;
  font-weight: 700;
  user-select: none;
`;

export const StateMessage = styled.p`
  margin: 0;
  text-align: center;
  color: #93a4c4;
  font-size: 1rem;
  padding: 16px 0;
`;

export const ErrorBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  margin: 0 auto;
  max-width: 480px;
  width: 100%;
  background: #16213a;
  border: 2px solid #ef4444;
  border-radius: 16px;
  box-shadow: 0 0 24px rgba(239, 68, 68, 0.25);
  text-align: center;
`;

export const ErrorText = styled.p`
  margin: 0;
  color: #e8eefc;
  font-size: 0.95rem;
  line-height: 1.5;

  &::before {
    content: '⚠ ';
    color: #ef4444;
  }
`;

export const ResetButton = styled.button`
  padding: 10px 22px;
  border-radius: 999px;
  border: 2px solid #ffcb05;
  background: transparent;
  color: #ffcb05;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s,
    transform 0.15s;

  &:hover {
    background: #ffcb05;
    color: #0b1220;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #ffcb05;
    outline-offset: 2px;
  }
`;
