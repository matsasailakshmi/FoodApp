import styles from "./fooditem.module.css";
export default function FoodItem({ fooditem, setFoodId }) {
  return (
    <div className={styles.itemContainer}>
      <img className={styles.itemImage} src={fooditem.image}></img>
      <div className={styles.itemContent}>
        <p className={styles.itemName}>{fooditem.title}</p>
      </div>
      <div className={styles.buttonContainer}>
        <button
          onClick={() => {
            setFoodId(fooditem.id);
          }}
          className={styles.itemButton}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
