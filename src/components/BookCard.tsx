import React from 'react';
import { Star, MoreVertical, BookOpen, Bookmark, BookCheck } from 'lucide-react';
import { Book, ShelfType } from '../types';

interface BookCardProps {
    book: Book;
    onMoveShelf: (id: string, shelf: ShelfType) => void;
    onDelete: (id: string) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onMoveShelf, onDelete }) => {
    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, i) => (
            <Star
                key={i}
                size={16}
                fill={i < rating ? 'var(--color-star)' : 'none'}
                color={i < rating ? 'var(--color-star)' : 'var(--color-text-muted)'}
            />
        ));
    };

    return (
        <div className="book-card">
            <div className="book-cover">
                <img src={book.coverUrl || 'https://via.placeholder.com/150x225?text=No+Cover'} alt={book.title} />
                <div className="book-overlay">
                    <div className="shelf-actions">
                        <button onClick={() => onMoveShelf(book.id, 'Want to Read')} title="Want to Read">
                            <Bookmark size={18} />
                        </button>
                        <button onClick={() => onMoveShelf(book.id, 'Currently Reading')} title="Currently Reading">
                            <BookOpen size={18} />
                        </button>
                        <button onClick={() => onMoveShelf(book.id, 'Read')} title="Read">
                            <BookCheck size={18} />
                        </button>
                    </div>
                </div>
            </div>
            <div className="book-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <div className="book-rating">
                    {renderStars(book.rating)}
                </div>
                <p className="book-shelf-tag">{book.shelf}</p>
            </div>
        </div>
    );
};

export default BookCard;
