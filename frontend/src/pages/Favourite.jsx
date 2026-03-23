import { useEffect, useState } from "react";
import { getFavorites, deleteFavorite } from "../api/favApi";

const Favorites = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchFav();
  }, []);

  const fetchFav = async () => {
    const res = await getFavorites();
    setItems(res.data);
  };

  return (
    <div>
      <h2>Favorites</h2>

      {items.map((item) => (
        <div key={item.id}>
          <h3>{item.itemname}</h3>
          <button onClick={() => deleteFavorite(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Favorites;