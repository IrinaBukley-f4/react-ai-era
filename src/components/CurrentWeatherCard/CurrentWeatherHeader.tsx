import {
  CardHeader,
  LocationInfo,
  CityTitle,
  CountryText,
  SaveButton,
} from './CurrentWeatherCard.styles';

const CurrentWeatherHeader: React.FC<{
  cityName: string;
  country?: string;
  isSaved: boolean;
  onToggleSave?: () => void;
}> = ({ cityName, country, isSaved, onToggleSave }) => (
  <CardHeader>
    <LocationInfo>
      <CityTitle>
        {cityName}
        {country ? `, ${country}` : ''}
      </CityTitle>
      {country && <CountryText>{country}</CountryText>}
    </LocationInfo>
    <SaveButton type="button" $isSaved={isSaved} onClick={onToggleSave}>
      {isSaved ? '★ Сохранено' : '☆ Сохранить'}
    </SaveButton>
  </CardHeader>
);
export default CurrentWeatherHeader;
