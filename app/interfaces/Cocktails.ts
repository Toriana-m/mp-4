export type Ingredient = {
    name: string;
    measure: string;
};

export type Cocktail = {
    name: string;
    category: string;
    alcoholic: string;
    glass: string;
    instructions: string;
    thumbnail: string;
    ingredients: Ingredient[];
};
