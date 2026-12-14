import { describe, expect, it } from 'vitest';
import { createHttpError, getErrorMessage } from './error-mes';

describe('createHttpError', () => {
  it('creates an Error instance with status and HttpError name', () => {
    const error = createHttpError(404);

    expect(error).toBeInstanceOf(Error);
    expect(error.name).toBe('HttpError');
    expect(error.status).toBe(404);
  });
});

describe('getErrorMessage', () => {
  it('returns not found message for HTTP 404', () => {
    expect(getErrorMessage(createHttpError(404))).toBe(
      'Город не найден. Проверьте правильность написания.',
    );
  });

  it.each([500, 503])('returns unavailable message for HTTP %i', (status) => {
    expect(getErrorMessage(createHttpError(status))).toBe(
      'Сервис погоды временно недоступен. Попробуйте позже.',
    );
  });

  it('returns status code message for other HTTP errors', () => {
    expect(getErrorMessage(createHttpError(418))).toBe('Ошибка сервера (418). Попробуйте позже.');
  });

  it('returns network error message for TypeError', () => {
    expect(getErrorMessage(new TypeError('Failed to fetch'))).toBe(
      'Ошибка сети. Проверьте подключение к интернету.',
    );
  });

  it('returns error.message for standard Error instances', () => {
    expect(getErrorMessage(new Error('Some error'))).toBe('Some error');
  });

  it('returns fallback message when Error has an empty message', () => {
    expect(getErrorMessage(new Error(''))).toBe('Не удалось загрузить данные о погоде.');
  });

  it('returns fallback message for non-Error values', () => {
    expect(getErrorMessage('string')).toBe('Не удалось загрузить данные о погоде.');
  });
});
