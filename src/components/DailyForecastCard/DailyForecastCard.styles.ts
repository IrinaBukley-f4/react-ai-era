import styled from 'styled-components';

export const ForecastWrapper = styled.section`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 20px;
  padding: 20px 24px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);

  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ForecastTitle = styled.h3`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
`;

export const DaysList = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const DayCard = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
`;

export const DayName = styled.span`
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-muted, #64748b);
`;

export const DayIcon = styled.span`
  font-size: 1.75rem;
  line-height: 1;
`;

export const TempRange = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 0.9375rem;
  font-variant-numeric: tabular-nums;
`;

export const MaxTemp = styled.span`
  font-weight: 800;
  color: var(--color-text, #0f172a);
`;

export const MinTemp = styled.span`
  font-weight: 600;
  color: var(--color-text-muted, #64748b);
`;
