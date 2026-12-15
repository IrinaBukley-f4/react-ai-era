export const getWeatherInfo = (code: number) => {
  if (code === 0) return { label: 'Ясно', icon: '☀️' };
  if ([1, 2, 3].includes(code)) return { label: 'Облачно', icon: '⛅' };
  if ([45, 48].includes(code)) return { label: 'Туман', icon: '🌫️' };
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { label: 'Дождь', icon: '🌧️' };
  }
  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: 'Снег', icon: '❄️' };
  }
  if ([95, 96, 99].includes(code)) return { label: 'Гроза', icon: '⛈️' };

  return { label: 'Переменная облачность', icon: '🌤️' };
};
