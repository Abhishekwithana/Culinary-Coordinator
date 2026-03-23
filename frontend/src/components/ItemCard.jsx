import { addFavorite } from "../api/favApi";

const ItemCard = ({ item }) => {
  const handleFav = async () => {
    try {
      await addFavorite(item);
      alert("Added to favorites!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
      <h3>{item.itemname}</h3>
      <p>{item.ingredients}</p>

      <button onClick={handleFav}>
        ❤️ Add to Favorite
      </button>
    </div>
  );
};

export default ItemCard;