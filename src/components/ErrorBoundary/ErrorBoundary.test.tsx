import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';
import ErrorTrigger from '../ErrorTrigger/ErrorTrigger';

describe('ErrorBoundary & ErrorTrigger', () => {
  it('catches render errors from ErrorTrigger and resets on button click', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const onReset = vi.fn();

    render(
      <ErrorBoundary fallbackTitle="Тестовый заголовок ошибки" onReset={onReset}>
        <ErrorTrigger />
      </ErrorBoundary>,
    );

    const triggerBtn = screen.getByRole('button', { name: /проверить errorboundary/iu });
    fireEvent.click(triggerBtn);

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Тестовый заголовок ошибки')).toBeInTheDocument();
    expect(screen.getByText('Тестовая ошибка рендера компонента')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /попробовать снова/iu }));

    expect(onReset).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /проверить errorboundary/iu })).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
