import React from 'react';
import SavedLocationsItem from '../SavedLocationsItem/SavedLocationsItem';
import { EmptyState, ListWrapper } from './SavedLocationsList.styles';
import type { SavedLocation, SavedWeatherSnapshot } from '../../utils/types';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';

interface SavedLocationsListProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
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
          <ErrorBoundary key={location.id} fallbackTitle={`Ошибка карточки: ${location.name}`}>
            <SavedLocationsItem
              location={location}
              onRemove={onRemove}
              onRefetch={onRefetch}
              onFetchSuccess={onFetchSuccess}
              onFetchError={onFetchError}
            />
          </ErrorBoundary>
        ))
      )}
    </ListWrapper>
  );
};

export default SavedLocationsList;
