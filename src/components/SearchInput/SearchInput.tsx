import React from 'react';
import { InputWrapper, SearchIcon, StyledInput } from './SearchInput.styles';

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const SearchInput: React.FC<SearchInputProps> = (props) => {
  return (
    <InputWrapper>
      <SearchIcon
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </SearchIcon>

      <StyledInput
        type="text"
        placeholder="Например, Минск или Токио..."
        aria-label="Поиск города"
        {...props}
      />
    </InputWrapper>
  );
};

export default SearchInput;
