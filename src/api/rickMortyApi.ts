import type { Character } from '../types';

export async function fetchCharacters(
  page: number,
  search: string,
): Promise<Character[]> {
  const url = search
    ? `https://rickandmortyapi.com/api/character/?page=${page}&name=${search}`
    : `https://rickandmortyapi.com/api/character?page=${page}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
    });

    if (response.status === 404) {
      return [];
    }

    if (!response.ok) {
      throw new Error(
        `Request failed: ${response.status}`,
      );
    }

    const data = await response.json();

    return data.results;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export async function fetchCharacterById(
  id: string,
): Promise<Character> {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${id}`,
    {
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    throw new Error(
      `Request failed: ${response.status}`,
    );
  }

  return response.json();
}