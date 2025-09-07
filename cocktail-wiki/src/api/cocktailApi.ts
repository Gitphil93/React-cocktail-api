import { mapRawCocktailData } from "../utils/mapRawCocktailData";
import { ICocktail, IIngredientDetail } from "../types";
import { getCache, setCache } from "../utils/cache";

const BASE = "https://www.thecocktaildb.com/api/json/v1/1";

async function j<T>(path: string): Promise<T> {
  const url = `${BASE}${path}`;
  const cached = getCache<T>(url);
  if (cached) return cached;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed ${res.status}`);
  const data = await res.json();
  setCache(url, data);
  return data;
}

export async function getRandomCocktail() {
  const res = await fetch(
    "https://www.thecocktaildb.com/api/json/v1/1/random.php?ts=" + Date.now(),
    { cache: "no-store" } // be webbläsaren hoppa över cache
  );
  if (!res.ok) throw new Error(`Request failed ${res.status}`);
  const data = await res.json();
  const d = data.drinks?.[0];
  return d ? mapRawCocktailData(d) : null;
}

export async function searchByName(name: string): Promise<ICocktail[]> {
  const q = name.trim();
  if (!q) return [];
  const data = await j<{ drinks: any[] | null }>(
    `/search.php?s=${encodeURIComponent(q)}`
  );
  return (data.drinks ?? []).map(mapRawCocktailData);
}

export async function lookupById(id: string): Promise<ICocktail | null> {
  const data = await j<{ drinks: any[] | null }>(
    `/lookup.php?i=${encodeURIComponent(id)}`
  );
  const d = data.drinks?.[0];
  return d ? mapRawCocktailData(d) : null;
}

export async function listCategories(): Promise<string[]> {
  const data = await j<{ drinks: { strCategory: string }[] }>(
    `/list.php?c=list`
  );
  return data.drinks.map((d) => d.strCategory);
}

export async function listIngredients(): Promise<string[]> {
  const data = await j<{ drinks: { strIngredient1: string }[] }>(
    `/list.php?i=list`
  );
  return data.drinks.map((d) => d.strIngredient1);
}

export async function listGlasses(): Promise<string[]> {
  const data = await j<{ drinks: { strGlass: string }[] }>(`/list.php?g=list`);
  return data.drinks.map((d) => d.strGlass);
}

export async function filterByCategory(category: string) {
  const data = await j<{ drinks: any[] | null }>(
    `/filter.php?c=${encodeURIComponent(category)}`
  );
  return (data.drinks ?? []).map(mapRawCocktailData);
}

export async function filterByIngredient(ingredient: string) {
  const data = await j<{ drinks: any[] | null }>(
    `/filter.php?i=${encodeURIComponent(ingredient)}`
  );
  return (data.drinks ?? []).map(mapRawCocktailData);
}

export async function filterByGlass(glass: string) {
  const data = await j<{ drinks: any[] | null }>(
    `/filter.php?g=${encodeURIComponent(glass)}`
  );
  return (data.drinks ?? []).map(mapRawCocktailData);
}

export async function ingredientDetail(
  name: string
): Promise<IIngredientDetail | null> {
  const data = await j<{ ingredients: any[] | null }>(
    `/search.php?i=${encodeURIComponent(name)}`
  );
  const raw = data.ingredients?.[0];
  if (!raw) return null;
  return {
    name: raw.strIngredient,
    description: raw.strDescription ?? undefined,
    type: raw.strType ?? undefined,
    isAlcohol: raw.strAlcohol === "Yes",
    abv: raw.strABV ?? null,
  };
}
