import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [book, setBook] = useState({ title: "", author: "", description: "", category: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/books", book).then(() => navigate("/"));
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <input
        name="title"
        placeholder="Title"
        value={book.title}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <input
        name="author"
        placeholder="Author"
        value={book.author}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <input
        name="category"
        placeholder="Category"
        value={book.category}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <textarea
        name="description"
        placeholder="Description"
        value={book.description}
        onChange={handleChange}
        className="border p-2 w-full mb-2"
      />
      <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  );
}
