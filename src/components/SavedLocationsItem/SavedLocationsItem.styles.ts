import styled, { keyframes } from 'styled-components';

export const ListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
`;

export const ItemCard = styled.article`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 20px;
  padding: 20px;
  min-height: 148px;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;

  &:hover {
    border-color: var(--color-primary, #2457f5);
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.07);
  }
`;

export const CardTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;

export const CityName = styled.h3`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text, #0f172a);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const UpdatedText = styled.span`
  font-size: 0.75rem;
  color: var(--color-text-muted, #64748b);
`;

export const ActionsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

export const IconButton = styled.button<{ $variant: 'refresh' | 'delete' }>`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: var(--color-text-muted, #64748b);

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${({ $variant }) =>
      $variant === 'delete' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(36, 87, 245, 0.1)'};
    border-color: ${({ $variant }) =>
      $variant === 'delete' ? 'rgba(239, 68, 68, 0.35)' : 'rgba(36, 87, 245, 0.35)'};
    color: ${({ $variant }) =>
      $variant === 'delete' ? '#EF4444' : 'var(--color-primary, #2457F5)'};
  }

  svg {
    width: 15px;
    height: 15px;
  }
`;

export const CardBottom = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
`;

export const TempValue = styled.div`
  font-family: var(--font-heading, 'Manrope', sans-serif);
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
  color: var(--color-text, #0f172a);
  font-variant-numeric: tabular-nums;
`;

export const ConditionTag = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 10px;
  background: #f4f7fb;
  border: 1px solid #e2e8f0;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text, #0f172a);
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
`;

export const SkeletonBar = styled.div<{ $width?: string; $height?: string }>`
  width: ${({ $width }) => $width ?? '100px'};
  height: ${({ $height }) => $height ?? '24px'};
  border-radius: 8px;
  background-color: #e2e8f0;
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

export const ErrorText = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #dc2626;
`;

export const RetryButton = styled.button`
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: var(--color-text, #0f172a);
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-primary, #2457f5);
    color: var(--color-primary, #2457f5);
  }
`;
