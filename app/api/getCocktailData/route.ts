import {NextResponse} from "next/server";

export const dynamic = "force-dynamic";

const API_KEY = process.env.COCKTAILDB_API_KEY ?? "1";

export async function GET(request: Request): Promise<NextResponse> {

    const {searchParams} = new URL(request.url);

    const cocktailName = searchParams.get("cocktailName");

    if (!cocktailName) {
        return NextResponse.json({error: "No [cocktailName] provided"}, {status: 400});
    }

    const res = await fetch(
        `https://www.thecocktaildb.com/api/json/v1/${API_KEY}/search.php?s=${encodeURIComponent(cocktailName)}`
    );

    if (!res.ok) {
        return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
    }

    const data = await res.json();

    if (!data.drinks || data.drinks.length === 0) {
        return NextResponse.json({error: "Cocktail not found"}, {status: 404});
    }

    // Parse the first matching drink into our clean Cocktail shape
    const drink = data.drinks[0];

    const ingredients = [];
    for (let i = 1; i <= 15; i++) {
        const name = drink[`strIngredient${i}`];
        const measure = drink[`strMeasure${i}`];
        if (name && name.trim()) {
            ingredients.push({name: name.trim(), measure: measure?.trim() ?? ""});
        }
    }

    const cocktail = {
        name: drink.strDrink,
        category: drink.strCategory,
        alcoholic: drink.strAlcoholic,
        glass: drink.strGlass,
        instructions: drink.strInstructions,
        thumbnail: drink.strDrinkThumb,
        ingredients,
    };

    return NextResponse.json(cocktail);
}
