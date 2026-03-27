import styled from "styled-components";
import { Cocktail } from "@/app/interfaces/Cocktails";
const PageBackground = styled.div`
  min-height: 100vh;
  width: 100%;
  background: #c2d6e8; /* soft blue that fits your theme */
  padding: 20px 0;
`;

const CocktailCardWrapper = styled.div`
    width: 80vw;
    margin: auto;

    display: flex;
    flex-direction: column;
    align-items: center;  
    text-align: center;
`;

const Thumbnail = styled.img`
    width: 80%;
    max-width: 300px;
    border-radius: 10px;
    margin-bottom: 0.6rem;
`;

const IngredientList = styled.ul`
    padding-left: 1.2rem;
    margin-top: 0.5rem;</CardCenter>
`;

export default function CocktailCard(props: Cocktail) {
    return (
        <PageBackground>
        <CocktailCardWrapper>
            {props.thumbnail ? <Thumbnail src={`${props.thumbnail}/small`} alt={props.name} /> : null}

            <h2>{props.name}</h2>
            <p>{props.category} · {props.alcoholic}</p>
            <p>{props.glass}</p>

            <h3>Ingredients</h3>
            <IngredientList>
                {props.ingredients.map((ing, i) => (
                    <li key={i}>
                        {ing.name}{ing.measure ? ` — ${ing.measure}` : ""}
                    </li>
                ))}
            </IngredientList>

            <h3>Instructions</h3>
            <p>{props.instructions}</p>
        </CocktailCardWrapper>
        </PageBackground>
    );
}