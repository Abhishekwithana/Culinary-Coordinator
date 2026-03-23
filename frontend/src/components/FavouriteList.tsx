import { useEffect, useState } from "react";
import { API } from "../services/api";
import type { Item } from "../types/Item";

export default function FavouriteList() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true; 

    const fetchItems = async () => {
      try {
        const res = await API.get<Item[]>("/favourites");

        if (isMounted) {
          setItems(res.data);
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to fetch favourites");
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => {
      isMounted = false; 
    };
  }, []);

  if (loading) return <p>Loading... ⏳</p>;
  if (error) return <p>{error} ❌</p>;

  return (
    <div>
      <h2>Favourite Items ❤️</h2>

      {items.length === 0 ? (
        <p>No items found</p>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            <h4>{item.itemname}</h4>
            <p>{item.ingredients}</p>
          </div>
        ))
      )}
    </div>
  );
}