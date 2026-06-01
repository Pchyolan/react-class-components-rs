import { useQuery } from '@tanstack/react-query';

import { fetchCharacters } from '../api/rickMortyApi';

export function useCharactersQuery(
  page: number,
  search: string,
) {
  return useQuery({
    queryKey: ['characters', page, search],

    queryFn: () =>
      fetchCharacters(page, search),

    staleTime: 1000 * 60 * 5,

    retry: false,

    refetchOnWindowFocus: false,

    refetchOnReconnect: false,
  });
}