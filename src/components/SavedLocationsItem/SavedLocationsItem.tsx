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
} from './SavedLocationsItem.styles';
import type { SavedLocation } from '../../utils/types';
import RefreshIcon from './RefreshIcon';
import DeleteIcon from './DeleteIcon';

interface SavedLocationsItemProps {
  location: SavedLocation;
}

const SavedLocationsItem: React.FC<SavedLocationsItemProps> = ({ location }) => {
  const { name, units, weather } = location;

  const tempC = weather?.tempC ?? 0;
  const displayTemp = units === 'imperial' ? Math.round((tempC * 9) / 5 + 32) : Math.round(tempC);
  const unitSymbol = units === 'imperial' ? '°F' : '°C';

  const { label, icon } = getWeatherInfo(weather?.code ?? 0);

  return (
    <ItemCard>
      <CardTop>
        <TitleGroup>
          <CityName>{name}</CityName>
          <UpdatedText>Обновлено в 14:30</UpdatedText>
        </TitleGroup>

        <ActionsGroup>
          <IconButton type="button" $variant="refresh" title="Обновить" aria-label="Обновить">
            <RefreshIcon />
          </IconButton>

          <IconButton type="button" $variant="delete" title="Удалить" aria-label="Удалить">
            <DeleteIcon />
          </IconButton>
        </ActionsGroup>
      </CardTop>

      <CardBottom>
        <TempValue>
          {displayTemp}
          {unitSymbol}
        </TempValue>

        <ConditionTag>
          <span>{icon}</span>
          <span>{label}</span>
        </ConditionTag>
      </CardBottom>
    </ItemCard>
  );
};

export default SavedLocationsItem;
