export type RawCocktail = Record<string, any>;

export interface IIngredient {
  ingredient: string;
  measure: string | null;
}

export interface ICocktail {
  id: string;
  name: string;
  tags: string[];
  category: string;
  alcoholic: boolean; // true if Alcoholic
  glass: string;
  instructions: string;
  thumbnail: string;
  ingredients: IIngredient[];
}

export interface IIngredientDetail {
  name: string;
  description?: string;
  type?: string;
  isAlcohol?: boolean;
  abv?: string | null;
}
