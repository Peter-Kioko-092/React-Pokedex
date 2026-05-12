import React from "react";
import "../css/Feed.css";
import Card from "./Card";
import { Link } from "react-router-dom";

const Feed = ({ pokemons }) => {
  const sorted = [...pokemons].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <section className="pokemon-feed">
      {sorted.length === 0 && (
        <div className="no-results">No Pokémon found</div>
      )}
      {sorted.map((pokemon) => (
        <Link to={`/${pokemon.name}`} key={pokemon.name}>
          <Card data={pokemon} />
        </Link>
      ))}
    </section>
  );
};

export default Feed;