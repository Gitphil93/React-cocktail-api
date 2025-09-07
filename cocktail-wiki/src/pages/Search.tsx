import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  searchByName,
  listCategories,
  listIngredients,
  listGlasses,
  filterByCategory,
  filterByIngredient,
  filterByGlass,
} from "../api/cocktailApi";
import { ICocktail } from "../types";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 10;

export default function Search() {
  // form state
  const [term, setTerm] = useState("");

  // advanced filter state
  const [cat, setCat] = useState("");
  const [ing, setIng] = useState("");
  const [glass, setGlass] = useState("");

  // options for advanced filters
  const [categories, setCategories] = useState<string[]>([]);
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [glasses, setGlasses] = useState<string[]>([]);

  // results state
  const [results, setResults] = useState<ICocktail[]>([]);
  const [onlyNA, setOnlyNA] = useState(false);
  const [page, setPage] = useState(1);

  // ui state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setCategories(await listCategories());
      setIngredients(await listIngredients());
      setGlasses(await listGlasses());
    })();
  }, []);

  const filteredResults = useMemo(
    () => (onlyNA ? results.filter((r) => !r.alcoholic) : results),
    [results, onlyNA]
  );

  const pages = Math.max(1, Math.ceil(filteredResults.length / PAGE_SIZE));

  const pageItems = useMemo(() => {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE;
    return filteredResults.slice(from, to);
  }, [filteredResults, page]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setPage(1);

    try {
      let out: ICocktail[] = [];
      if (cat) out = await filterByCategory(cat);
      if (ing)
        out = out.length
          ? intersect(out, await filterByIngredient(ing))
          : await filterByIngredient(ing);
      if (glass)
        out = out.length
          ? intersect(out, await filterByGlass(glass))
          : await filterByGlass(glass);

      if (!cat && !ing && !glass) {
        out = await searchByName(term);
      } else if (term.trim()) {
        const t = term.trim().toLowerCase();
        out = out.filter((c) => c.name.toLowerCase().includes(t));
      }

      setResults(out);
    } catch (e: any) {
      setError(e.message ?? "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Search Cocktails</h1>

      <form onSubmit={onSubmit} className="search-form">
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search by name…"
          aria-label="Cocktail name"
        />

        <details>
          <summary>Advanced filters</summary>
          <div className="grid">
            <label>
              Category
              <select value={cat} onChange={(e) => setCat(e.target.value)}>
                <option value="">Any</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Ingredient
              <select value={ing} onChange={(e) => setIng(e.target.value)}>
                <option value="">Any</option>
                {ingredients.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Glass
              <select value={glass} onChange={(e) => setGlass(e.target.value)}>
                <option value="">Any</option>
                {glasses.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>

        <label className="row small">
          <input
            type="checkbox"
            checked={onlyNA}
            onChange={(e) => setOnlyNA(e.target.checked)}
          />{" "}
          Non-alcoholic only
        </label>

        <button className="btn" type="submit">
          Search
        </button>
      </form>

      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}

      <ol className="results">
        {pageItems.map((c) => (
          <li key={c.id}>
            <Link to={`/cocktail/${c.id}`}>{c.name}</Link>
          </li>
        ))}
      </ol>

      <Pagination page={page} pages={pages} onPage={setPage} />
    </div>
  );
}

// helpers
function intersect(a: ICocktail[], b: ICocktail[]) {
  const ids = new Set(b.map((x) => x.id));
  return a.filter((x) => ids.has(x.id));
}
