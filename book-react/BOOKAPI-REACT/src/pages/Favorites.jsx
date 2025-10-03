import { useEffect, useState } from "react";
import api from "../api/api";
import BookCard from "../components/BookCard";

export default function Favorites() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get("/books").then((res) => {
      setBooks(res.data.filter((b) => b.favorite));
    });
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">⭐ Favorite Books</h2>
      <div className="grid gap-4 grid-cols-3">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onToggleFavorite={() => {}} />
        ))}
      </div>
    </div>
  );
}
