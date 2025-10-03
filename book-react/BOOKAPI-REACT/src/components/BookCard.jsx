export default function BookCard({ book, onToggleFavorite }) {
  return (
    <div className="border p-4 rounded shadow">
      <h3 className="text-xl font-bold">{book.title}</h3>
      <p className="text-gray-600">by {book.author}</p>
      <p>{book.category}</p>
      <button
        onClick={() => onToggleFavorite(book.id)}
        className="mt-2 px-3 py-1 bg-yellow-400 rounded"
      >
        {book.favorite ? "Unfavorite ⭐" : "Favorite ☆"}
      </button>
    </div>
  );
}
