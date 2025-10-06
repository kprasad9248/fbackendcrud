import { useState } from "react";

function Form(props) {
  const [book, setBook] = useState(props.data);
  const [submitted, setSubmitted] = useState(false);

  const changeFormData = (event) => {
    const { name, value } = event.target;
    setBook({ ...book, [name]: value });
  };

  const handleSend = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (
      book.name.trim().length >= 5 &&
      book.pages !== "" &&
      !isNaN(book.pages) &&
      Number(book.pages) > 10 &&
      book.price !== "" &&
      !isNaN(book.price) &&
      Number(book.price) > 10 &&
      book.author !== ""
    ) {
      props.add(book);
    }
  };

  const handleCancel = (e) => {
    e.preventDefault();
    props.close();
    setBook(props.data);
    setSubmitted(false);
  };

  return (
    <div className="form-overlay">
      <form>
        <div className="form-group">
          <label>Name:</label>
          <input
            className="form-control mt-2"
            value={book.name}
            type="text"
            name="name"
            placeholder="Enter Book Name"
            onChange={changeFormData}
          />
          {submitted && book.name.trim().length < 5 && (
            <span className="text-danger">
              Book name must be at least 5 characters
            </span>
          )}
        </div>

        <div className="form-group">
          <label>Pages:</label>
          <input
            className="form-control mt-2"
            value={book.pages}
            onChange={changeFormData}
            type="number"
            name="pages"
            placeholder="Enter Book Pages"
          />
          {submitted &&
            (book.pages === "" ||
              isNaN(book.pages) ||
              Number(book.pages) <= 10) && (
              <span className="text-danger">
                Valid Book pages required (greater than 10)
              </span>
            )}
        </div>

        <div className="form-group">
          <label>Price:</label>
          <input
            className="form-control mt-2"
            value={book.price}
            onChange={changeFormData}
            type="number"
            name="price"
            placeholder="Enter Book Price"
          />
          {submitted &&
            (book.price === "" ||
              isNaN(book.price) ||
              Number(book.price) <= 10) && (
              <span className="text-danger">
                Valid Book price required (greater than 10)
              </span>
            )}
        </div>

        <div className="form-group">
          <label>Author:</label>
          <select
            className="form-control mt-2"
            name="author"
            value={book.author}
            onChange={changeFormData}
          >
            <option value="" disabled hidden>
              Select Book Author
            </option>
            <option value="vera">Vera</option>
            <option value="venkata">Venkata</option>
            <option value="satya">Satya</option>
            <option value="durga">Durga</option>
            <option value="vara">Vara</option>
            <option value="prasad">Prasad</option>
            <option value="ravi">Ravi</option>
            <option value="surya">Surya</option>
            <option value="lucky">Lucky</option>
          </select>
          {submitted && book.author === "" && (
            <span className="text-danger">Book Author required</span>
          )}
        </div>

        <button className="btn btn-primary float-end ms-2" onClick={handleSend}>
          Send
        </button>
        <button className="btn btn-danger float-end" onClick={handleCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default Form;
