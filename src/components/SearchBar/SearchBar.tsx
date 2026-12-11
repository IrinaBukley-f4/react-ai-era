import { useState, type SyntheticEvent } from 'react';
import Button from '../Button/Button';
import SearchInput from '../SearchInput/SearchInput';
import SearchSelect from '../SearchSelect/SearchSelect';
import { FormWrapper } from './SearchBar.styles';
import type { SearchPayload, Units } from '../../utils/types';

interface SearchBarProps {
  units: Units;
  onSearch: (payload: SearchPayload) => void;
  onUnitsChange: (units: Units) => void;
}

const SearchBar = ({ onSearch, onUnitsChange, units }: SearchBarProps) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    onSearch({ city: trimmedCity, units });
    setCity('');
  };

  return (
    <FormWrapper onSubmit={handleSubmit}>
      <SearchInput value={city} onChange={(e) => setCity(e.target.value)} />
      <SearchSelect value={units} onChange={onUnitsChange} />
      <Button />
    </FormWrapper>
  );
};

export default SearchBar;
