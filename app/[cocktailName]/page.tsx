"use client";

import { useParams } from "next/navigation";
import useSWR from "swr";
import CocktailCard from "../components/cocktailCard";
import styled from "styled-components";

const CocktailContentWrapper = styled.main`
    width: 80vw;
    margin: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
`;

const CocktailName = styled.h1`
    margin: 1rem 0;
`;
const CardCenter = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
`;

const fetcher = async (url: string) => {
    const res = await fetch(url);

    let json: any = null;
    try {
        json = await res.json();
    } catch {
        json = null;
    }

    if (!res.ok) {
        const msg = json?.error || `Request failed (${res.status})`;
        throw new Error(msg);
    }

    return json;
};

export default function CocktailPage() {
    const params = useParams();

    const raw = params?.cocktailName ? String(params.cocktailName) : "";
    const decodedName = raw ? decodeURIComponent(raw) : "";

    const { data, error, isLoading } = useSWR(
        decodedName
            ? `/api/getCocktailData?cocktailName=${encodeURIComponent(decodedName)}`
            : null,
        fetcher
    );

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Failed to load: {(error as Error).message}</div>;
    if (!data) return <div>No data</div>;

    return (
        <CocktailContentWrapper>
            <CocktailName>{decodedName}</CocktailName>
            <CardCenter>
            <CocktailCard {...data} />
            </CardCenter>
        </CocktailContentWrapper>
    );
}