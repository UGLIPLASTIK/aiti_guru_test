import { Input } from '@heroui/react';
import DefaultContainer from '../../../shared/ui/DefaultContainer/DefaultContainer';
import SearchIcon from '../../../icons/SearchIcon';

const SearchBar = () => {
  return (
    <DefaultContainer>
      <div className="relative flex items-center">
        <h1 className="self-start font-bold text-xl">Товары</h1>
        <Input
          className="absolute left-1/2 -translate-x-1/2 w-2/3"
          startContent={<SearchIcon />}
          placeholder="Найти"
          type="string"
        />
      </div>
    </DefaultContainer>
  );
};

export default SearchBar;
