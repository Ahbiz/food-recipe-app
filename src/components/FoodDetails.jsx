import { useEffect, useState } from "react";
import styles from "./fooddetails.module.css";
import ItemList from "./ItemList";
export default function FoodDetails({ foodID }) {
  const [food, setFood] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${foodID}`;
  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}`);
      const data = await res.json();
      console.log(data);
      setFood(data.meals[0]);
      setIsLoading(false);
    }
    fetchFood();
  }, [foodID]);

  const steps = food.strInstructions
    ?.split(/\r\n|\n/)
    .filter((step) => step.trim() !== "");

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = food[`strIngredient${i}`];
    const measure = food[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        id: i,
        fullText: `${measure ? measure.trim() + " " : ""}${ingredient.trim()}`,
      });
    }
  }

  return (
    <div>
      <div className={styles.recipeCard}>
        <div>
          <h1 className={styles.recipeName}> {food.strMeal}</h1>
          <img className={styles.recipeImage} src={food.strMealThumb} alt="" />
        </div>
        <h2>Ingredients</h2>
        <ItemList ingredients={ingredients} isLoading={isLoading}/>
        <h2>Instructions</h2>
        <div className={styles.recipeInstructions}>
          {isLoading ? (
            <p>Loading...</p>
          ) : (
            <ol>
              {steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
