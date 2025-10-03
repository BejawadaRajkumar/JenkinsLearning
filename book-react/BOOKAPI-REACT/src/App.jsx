import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BookList from "./pages/BookList";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import Favorites from "./pages/Favorites";

function App() {
  return (
    // If the app is served from a sub-path (vite `base` set to '/bookapi/'),
    // BrowserRouter needs the same basename so client-side routes resolve correctly.
    <BrowserRouter basename="/bookapi">
      <Navbar />
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
