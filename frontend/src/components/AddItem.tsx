import { useState } from "react";
import { API } from "../services/api";
import type { Item } from "../types/Item";

export default function AddItem() {
    const [item, setItem] = useState<Item>({
        id: "",
        itemname: "",
        ingredients: "",
        manufacturer: "",
    });

    const handleSubmit = async () => {
        await API.post("/items", item);
        alert("Item sent to Kafka");
    };

    return (
        <div>
            <h2>Add Item</h2>

            <input placeholder = "ID"
            onChange={(e) => setItem({ ...item, id: e.target.value })} />

            <input placeholder = "ID"
            onChange={(e) => setItem({ ...item, itemname: e.target.value })} />

            <textarea placeholder="ingredients"
            onChange={(e) => setItem({ ...item, ingredients: e.target.value })} />

            <input placeholder="Manufacturer"
            onChange={(e) => setItem({ ...item, manufacturer: e.target.value })} />

            <button onClick={handleSubmit}>Send</button>
        </div>
    );
}