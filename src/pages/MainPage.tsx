import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "../api/getPokemon";
import PokemonBox from "../components/PokemonBox";
import SearchInput from "../components/SearchInput";
import { useAppState } from "../store/appState";

interface Pokemon {
  name: string;
  url: string;
}

interface PokemonListResponse {
  results: Pokemon[];
  next: string | null;
}

const MainPage: React.FC = () => {
  const search: string = useAppState((state) => state.search) || "";

  // ✅ Corrected useQuery call with proper options object
  const { data, isLoading } = useQuery<PokemonListResponse, Error>({
    queryKey: ["pokemon-all"],
    queryFn: () => fetchPokemonList(0, 2000),
  });

  // Safely get results or default to empty array
  const allPokemon: Pokemon[] = data?.results ?? [];

  // Filter Pokémon by search term globally
  const filtered = allPokemon.filter((pokemon: Pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return <div style={{ textAlign: "center", marginTop: 20 }}>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: 700, margin: "20px auto", padding: 20 }}>
      <SearchInput />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 20,
        }}
      >
        {filtered.length > 0 ? (
          filtered.map((pokemon: Pokemon) => (
            <PokemonBox key={pokemon.name} name={pokemon.name} url={pokemon.url} />
          ))
        ) : (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
            No Pokémon found matching "{search}"
          </p>
        )}
      </div>
    </div>
  );
};

export default MainPage;




















