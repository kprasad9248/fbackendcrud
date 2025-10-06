function Table(props) {
  return (
    <table className="table m-3 shadow table-striped table-bordered text-center">
      <thead>
        <tr>
          <th>S.No</th>
          <th>Book Order Number</th>
          <th>Book Name</th>
          <th>Book Pages</th>
          <th>Book Price</th>
          <th>Book Author</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {props.books.map((data, index) => (
          <tr key={data.id}>
            <td data-label="S.No">{index + 1}</td>
            <td data-label="Order Number">{data.id}</td>
            <td data-label="Book Name">{data.name}</td>
            <td data-label="Book Pages">{data.pages}</td>
            <td data-label="Book Price">{data.price}</td>
            <td data-label="Book Author">{data.author}</td>
            <td data-label="Actions">
              <button
                className="btn btn-primary m-1"
                onClick={() => props.edit(data)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger m-1"
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this book?")) {
                    props.delete(data.id);
                  }
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
