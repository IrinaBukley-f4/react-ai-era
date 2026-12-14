import styled from 'styled-components';

export const MainWrapper = styled.main`
  flex: 1;
  min-height: 0;
  width: 100%;
  display: flex;
  overflow: hidden;
  @media (max-width: 900px) {
    height: auto;
    overflow: visible;
  }
`;

export const MainContainer = styled.div`
  max-width: 1200px;
  width: 100%;
  height: 100%;
  margin: 0 auto;
  padding: 24px;

  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
  min-height: 0;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    height: auto;
    overflow: visible;
  }
`;

export const LeftColumn = styled.section`
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
  overflow-y: auto;
  padding-right: 4px;
  @media (max-width: 900px) {
    height: auto;
    max-height: none;
    overflow-y: visible;
  }
`;

export const RightColumn = styled.aside`
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  padding-right: 6px;

  display: flex;
  flex-direction: column;
  gap: 16px;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(100, 116, 139, 0.3);
    border-radius: 3px;
  }

  @media (max-width: 900px) {
    height: auto;
    max-height: none;
    overflow-y: visible;
  }
`;

export const ListTitle = styled.h2`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  line-height: 1.2;
`;
