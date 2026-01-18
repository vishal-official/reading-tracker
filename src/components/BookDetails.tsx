import React, { useState } from 'react';
import { X, Star, Calendar, Trash2 } from 'lucide-react';
import { Book } from '../types';

interface BookDetailsProps {
    book: Book;
    onClose: () => void;
    onUpdate: (id: string, updates: Partial<Book>) => void;
    onDelete: (id: string) => void;
}

const BookDetails: React.FC<BookDetailsProps> = ({ book, onClose, onUpdate, onDelete }) => {
    const [rating, setRating] = useState(book.rating);
    const [review, setReview] = useState(book.review);
    const [notes, setNotes] = useState(book.notes);

    const handleSave = () => {
        onUpdate(book.id, { rating, review, notes });
        onClose();
    };

    const renderStarInput = () => {
        return (
            <div className="star-input">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        size={24}
                        fill={i < rating ? 'var(--color-star)' : 'none'}
                        color={i < rating ? 'var(--color-star)' : 'var(--color-text-muted)'}
                        onClick={() => setRating(i + 1)}
                        style={{ cursor: 'pointer' }}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content detail-modal">
                <div className="modal-header">
                    <h2>Book Details</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>

                <div className="detail-grid">
                    <div className="detail-cover">
                        <img src={book.coverUrl || 'https://via.placeholder.com/150x225?text=No+Cover'} alt={book.title} />
                    </div>
                    <div className="detail-info">
                        <h3>{book.title}</h3>
                        <p className="detail-author">by {book.author}</p>
                        <p className="detail-genre">Genre: <span>{book.genre}</span></p>

                        <div className="rating-section">
                            <label>Your Rating</label>
                            {renderStarInput()}
                        </div>
                    </div>
                </div>

                <div className="form-group mt-20">
                    <label>Your Review</label>
                    <textarea
                        rows={4}
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="What did you think of this book?"
                    />
                </div>

                <div className="form-group">
                    <label>Personal Notes (Private)</label>
                    <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Add some private notes..."
                    />
                </div>

                <div className="detail-footer">
                    <button className="delete-btn" onClick={() => { if (confirm('Delete book?')) { onDelete(book.id); onClose(); } }}>
                        <Trash2 size={18} />
                    </button>
                    <div className="footer-actions">
                        <button className="cancel-btn" onClick={onClose}>Cancel</button>
                        <button className="save-btn" onClick={handleSave}>Save Changes</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
