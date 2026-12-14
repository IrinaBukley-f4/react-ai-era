import React, { useState } from 'react';

interface ErrorTriggerProps {
  className?: string;
}

const ErrorTrigger: React.FC<ErrorTriggerProps> = ({ className }) => {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Тестовая ошибка рендера компонента');
  }

  return (
    <button type="button" className={className} onClick={() => setShouldThrow(true)}>
      Проверить ErrorBoundary
    </button>
  );
};

export default ErrorTrigger;
