import { useEffect, useState } from "react";
import { getRandomCocktail } from "../api/cocktailApi";
import { ICocktail } from "../types";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import CocktailCard from "../components/CocktailCard";

export default function Landing() {
  const [c, setC] = useState<ICocktail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setError(null);
      setLoading(true);
      const x = await getRandomCocktail();
      setC(x);
      console.log(x)
    } catch (e: any) {
      setError(e.message ?? "Failed to fetch");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container">
      <h1>Random Cocktail</h1>
      <button className="btn" onClick={load}>
        Give me another
      </button>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {c && <CocktailCard c={c} />}
    </div>
  );
}
