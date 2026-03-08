import FoodItem from "./FoodItem";
export default function FoodList({ foodData, setFoodId }) {
  return (
    <div>
      {foodData.map((fooditem) => (
        <FoodItem key={fooditem.id} fooditem={fooditem} setFoodId={setFoodId} />
      ))}
    </div>
  );
}
