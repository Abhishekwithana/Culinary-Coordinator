import { useEffect, useState } from "react";

const ItemCard = ({ item, showIngredients = false, favorites, toggleFavorite }) => {
  const isFav = favorites.includes(item.id);
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">

      <div className="relative h-52 overflow-hidden">
        <img
          src={`https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop`}
          alt={item.itemname}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">

          <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-medium text-white">
            Food
          </span>

          <button
            onClick={() => toggleFavorite(item)}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
          >
            <HeartIcon filled={isFav} />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">

        <div>
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
            {item.itemname}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {item.manufacturer}
          </p>
        </div>

        {/* {showIngredients && (
          <p className="text-xs text-orange-800 text-muted-foreground mt-2 line-clamp-2">
            🧾 {item.ingredients}
          </p>
        )} */}

        {/* {showIngredients && (
          <div className="mt-2">
            <p className="text-l font-medium text-gray-700 mb-1">
              Ingredients
            </p>

            <ul className="flex flex-wrap gap-1">
              {item.ingredients
                ?.split(",")
                .slice(0, 6) // limit to 6 items
                .map((ing, index) => (
                  <li
                    key={index}
                    className="text-[12px] bg-orange-200 px-2 py-1 rounded-md text-orange-700"
                  >
                    {ing.trim()}
                  </li>
                ))}
            </ul>

            {item.ingredients?.split(",").length > 6 && (
              <p className="text-[10px] text-gray-400 mt-1">
                + more
              </p>
            )}
          </div>
        )} */}

        {showIngredients && (
          <div className="mt-2">
            <p className="text-l font-medium text-gray-700 mb-1">
              Ingredients
            </p>

            <ul className="flex flex-wrap gap-1">
              {item.ingredients
                ?.split(",")
                .slice(0, expanded ? 100 : 6) 
                .map((ing, index) => (
                  <li
                    key={index}
                    className="text-[12px] bg-orange-200 px-2 py-1 rounded-md text-orange-700"
                  >
                    {ing.trim()}
                  </li>
                ))}
            </ul>

            {/* 🔥 TOGGLE BUTTON */}
            {item.ingredients?.split(",").length > 6 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-xs text-orange-500 mt-1 hover:underline"
              >
                {expanded ? "less ▲" : "more ▼"}
              </button>
            )}
          </div>
        )}
        <div className="flex items-center gap-4 text-sm text-gray-600 mt-3">
          <span>⭐ 4.5</span>
          <span>⏱ 20 min</span>
        </div>

      </div>
    </div>
  );
};

export default ItemCard;

const HeartIcon = ({ filled }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className="h-5 w-5 transition"
      fill={filled ? "#ef4444" : "none"}
      stroke="#ef4444"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.84 4.61c-1.54-1.34-3.77-1.21-5.23.3L12 8.09l-3.61-3.18c-1.46-1.51-3.69-1.64-5.23-.3-1.73 1.5-1.82 4.16-.2 5.79l8.03 8.03a1 1 0 0 0 1.41 0l8.03-8.03c1.62-1.63 1.53-4.29-.2-5.79z" />
    </svg>
  );
};