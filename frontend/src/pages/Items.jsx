import { useEffect, useState } from "react";
import { getItems, searchItems } from "../api/itemApi";
import ItemCard from "../components/ItemCard";

const Items = () => {
  const [items, setItems] = useState([]);
  const [searchKey, setSearchKey] = useState("itemname");
  const [searchValue, setSearchValue] = useState("");

  const [page, setPage] = useState(0);
  const size = 10;

  useEffect(() => {
    fetchItems();
  }, [page]);

  const fetchItems = async () => {
    const res = await getItems(page, size);
    setItems(res.data);
  };

  const handleSearch = async () => {
    const res = await searchItems(searchKey, searchValue, page, size);
    setItems(res.data);
  };

  return (
    <div>
      <h2>Items</h2>

      <select onChange={(e) => setSearchKey(e.target.value)}>
        <option value="itemname">Item Name</option>
        <option value="ingredients">Ingredients</option>
      </select>

      <input
        placeholder="Search..."
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>

      {items.map((item, i) => (
        <ItemCard key={i} item={item} />
      ))}

      {/* Pagination Controls */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 0}>
          ⬅ Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button onClick={() => setPage(page + 1)}>
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default Items;