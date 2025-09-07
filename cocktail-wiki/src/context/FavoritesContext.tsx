import { createContext, useContext } from "react";
import { ICocktail } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface Ctx {
  favorites: Record<string, ICocktail>;
  toggle: (c: ICocktail) => void;
  isFav: (id: string) => boolean;
}

const FavoritesContext = createContext<Ctx | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<Record<string, ICocktail>>(
    "cw:favorites",
    {}
  );

  const toggle = (c: ICocktail) =>
    setFavorites((prev) => {
      const next = { ...prev };
      if (next[c.id]) delete next[c.id];
      else next[c.id] = c;
      return next;
    });

  const isFav = (id: string) => Boolean(favorites[id]);

  return (
    <FavoritesContext.Provider value={{ favorites, toggle, isFav }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx)
    throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
