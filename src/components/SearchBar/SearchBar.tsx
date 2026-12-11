import Button from '../Button/Button';
import SearchInput from '../SearchInput/SearchInput';
import SearchSelect from '../SearchSelect/SearchSelect';
import { FormWrapper } from './SearchBar.styles';

const SearchBar = () => {
  return (
    <FormWrapper action="">
      <SearchInput />
      <SearchSelect />
      <Button />
    </FormWrapper>
  );
};

export default SearchBar;
