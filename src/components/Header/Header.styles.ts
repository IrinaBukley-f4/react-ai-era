import styled from 'styled-components';

export const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;

  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
  background: linear-gradient(90deg, #eef4ff 0%, #ffffff 50%, #fff8ee 100%);
  border-bottom: 2px solid rgba(36, 87, 245, 0.15);
`;

export const HeaderContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  img {
    height: 36px;
    width: auto;
  }

  span {
    font-size: 1.25rem;
    font-weight: 700;
    color: #0f172a;
    letter-spacing: -0.02em;
  }
`;

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  img {
    height: 20px;
    width: auto;
  }
`;
