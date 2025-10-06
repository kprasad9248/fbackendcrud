import { useEffect, useState } from "react";
import Form from "./Form";
import Table from "./Table";
import { deleteData, getData, postData, putData } from "./api";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [edit, setEdit] = useState(false);
  const [initialForm, setForm] = useState({
    name: "",
    pages: "",
    price: "",
    author: "",
    
  });

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = async () => {
    let res = await getData();
    setBooks(res.data);
  };

  const deleteBook = async (id) => {
    await deleteData(id);
    getBooks();
  };

  const addBook = async (book) => {
    let data = {
      name: book.name,
      pages: book.pages,
      price: book.price,
      author: book.author,
      id: book.id,
    };

    if (edit) await putData(book.id, data);
    else await postData(data);

    getBooks();
    setOpenForm(false);
  };

  const editBook = async (data) => {
    setForm(data);
    setOpenForm(true);
    setEdit(true);
  };

  const showForm = () => {
    setOpenForm(true);
    setForm({
      name: "",
      pages: "",
      price: "",
      author: "",
    });
    setEdit(false);
  };

  const closeForm = () => {
    setOpenForm(false);
  };

  return (
    <div className="wrapper m-5 w-75 table-responsive">
      {/* Title */}
      <h2 className="text-primary text-center mb-4">
        📔 <b>BIG BOOKS STORE[2B STORE]</b>
      </h2>

      {/* Total Books + Add Button */}
      <div className="row mb-4 top-section">
        <div className="col-12 col-md-6 mb-2 mb-md-0 d-flex justify-content-center justify-content-md-start">
          <h5 className="text-success">
            🔖 Total Books:{" "}
            <span className="badge bg-secondary">{books.length}</span>
          </h5>
        </div>

        <div className="col-12 col-md-6 d-flex justify-content-center justify-content-md-end">
          {!openForm && (
            <button className="btn btn-primary" onClick={showForm}>
              Add Books
            </button>
          )}
        </div>
      </div>

      {/* Form */}
      {openForm && (
        <div className="mb-4">
          <Form close={closeForm} data={initialForm} add={addBook}></Form>
        </div>
      )}

      {/* Table */}
      <div className="table-container">
        <Table books={books} delete={deleteBook} edit={editBook}></Table>
      </div>
    </div>
  );
}

export default App;





