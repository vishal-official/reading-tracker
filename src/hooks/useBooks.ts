import { useState, useCallback } from 'react';
import { Book, ShelfType } from '../types';
import { useLocalStorage } from './useLocalStorage';

export function useBooks() {
    const [books, setBooks] = useLocalStorage<Book[]>('books', []);

    const addBook = useCallback((book: Omit<Book, 'id' | 'dateAdded'>) => {
        const newBook: Book = {
            ...book,
            id: crypto.randomUUID(),
            dateAdded: new Date().toISOString(),
        };
        setBooks((prev) => [...prev, newBook]);
        return newBook;
    }, [setBooks]);

    const updateBook = useCallback((id: string, updates: Partial<Book>) => {
        setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
    }, [setBooks]);

    const deleteBook = useCallback((id: string) => {
        setBooks((prev) => prev.filter((b) => b.id !== id));
    }, [setBooks]);

    const moveBook = useCallback((id: string, shelf: ShelfType) => {
        updateBook(id, { shelf });
    }, [updateBook]);

    const addBooks = useCallback((newBooks: Omit<Book, 'id' | 'dateAdded'>[]) => {
        const booksWithIds = newBooks.map(book => ({
            ...book,
            id: crypto.randomUUID(),
            dateAdded: new Date().toISOString(),
        }));
        setBooks((prev) => [...prev, ...booksWithIds]);
    }, [setBooks]);

    return {
        books,
        addBook,
        addBooks,
        updateBook,
        deleteBook,
        moveBook,
    };
}
