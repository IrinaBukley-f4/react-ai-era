import type { ChangeEvent } from 'react';
import type { Units } from '../../utils/types';
import { StyledSelect } from './SearchSelect.styles';

interface SearchSelectProps {
  value: Units;
  onChange: (units: Units) => void;
}

const SearchSelect = ({ value, onChange }: SearchSelectProps) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as Units);
  };

  return (
    <StyledSelect value={value} onChange={handleChange}>
      <option value="metric">°C</option>
      <option value="imperial">F</option>
    </StyledSelect>
  );
};

export default SearchSelect;
