export interface HttpError extends Error {
  status: number;
}

export const createHttpError = (status: number): HttpError => {
  const error = new Error(`HTTP Error ${status}`) as HttpError;
  error.name = 'HttpError';
  error.status = status;
  return error;
};

const isHttpError = (error: unknown): error is HttpError => {
  return (
    error instanceof Error && 'status' in error && typeof (error as HttpError).status === 'number'
  );
};

export const getErrorMessage = (error: unknown): string => {
  if (isHttpError(error)) {
    if (error.status === 404) {
      return 'Город не найден. Проверьте правильность написания.';
    }
    if (error.status >= 500) {
      return 'Сервис погоды временно недоступен. Попробуйте позже.';
    }
    return `Ошибка сервера (${error.status}). Попробуйте позже.`;
  }

  if (error instanceof TypeError) {
    return 'Ошибка сети. Проверьте подключение к интернету.';
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Не удалось загрузить данные о погоде.';
};
