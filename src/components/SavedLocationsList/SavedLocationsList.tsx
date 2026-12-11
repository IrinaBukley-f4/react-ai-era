import React from 'react';
import SavedLocationsItem, { type SavedLocation } from '../SavedLocationsItem/SavedLocationsItem';
import { ListWrapper } from './SavedLocationsList.styles';

const MOCK_LOCATIONS: SavedLocation[] = [
  {
    id: '1',
    name: 'Минск',
    latitude: 53.9,
    longitude: 27.56,
    units: 'metric',
    weather: { tempC: 18, code: 1, fetchedAt: Date.now() },
    status: 'success',
  },
  {
    id: '2',
    name: 'Лондон',
    latitude: 51.5,
    longitude: -0.12,
    units: 'metric',
    weather: { tempC: 14, code: 61, fetchedAt: Date.now() },
    status: 'success',
  },
  {
    id: '3',
    name: 'Нью-Йорк',
    latitude: 40.71,
    longitude: -74.0,
    units: 'imperial',
    weather: { tempC: 22, code: 0, fetchedAt: Date.now() },
    status: 'success',
  },
  {
    id: '4',
    name: 'Токио',
    latitude: 35.68,
    longitude: 139.69,
    units: 'metric',
    weather: { tempC: 25, code: 2, fetchedAt: Date.now() },
    status: 'success',
  },
  {
    id: '3',
    name: 'Нью-Йорк',
    latitude: 40.71,
    longitude: -74.0,
    units: 'imperial',
    weather: { tempC: 22, code: 0, fetchedAt: Date.now() },
    status: 'success',
  },
  {
    id: '4',
    name: 'Токио',
    latitude: 35.68,
    longitude: 139.69,
    units: 'metric',
    weather: { tempC: 25, code: 2, fetchedAt: Date.now() },
    status: 'success',
  },
];

const SavedLocationsList: React.FC = () => {
  return (
    <ListWrapper>
      {MOCK_LOCATIONS.map((location) => (
        <SavedLocationsItem key={location.id} location={location} />
      ))}
    </ListWrapper>
  );
};

export default SavedLocationsList;
