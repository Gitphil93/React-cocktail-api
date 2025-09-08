import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { lookupById } from "../api/cocktailApi";
import { ICocktail } from "../types";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useFavorites } from "../context/FavoritesContext";
import  CocktailCard  from "../components/CocktailCard";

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
    <div className="container-info">
      <Link to="/" className="btn left">
        ← Back
      </Link>
      {c && <CocktailCard c={c} showSeeMore={false} />}
      <div className="detail">
      
        <div className="info">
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
          <h3>Ingredients</h3>
          <>
            {c.ingredients.map(({ ingredient, measure }) => (
              <p key={ingredient}>
                <Link to={`/ingredient/${encodeURIComponent(ingredient)}`}>
                  {ingredient}
                </Link>
                {measure ? ` – ${measure}` : ""}
              </p>
            ))}
          </>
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
