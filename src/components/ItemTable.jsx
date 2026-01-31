function ItemTable({ items, onEdit, onDelete }) {
  return (
    <table border="1" cellPadding="8" width="100%">
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item) => (
          <tr key={item._id.toString()}>
            <td>{item.itemName}</td>
            <td>{item.itemCategory}</td>
            <td>{item.itemPrice}</td>
            <td>{item.status}</td>
            <td>
              <button onClick={() => onEdit(item)}>Edit</button>
              <button onClick={() => onDelete(item._id.toString())}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ItemTable;


