import { useState, useEffect } from "react";
import API from "../api/axios";
import BookForm from "../components/BookForm";
import Logout from "../components/Logout";

export default function Dashboard({ setIsLoggedIn }) {
  const [books, setBooks] = useState([]);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      const res = await API.get("books/");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await API.delete(`books/${id}/`);
      setBooks(books.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
  };

  const cancelEdit = () => {
    setEditingBook(null);
  };

  return (
    <div>
      <h1>Your Books</h1>
      <Logout setIsLoggedIn={setIsLoggedIn} />
      <BookForm
        onSuccess={fetchBooks}
        bookToEdit={editingBook}
        onCancel={cancelEdit}
      />
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <b>{book.name}</b> by {book.author}
            {book.image && <img src={book.image} alt={book.name} width={50} />}
            <button onClick={() => handleEdit(book)}>Edit</button>
            <button onClick={() => handleDelete(book.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
