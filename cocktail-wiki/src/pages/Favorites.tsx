import { useFavorites } from "../context/FavoritesContext";
import CocktailCard from "../components/CocktailCard";

export default function Favorites() {
  const { favorites } = useFavorites();
  const list = Object.values(favorites);
  return (
    <div className="container">
      <h1>Favorites</h1>
      {list.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        <div className="grid-cards">
          {list.map((c) => (
            <CocktailCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  );
}
