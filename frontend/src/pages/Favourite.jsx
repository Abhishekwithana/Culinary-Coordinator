import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../api/favApi";
import ItemCard from "../components/ItemCard";
import { Link } from "react-router-dom";

const Favorites = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleRemove = async (item) => {
    try {
      await removeFavorite(item.id);

      // update UI instantly
      setItems((prev) => prev.filter((i) => i.id !== item.id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading favorites...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5efe8]">

      {/* 🔥 HEADER (same as target UI) */}
      <section className="border-b py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800">
            Your Favorites
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            All your saved dishes in one place. Ready to cook or order whenever you are.
          </p>

        </div>
      </section>

      {/* 📦 CONTENT */}
      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4">

          {items.length > 0 ? (
            <>
              {/* count */}
              <p className="mb-6 text-sm text-gray-500">
                {items.length} saved {items.length === 1 ? "item" : "items"}
              </p>

              {/* grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    showIngredients={true} 
                    favorites={items.map((i) => i.id)}
                    toggleFavorite={handleRemove}
                  />
                ))}
              </div>
            </>
          ) : (
            /* EMPTY STATE (same as your target UI) */
            <div className="py-16 text-center">

              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-200">
                ❤️
              </div>

              <h3 className="mb-2 text-xl font-semibold">
                No favorites yet
              </h3>

              <p className="mb-6 text-gray-500">
                Start exploring dishes and save your favorites here.
              </p>

              <Link
                to="/items"
                className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600"
              >
                Browse Items
              </Link>

            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default Favorites;