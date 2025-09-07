import { useEffect, useState } from "react";
import {
  listCategories,
  listIngredients,
  filterByCategory,
  filterByIngredient,
} from "../api/cocktailApi";
import CocktailCard from "../components/CocktailCard";

export default function Browse() {
  const [cats, setCats] = useState<string[]>([]);
  const [ings, setIngs] = useState<string[]>([]);
  const [selected, setSelected] = useState<{
    type: "category" | "ingredient";
    value: string;
  } | null>(null);
  const [drinks, setDrinks] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      setCats(await listCategories());
      setIngs(await listIngredients());
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!selected) return;
      setDrinks(
        selected.type === "category"
          ? await filterByCategory(selected.value)
          : await filterByIngredient(selected.value)
      );
    })();
  }, [selected]);

  return (
    <div className="container">
      <h1>Browse</h1>
      <div className="grid two">
        <div>
          <h3>By Category</h3>
          <ul className="pill-list">
            {cats.map((c) => (
              <li key={c}>
                <button
                  onClick={() => setSelected({ type: "category", value: c })}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>By Ingredient</h3>
          <ul className="pill-list">
            {ings.slice(0, 60).map((i) => (
              <li key={i}>
                <button
                  onClick={() => setSelected({ type: "ingredient", value: i })}
                >
                  {i}
                </button>
              </li>
            ))}
          </ul>
          <small>(showing first 60)</small>
        </div>
      </div>

      <div className="grid-cards">
        {drinks.map((c: any) => (
          <CocktailCard key={c.id} c={c} />
        ))}
      </div>
    </div>
  );
}
