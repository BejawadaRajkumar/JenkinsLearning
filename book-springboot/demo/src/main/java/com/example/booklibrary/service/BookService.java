package com.example.booklibrary.service;

import com.example.booklibrary.entity.Book;
import com.example.booklibrary.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    private final BookRepository repository;

    public BookService(BookRepository repository) {
        this.repository = repository;
    }

    public List<Book> getAllBooks() {
        return repository.findAll();
    }

    public Book getBookById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Book addBook(Book book) {
        return repository.save(book);
    }

    public Book updateBook(Long id, Book book) {
        Book existing = repository.findById(id).orElse(null);
        if (existing == null) return null;

        existing.setTitle(book.getTitle());
        existing.setAuthor(book.getAuthor());
        existing.setDescription(book.getDescription());
        existing.setCategory(book.getCategory());
        return repository.save(existing);
    }

    public void deleteBook(Long id) {
        repository.deleteById(id);
    }

    public Book toggleFavorite(Long id) {
        Book book = repository.findById(id).orElse(null);
        if (book == null) return null;

        book.setFavorite(!book.isFavorite());
        return repository.save(book);
    }
}
