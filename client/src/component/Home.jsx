import { useEffect, useState } from "react";
import {
  createbook,
  getAllbooks,
  deleteBook,
  update_book,
} from "../api/bookapi";

export default function Home() {
  const [edit, setEdit] = useState(null);
  const [books, setBooks] = useState([]);
  const [bookform, setbookform] = useState({
    bookname: "",
    booktitle: "",
    bookauthor: "",
    bookprice: "",
    publishdate: "",
  });

  const fetchbooks = async () => {
    try {
      const res = await getAllbooks();
      console.log("resda", res.data.data);

      setBooks(res.data);
    } catch (err) {
      console.error("Failed to fetch books", err);
    }
  };

  useEffect(() => {
    fetchbooks();
  }, []);

  // handle form input changes
  const handleformsubmit = (e) => {
    const { name, value } = e.target;
    setbookform((prev) => ({ ...prev, [name]: value }));
  };

  // handle form submission to create a new book
  const handleBooka = async (e) => {
    e.preventDefault();
    try {
      if (edit) {
        await update_book(edit, bookform);
      } else {
        await createbook(bookform);
      }

      // clear the form after successful submission
      setbookform({
        bookname: "",
        booktitle: "",
        bookauthor: "",
        bookprice: "",
        publishdate: "",
      });
      setEdit(null);
      // Refresh the book list after adding a new book
      fetchbooks();
    } catch (err) {
      console.error("error occurred !", err);
    }
  };

  const delete_db = async (id) => {
    try {
      await deleteBook(id);
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  // const update_bookHome = async (id) => {
  //   try {
  //     const res = await update_book(id);

  //     setBooks((prev) =>
  //       prev.map((book) => (book._id === id ? res.data.data : book)),
  //     );
  //   } tch (err) {
  //     console.error("Error updating book", err);
  //   }
  // };

  const handleEdit = (book) => {
    setbookform({
      bookname: book.bookname,
      booktitle: book.booktitle,
      bookauthor: book.bookauthor,
      bookprice: book.bookprice,
      publishdate: book.publishdate,
    });
    setEdit(book._id);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Add Book</h2>
        <form onSubmit={handleBooka} className="space-y-4">
          <div className="space-y-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Book Name
            </label>
            <input
              type="text"
              placeholder="Book name"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="bookname"
              value={bookform.bookname}
              onChange={handleformsubmit}
              required
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Book Author
            </label>
            <input
              type="text"
              placeholder="Book author"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              name="bookauthor"
              value={bookform.bookauthor}
              onChange={handleformsubmit}
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Book Price
            </label>
            <input
              type="text"
              placeholder="Book price"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="bookprice"
              value={bookform.bookprice}
              onChange={handleformsubmit}
              required
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              placeholder="Title"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="booktitle"
              value={bookform.booktitle}
              onChange={handleformsubmit}
              required
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Publish Date
            </label>
            <input
              type="date"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              name="publishdate"
              value={bookform.publishdate}
              onChange={handleformsubmit}
              required
            />

            <button
              type="submit"
              className={`w-full text-white py-2 rounded-md transition ${
                edit
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {edit ? "Update Book" : "Submit"}
            </button>
          </div>
        </form>
      </div>

      <div className="w-full max-w-4xl my-10 overflow-x-auto">
        <table className="w-full border border-gray-300 text-left bg-white ">
          <thead className="bg-amber-200">
            <tr>
              <th className="px-6 py-3">Book Name</th>
              <th className="px-6 py-3">Book Title</th>
              <th className="px-6 py-3">Book Author</th>
              <th className="px-6 py-3">Book Price</th>
              <th className="px-6 py-3">Publish Date</th>
              <th className="px-6 py-3">Actions</th>
              <th className="px-6 py-3">Update Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y ">
            {books && books.length > 0 ? (
              books.map((book, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="px-6 py-3">{book.bookname}</td>
                  <td className="px-6 py-3">{book.booktitle}</td>
                  <td className="px-6 py-3">{book.bookauthor}</td>
                  <td className="px-6 py-3">{book.bookprice}</td>
                  <td className="px-6 py-3">{book.publishdate}</td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => delete_db(book._id)}
                      className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => handleEdit(book)}
                      className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-4 py-3 text-center text-gray-500">
                  No books available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
