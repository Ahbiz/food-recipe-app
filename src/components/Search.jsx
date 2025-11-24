import { useEffect, useState } from "react";
import styles from "./search.module.css";
const URL = "https://www.themealdb.com/api/json/v1/1/search.php";
export default function Search({ foodData, setFoodData }) {
  const [query, setQuery] = useState("pizza ");
  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(`${URL}?s=${query}`);
      const data = await res.json();
      console.log(data.meals);
      setFoodData(data.meals);
    }
    fetchFood();
  }, [query]);
  return (
    <div className={styles.searchContainer}>
      <input
        className={styles.input}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
      />
    </div>
  );
}
