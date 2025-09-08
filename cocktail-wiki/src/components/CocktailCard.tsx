import { Link } from "react-router-dom";
import { ICocktail } from "../types";
import { useFavorites } from "../context/FavoritesContext";

export default function CocktailCard({
  c,
  showSeeMore = true,
}: {
  c: ICocktail;
  showSeeMore?: boolean;
}) {
  const { toggle, isFav } = useFavorites();

  
  return (
    <div className="card">
      {c.thumbnail && <img src={c.thumbnail} alt={c.name} />}
      <div className="card-body">
        <h3>{c.name}</h3>
        <p className="muted">
          {c.category} • {c.alcoholic ? "Alcoholic" : "Non‑alcoholic"}
        </p>
        <div className="row">
        {showSeeMore && (
            <Link to={`/cocktail/${c.id}`} className="btn">
              See more
            </Link>
          )}
          <button className="btn outline" onClick={() => toggle(c)}>
            {isFav(c.id) ? "★ Remove" : "☆ Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}
