import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ingredientDetail, filterByIngredient } from "../api/cocktailApi";
import { ICocktail, IIngredientDetail } from "../types";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import CocktailCard from "../components/CocktailCard";

export default function Ingredient() {
  const { name } = useParams<{ name: string }>();
  const [detail, setDetail] = useState<IIngredientDetail | null>(null);
  const [drinks, setDrinks] = useState<ICocktail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!name) return;
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const [d, list] = await Promise.all([
          ingredientDetail(name),
          filterByIngredient(name),
        ]);
        setDetail(d);
        setDrinks(list);
      } catch (e: any) {
        setError(e.message ?? "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [name]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <Link to="/" className="btn outline">
        ← Back
      </Link>
      {detail && (
        <div className="ingredient">
          <h1>{detail.name}</h1>
          <p className="muted">
            {detail.type ?? "Ingredient"} •{" "}
            {detail.isAlcohol ? "Alcoholic" : "Non‑alcoholic"}
            {detail.abv ? ` • ${detail.abv}% ABV` : ""}
          </p>
          {detail.description && <p>{detail.description}</p>}
        </div>
      )}
      <h2>Drinks with {name}</h2>
      <div className="grid-cards">
        {drinks.map((c) => (
          <CocktailCard key={c.id} c={c} />
        ))}
      </div>
    </div>
  );
}
