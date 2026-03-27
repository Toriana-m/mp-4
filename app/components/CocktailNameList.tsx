"use client";

import { useEffect, useState } from "react";

type Drink = { idDrink: string; strDrink: string };

export default function CocktailNameList() {
    const [letter, setLetter] = useState("a");
    const [names, setNames] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        let alive = true;

        async function load() {
            setLoading(true);
            try {
                const res = await fetch(
                    `https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${letter}`
                );
                const data = await res.json();
                const drinks: Drink[] = data?.drinks ?? [];
                const list = drinks.map((d) => d.strDrink).sort();
                if (alive) setNames(list);
            } catch {
                if (alive) setNames([]);
            } finally {
                if (alive) setLoading(false);
            }
        }

        load();
        return () => {
            alive = false;
        };
    }, [letter]);

    return (
        <section style={{ marginTop: "20px" }}>
            <label>
                Choose a letter:{" "}
                <select value={letter} onChange={(e) => setLetter(e.target.value)}>
                    {"abcdefghijklmnopqrstuvwxyz".split("").map((ch) => (
                        <option key={ch} value={ch}>
                            {ch.toUpperCase()}
                        </option>
                    ))}
                </select>
            </label>

            {loading ? (
                <p>Loading…</p>
            ) : (
                <ul>
                    {names.map((n) => (
                        <li key={n}>{n}</li>
                        ))}
                </ul>
            )}
        </section>
    );
}