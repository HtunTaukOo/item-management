import { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm";
import ItemTable from "../components/ItemTable";

const API_URL = "http://localhost:3000/api/item";
const limit = 5;

function ItemPage() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [editingItem, setEditingItem] = useState(null);

  async function fetchItems(currentPage = page) {
    const res = await fetch(`${API_URL}?page=${currentPage}&limit=${limit}`);
    const data = await res.json();
    setItems(data.data);
    setTotal(data.total);
  }

  useEffect(() => {
    fetchItems(page);
  }, [page]);

    async function addItem(item) {
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
    });

    setPage(1);
    await fetchItems(1);
    }

    async function updateItem(id, item) {
    await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
    });

    setEditingItem(null);
    await fetchItems(page);
    }

    async function deleteItem(id) {
    if (!confirm("Delete this item?")) return;

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    // 🔥 If last item on page was deleted, go back one page
    if (items.length === 1 && page > 1) {
        setPage(page - 1);
        await fetchItems(page - 1);
    } else {
        await fetchItems(page);
    }
    }


  return (
    <div style={{ padding: 20 }}>
      <h2>Item Management</h2>

      <ItemForm
        editingItem={editingItem}
        cancelEdit={() => setEditingItem(null)}
        onSubmit={(item) => {
          if (editingItem) {
            updateItem(editingItem._id, item);
          } else {
            addItem(item);
          }
        }}
      />

      <ItemTable
        items={items}
        onEdit={setEditingItem}
        onDelete={deleteItem}
      />

      <div style={{ marginTop: 10 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} / {Math.ceil(total / limit)}
        </span>

        <button
          disabled={page >= Math.ceil(total / limit)}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ItemPage;

