import React from "react";

interface PokemonBoxProps {
  name: string;
  url: string;
}

const PokemonBox: React.FC<PokemonBoxProps> = ({ name, url }) => {
  const id = url.split("/")[url.split("/").length - 2];
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <div className="bg-white p-4 shadow rounded text-center">
      <img src={imageUrl} alt={name} className="mx-auto mb-2" />
      <h2 className="capitalize font-bold">{name}</h2>
    </div>
  );
};

export default PokemonBox;

