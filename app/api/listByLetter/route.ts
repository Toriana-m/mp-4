import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const letter = (searchParams.get("f") || "a").toLowerCase();

    // basic validation
    if (!/^[a-z]$/.test(letter)) {
        return NextResponse.json({ drinks: [] }, { status: 400 });
    }

    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${letter}`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();

    // CocktailDB returns { drinks: null } when none found
    return NextResponse.json({ drinks: data.drinks || [] });
}