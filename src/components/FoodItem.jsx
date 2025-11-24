import styles from "./fooditem.module.css";
export default function FoodItem({ food, setFoodId }) {
  return (
    <div className={styles.itemContainer}>
      <img src={food.strMealThumb} className={styles.itemImage} alt="" />
      <div className={styles.itemContent}>
        <p className={styles.itemName}>{food.strMeal}</p>
      </div>
      <div className={styles.buttonContainer}>
        <button
          onClick={() => {
            console.log(food.idMeal);
            setFoodId(food.idMeal);
          }}
          className={styles.itemButton}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
