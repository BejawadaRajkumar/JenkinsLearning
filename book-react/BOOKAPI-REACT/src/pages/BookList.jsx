import { useEffect, useState } from "react";
import api from "../api/api";
import BookCard from "../components/BookCard";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);

  const toggleFavorite = (id) => {
    api.patch(`/books/${id}/favorite`).then(() => {
      setBooks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b))
      );
    });
  };

  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full"
      />
      <div className="grid gap-4 grid-cols-3">
        {filtered.map((book) => (
          <BookCard key={book.id} book={book} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </div>
  );
}
