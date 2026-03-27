"use client";

import styled from "styled-components";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";


const PageBackground = styled.div`
  min-height: 100vh;
  width: 100%;
  background: #c2d6e8; /* soft blue that fits your theme */
  padding: 20px 0;
`;


const StyledDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Divider = styled.hr`
  width: 80%;
  margin: 20px 0;
`;

const NameBox = styled.div`
  width: 80%;
  max-width: 900px;
  border: 1px solid #30364f;
  border-radius: 10px;
  padding: 12px;
  background: #f0f0db;
  color: #30364f;
  font-size: calc(10px + 0.35vw);
  line-height: 1.6;

  
 /*found on developer.mozilla.org to break the paragraph so it doesn't extend  page */
  overflow-wrap: break-word;
`;

type Drink = { idDrink: string; strDrink: string };

export default function Home() {
    const [cocktailName, setCocktailName] = useState("");

    const [allNames, setAllNames] = useState<string[]>([]);
    const [loadingList, setLoadingList] = useState(false);

    useEffect(() => {
        let ignore = false;

        async function loadAllCocktails() {
            setLoadingList(true);

            try {
                const letters = "abcdefghijklmnopqrstuvwxyz".split("");

                const results = await Promise.all(
                    letters.map(async (ch) => {
                        const res = await fetch(
                            `https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${ch}`
                        );
                        const data = await res.json();
                        const drinks: Drink[] = data?.drinks ?? [];
                        return drinks.map((d) => d.strDrink);
                    })
                );


                const combined: string[] = [];
                for (const arr of results) {
                    for (const name of arr) {
                        combined.push(name);
                    }
                }

                const uniqueSorted = Array.from(new Set(combined)).sort((a, b) =>
                    a.localeCompare(b)
                );

                if (!ignore) setAllNames(uniqueSorted);
            } catch {
                if (!ignore) setAllNames([]);
            } finally {
                if (!ignore) setLoadingList(false);
            }
        }

        loadAllCocktails();
        return () => {
            ignore = true;
        };
    }, []);

    const text = useMemo(() => allNames.join(", "), [allNames]);

    return (
        <PageBackground>
        <StyledDiv>
            <h1>Find Ingredients for any Cocktail!</h1>
            <p>Enter a cocktail name below to get its ingredients</p>

            <input
                type="text"
                value={cocktailName}
                placeholder="Cocktail name"
                onChange={(e) => setCocktailName(e.target.value)}
            />

            {cocktailName.trim() ? (
                <Link href={`/${encodeURIComponent(cocktailName)}`}>Get Ingredients</Link>
            ) : null}

            <Divider />

            <h2>All Cocktails (A–Z)</h2>

            {loadingList ? (
                <p>Loading list…</p>
            ) : allNames.length === 0 ? (
                <p>No cocktails loaded.</p>
            ) : (
                <NameBox>{text}</NameBox>
            )}
        </StyledDiv>
        </PageBackground>
    );
}
