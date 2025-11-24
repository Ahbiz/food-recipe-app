import Item from "./Item";

export default function ItemList({ ingredients, isLoading }) {
  return (
    <div>
      {isLoading ? (
        <p>Loading..</p>
      ) : (
        <ul>
          {ingredients.map((item) => (
            <Item key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
