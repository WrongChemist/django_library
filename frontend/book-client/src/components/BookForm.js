import { useState, useEffect } from "react";
import API from "../api/axios";

export default function BookForm({ onSuccess, bookToEdit, onCancel }) {
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState(null);
  const [ fileInputKey, setFileInputKey ] = useState(Date.now());

  // Populate form when editing
  useEffect(() => {
    if (bookToEdit) {
      setName(bookToEdit.name);
      setAuthor(bookToEdit.author);
      setImage(null); // new image optional
    }
  }, [bookToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("author", author);
    if (image) formData.append("image", image);

    try {
      if (bookToEdit) {
        // Edit existing book
        await API.put(`books/${bookToEdit.id}/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Create new book
        await API.post("books/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      resetForm();
      onSuccess(); // refresh book list
      if (onCancel) onCancel(); // close edit mode
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setName("");
    setAuthor("");
    setImage(null);
    setFileInputKey(Date.now());
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Book Name" required />
      <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" required />
      <input type="file" key={fileInputKey} onChange={(e) => setImage(e.target.files[0])} />
      {bookToEdit?.image && (<img src={bookToEdit.image} alt="Current cover" width={80} /> )}
      <button type="submit">{bookToEdit ? "Update Book" : "Add Book"}</button>
      {bookToEdit && <button type="button" onClick={() => {resetForm(); onCancel();}}>Cancel</button>}
    </form>
  );
}
