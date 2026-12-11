import styled from 'styled-components';

export const CardWrapper = styled.article`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);

  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

export const LocationInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CityTitle = styled.h2`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  line-height: 1.2;
`;

export const CountryText = styled.span`
  font-size: 0.9375rem;
  color: var(--color-text-muted, #64748b);
`;

export const SaveButton = styled.button<{ $isSaved?: boolean }>`
  padding: 8px 14px;
  border-radius: 10px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  background: ${({ $isSaved }) =>
    $isSaved ? 'rgba(245, 147, 0, 0.12)' : 'rgba(36, 87, 245, 0.08)'};
  color: ${({ $isSaved }) => ($isSaved ? '#D97706' : 'var(--color-primary, #2457F5)')};
  border: 1px solid
    ${({ $isSaved }) => ($isSaved ? 'rgba(245, 147, 0, 0.35)' : 'rgba(36, 87, 245, 0.2)')};

  &:hover {
    transform: translateY(-1px);
    background: ${({ $isSaved }) =>
      $isSaved ? 'rgba(245, 147, 0, 0.18)' : 'rgba(36, 87, 245, 0.14)'};
  }
`;

export const MainWeatherRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
`;

export const TemperatureValue = styled.div`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-text, #0f172a);
  font-variant-numeric: tabular-nums;
`;

export const ConditionBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: #f4f7fb;
  border-radius: 14px;
  border: 1px solid #e2e8f0;

  span:first-child {
    font-size: 1.75rem;
    line-height: 1;
  }

  span:last-child {
    font-size: 0.9375rem;
    font-weight: 600;
    color: var(--color-text, #0f172a);
  }
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
`;

export const MetricBox = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px 16px;

  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const MetricLabel = styled.span`
  font-size: 0.8125rem;
  color: var(--color-text-muted, #64748b);
`;

export const MetricValue = styled.span`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  font-variant-numeric: tabular-nums;
`;
