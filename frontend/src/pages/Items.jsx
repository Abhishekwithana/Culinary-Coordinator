import { useEffect, useState } from "react";
import { getItems } from "../api/itemApi";
import ItemCard from "../components/ItemCard";
import { addFavorite, getFavorites, removeFavorite } from "../api/favApi";

const Items = () => {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(0);
  const size = 12;
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchItems();
  }, [page]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await getFavorites();
        const favIds = res.data.map((item) => item.id);
        setFavorites(favIds);
      } catch (err) {
        console.error(err);
      }
    };

    fetchFavorites();
  }, []);

  const toggleFavorite = async (item) => {
    try {
      if (favorites.includes(item.id)) {
        await removeFavorite(item.id);

        setFavorites((prev) => prev.filter((f) => f !== item.id));
      } else {
        await addFavorite(item);

        setFavorites((prev) => [...prev, item.id]);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await getItems(page, size, searchQuery);
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleSearch = () => {
    setPage(0);
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-[#f5efe8]">

      {/* 🔥 HERO SECTION */}
      <section className="border-b py-6">
        <div className="max-w-6xl mx-auto px-4 text-center">

          <h1 className="text-4xl md:text-5xl font-serif font-semibold text-gray-800">
            Discover Culinary Delights
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore our curated collection of dishes from around the world.
            Find your next favorite meal and save it for later.
          </p>

          {/* 🔍 SEARCH */}
          <div className="mt-8 flex justify-center">
            <div className="flex items-center bg-white border border-orange-300 rounded-xl px-4 py-3 w-[500px] max-w-full shadow-sm">

              <span className="text-gray-400 mr-2">🔍</span>

              <input
                className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400"
                placeholder="Search dishes, ingredients, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <button
                onClick={handleSearch}
                className="ml-3 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600"
              >
                Search
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* 📦 ITEMS SECTION */}
      <section className="py-6">
        <div className="max-w-6xl mx-auto px-6 mt-10">

          <p className="mb-6 text-gray-600 ml-1">
            Showing {items.length} items
          </p>

          {loading ? (
            <p className="text-center text-gray-500">
              Loading delicious items...
            </p>
          ) : (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}

          {/* 🔁 PAGINATION */}
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 0}
              className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
            >
              ⬅ Prev
            </button>

            <span className="text-gray-700">Page {page}</span>

            <button
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              Next ➡
            </button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Items;