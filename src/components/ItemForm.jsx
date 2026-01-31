import { useEffect, useState } from "react";

function ItemForm({ onSubmit, editingItem, cancelEdit }) {
  const [form, setForm] = useState({
    itemName: "",
    itemCategory: "",
    itemPrice: "",
    status: "ACTIVE",
  });

  useEffect(() => {
    if (editingItem) {
      setForm({
        itemName: editingItem.itemName || "",
        itemCategory: editingItem.itemCategory || "",
        itemPrice: editingItem.itemPrice || "",
        status: editingItem.status || "ACTIVE",
      });
    }
  }, [editingItem]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);

    if (!editingItem) {
      setForm({
        itemName: "",
        itemCategory: "",
        itemPrice: "",
        status: "ACTIVE",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        name="itemName"
        placeholder="Item Name"
        value={form.itemName}
        onChange={handleChange}
        required
      />

      <input
        name="itemCategory"
        placeholder="Category"
        value={form.itemCategory}
        onChange={handleChange}
        required
      />

      <input
        name="itemPrice"
        type="number"
        placeholder="Price"
        value={form.itemPrice}
        onChange={handleChange}
        required
      />

      <select name="status" value={form.status} onChange={handleChange}>
        <option value="ACTIVE">ACTIVE</option>
        <option value="INACTIVE">INACTIVE</option>
      </select>

      <button type="submit">
        {editingItem ? "Update" : "Add"}
      </button>

      {editingItem && (
        <button type="button" onClick={cancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default ItemForm;

