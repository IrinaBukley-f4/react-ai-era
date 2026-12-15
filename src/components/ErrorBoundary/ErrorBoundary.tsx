import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { FallbackCard, FallbackTitle, FallbackMessage, ResetButton } from './ErrorBoundary.styles';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Произошла непредвиденная ошибка',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
    this.props.onReset?.();
  };

  render(): ReactNode {
    const { hasError, errorMessage } = this.state;
    const { children, fallbackTitle = 'Что-то пошло не так' } = this.props;

    if (hasError) {
      return (
        <FallbackCard role="alert">
          <FallbackTitle>{fallbackTitle}</FallbackTitle>
          <FallbackMessage>{errorMessage}</FallbackMessage>
          <ResetButton type="button" onClick={this.handleReset}>
            Попробовать снова
          </ResetButton>
        </FallbackCard>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
