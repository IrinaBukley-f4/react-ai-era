import React from 'react';
import { getWeatherInfo } from '../../utils/weather-code';
import {
  ItemCard,
  CardTop,
  TitleGroup,
  CityName,
  UpdatedText,
  ActionsGroup,
  IconButton,
  CardBottom,
  TempValue,
  ConditionTag,
  SkeletonBar,
  ErrorText,
  RetryButton,
} from './SavedLocationsItem.styles';
import type { SavedLocation, SavedWeatherSnapshot } from '../../utils/types';
import RefreshIcon from './RefreshIcon';
import DeleteIcon from './DeleteIcon';
import { useLocationItemFetch } from '../../hooks/useLocationItemFetch';

interface SavedLocationsItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
  onStartFetch: (id: string) => void;
  onFetchSuccess: (id: string, weather: SavedWeatherSnapshot) => void;
  onFetchError: (id: string, error: string) => void;
}

const LoadingCard: React.FC<{ name: string; onRemove: () => void }> = ({ name, onRemove }) => (
  <ItemCard aria-busy="true">
    <CardTop>
      <TitleGroup>
        <CityName>{name}</CityName>
        <SkeletonBar $width="90px" $height="14px" />
      </TitleGroup>
      <ActionsGroup>
        <IconButton type="button" $variant="delete" onClick={onRemove} aria-label="Удалить">
          <DeleteIcon />
        </IconButton>
      </ActionsGroup>
    </CardTop>
    <CardBottom>
      <SkeletonBar $width="72px" $height="32px" />
      <SkeletonBar $width="96px" $height="30px" />
    </CardBottom>
  </ItemCard>
);

const ErrorCard: React.FC<{
  name: string;
  error?: string;
  onRefetch: () => void;
  onRemove: () => void;
}> = ({ name, error, onRefetch, onRemove }) => (
  <ItemCard role="alert">
    <CardTop>
      <TitleGroup>
        <CityName>{name}</CityName>
      </TitleGroup>
      <ActionsGroup>
        <IconButton type="button" $variant="delete" onClick={onRemove} aria-label="Удалить">
          <DeleteIcon />
        </IconButton>
      </ActionsGroup>
    </CardTop>
    <CardBottom>
      <ErrorText>{error || 'Не удалось загрузить'}</ErrorText>
      <RetryButton type="button" onClick={onRefetch}>
        Повторить
      </RetryButton>
    </CardBottom>
  </ItemCard>
);

const SavedLocationsItem: React.FC<SavedLocationsItemProps> = ({
  location,
  onRemove,
  onRefetch,
  onFetchSuccess,
  onFetchError,
}) => {
  const { id, name, country, units, status, weather, error } = location;

  useLocationItemFetch(location, onFetchSuccess, onFetchError);

  if (status === 'idle' || status === 'loading') {
    return <LoadingCard name={name} onRemove={() => onRemove(id)} />;
  }

  if (status === 'error') {
    return (
      <ErrorCard
        name={name}
        error={error}
        onRefetch={() => onRefetch(id)}
        onRemove={() => onRemove(id)}
      />
    );
  }

  const tempUnit = units === 'imperial' ? '°F' : '°C';
  const displayTemp = weather
    ? units === 'imperial'
      ? Math.round((weather.tempC * 9) / 5 + 32)
      : Math.round(weather.tempC)
    : null;
  const condition = weather ? getWeatherInfo(weather.code) : null;

  return (
    <ItemCard>
      <CardTop>
        <TitleGroup>
          <CityName>
            {name}
            {country ? `, ${country}` : ''}
          </CityName>
          {weather && (
            <UpdatedText>
              Обновлено в{' '}
              {new Date(weather.fetchedAt).toLocaleTimeString('ru-RU', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </UpdatedText>
          )}
        </TitleGroup>
        <ActionsGroup>
          <IconButton
            type="button"
            $variant="refresh"
            onClick={() => onRefetch(id)}
            aria-label="Обновить"
          >
            <RefreshIcon />
          </IconButton>
          <IconButton
            type="button"
            $variant="delete"
            onClick={() => onRemove(id)}
            aria-label="Удалить"
          >
            <DeleteIcon />
          </IconButton>
        </ActionsGroup>
      </CardTop>

      {weather && condition && (
        <CardBottom>
          <TempValue>
            {displayTemp}
            {tempUnit}
          </TempValue>
          <ConditionTag>
            <span aria-label={condition.label}>{condition.icon}</span>
            <span>{condition.label}</span>
          </ConditionTag>
        </CardBottom>
      )}
    </ItemCard>
  );
};

export default SavedLocationsItem;
