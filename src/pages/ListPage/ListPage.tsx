import { useDeferredValue } from 'react';
import { Outlet, useSearchParams, Link } from 'react-router-dom';
import { useCharacters } from '../../hooks/useCharacters';

import {
  Wrapper,
  Title,
  SearchBar,
  SearchInput,
  CardsGrid,
  CardItem,
  CardImage,
  CardName,
  Pagination,
  PageButton,
  StateMessage,
  PageEllipsis,
  ErrorBox,
  ErrorText,
  ResetButton,
} from './ListPage.style';

const LIMIT = 12;

const getPages = (current: number, total: number): (number | '…')[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '…')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('…');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('…');
  pages.push(total);
  return pages;
};

const SearchSection = ({
  search,
  onSearchChange,
}: {
  search: string;
  onSearchChange: (next: string) => void;
}) => (
  <SearchBar>
    <SearchInput
      type="text"
      placeholder="Поиск Pokémon"
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  </SearchBar>
);

const CharactersGrid = ({
  characters,
  page,
  deferredSearch,
}: {
  characters: { id: number; name: string; image: string }[];
  page: number;
  deferredSearch: string;
}) => (
  <CardsGrid>
    {characters.map((c) => (
      <CardItem key={c.id}>
        <Link
          to={`/character/${c.id}?page=${page}${deferredSearch ? `&search=${deferredSearch}` : ''}`}
        >
          <CardImage
            src={c.image}
            alt={c.name}
            onError={(e) => {
              e.currentTarget.src = '/favicon.svg';
            }}
          />
          <CardName>{c.name}</CardName>
        </Link>
      </CardItem>
    ))}
  </CardsGrid>
);

const PaginationControls = ({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (next: number) => void;
}) => (
  <Pagination>
    <PageButton onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
      ← Назад
    </PageButton>

    {getPages(page, totalPages).map((p, idx) =>
      p === '…' ? (
        <PageEllipsis key={`e-${idx}`}>…</PageEllipsis>
      ) : (
        <PageButton key={p} $active={p === page} onClick={() => onPageChange(p)}>
          {p}
        </PageButton>
      ),
    )}

    <PageButton onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
      Вперёд →
    </PageButton>
  </Pagination>
);

const ListStates = ({
  loading,
  error,
  empty,
  onReset,
}: {
  loading: boolean;
  error: string | null;
  empty: boolean;
  onReset: () => void;
}) => {
  if (loading) return <StateMessage>Загружаем покемонов…</StateMessage>;
  if (error) {
    return (
      <ErrorBox>
        <ErrorText>{error}</ErrorText>
        <ResetButton onClick={onReset}>Сбросить поиск</ResetButton>
      </ErrorBox>
    );
  }
  if (empty) {
    return <StateMessage>Ничего не найдено. Попробуйте другой запрос.</StateMessage>;
  }
  return null;
};

export const ListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') ?? '';
  const deferredSearch = useDeferredValue(search);
  const page = Number(searchParams.get('page')) || 1;

  const { characters, totalCount, loading, error } = useCharacters(page, deferredSearch);
  const totalPages = Math.ceil(totalCount / LIMIT);

  const handleSearchChange = (nextSearch: string) => {
    const params: Record<string, string> = { page: '1' };
    if (nextSearch) params.search = nextSearch;
    setSearchParams(params, { replace: true });
  };
  const handlePageChange = (nextPage: number) => {
    const params: Record<string, string> = { page: String(nextPage) };
    if (deferredSearch) params.search = deferredSearch;
    setSearchParams(params, { replace: true });
  };

  return (
    <Wrapper>
      <Title>Покé-каталог</Title>
      <SearchSection search={search} onSearchChange={handleSearchChange} />

      <ListStates
        loading={loading}
        error={error}
        empty={!loading && !error && characters.length === 0}
        onReset={() => handleSearchChange('')}
      />

      {!loading && !error && characters.length > 0 && (
        <>
          <CharactersGrid characters={characters} page={page} deferredSearch={deferredSearch} />
          <PaginationControls page={page} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}

      <Outlet />
    </Wrapper>
  );
};
