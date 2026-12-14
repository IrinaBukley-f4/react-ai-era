import React from 'react';
import SavedLocationsItem from '../SavedLocationsItem/SavedLocationsItem';
import { EmptyState, ListWrapper } from './SavedLocationsList.styles';
import type { SavedLocation, SavedWeatherSnapshot } from '../../utils/types';

interface SavedLocationsListProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
  onStartFetch: (id: string) => void;
  onFetchSuccess: (id: string, weather: SavedWeatherSnapshot) => void;
  onFetchError: (id: string, error: string) => void;
}

const SavedLocationsList: React.FC<SavedLocationsListProps> = ({
  locations,
  onRemove,
  onRefetch,
  onFetchSuccess,
  onFetchError,
}) => {
  return (
    <ListWrapper>
      {locations.length === 0 ? (
        <EmptyState>Список пуст. Нажмите «Сохранить» на карточке погоды.</EmptyState>
      ) : (
        locations.map((location) => (
          <SavedLocationsItem
            key={location.id}
            location={location}
            onRemove={onRemove}
            onRefetch={onRefetch}
            onStartFetch={onRefetch}
            onFetchSuccess={onFetchSuccess}
            onFetchError={onFetchError}
          />
        ))
      )}
    </ListWrapper>
  );
};

export default SavedLocationsList;
