import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { lookupById } from "../api/cocktailApi";
import { ICocktail } from "../types";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";

export default function CocktailInfo() {
  const { id } = useParams<{ id: string }>();
  const [c, setC] = useState<ICocktail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toggle, isFav } = useFavorites();

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        setError(null);
        setLoading(true);
        setC(await lookupById(id));
      } catch (e: any) {
        setError(e.message ?? "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!c) return <div className="container">Not found.</div>;

  return (
    <div className="container">
      <Link to="/" className="btn outline">
        ← Back
      </Link>
      <div className="detail">
        {c.thumbnail && <img src={c.thumbnail} alt={c.name} />}
        <div>
          <h1>{c.name}</h1>
          <p className="muted">
            {c.category} • {c.alcoholic ? "Alcoholic" : "Non‑alcoholic"} •
            Glass: {c.glass}
          </p>
          {c.tags && c.tags.length > 0 && (
            <p>
              <b>Tags:</b> {c.tags.join(", ")}
            </p>
          )}
          <button className="btn" onClick={() => toggle(c)}>
            {isFav(c.id) ? "★ Remove favorite" : "☆ Add to favorites"}
          </button>
          <h3>Ingredients</h3>
          <ul>
            {c.ingredients.map(({ ingredient, measure }) => (
              <li key={ingredient}>
                <Link to={`/ingredient/${encodeURIComponent(ingredient)}`}>
                  {ingredient}
                </Link>
                {measure ? ` – ${measure}` : ""}
              </li>
            ))}
          </ul>
          {c.instructions && (
            <>
              <h3>Instructions</h3>
              <p>{c.instructions}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
