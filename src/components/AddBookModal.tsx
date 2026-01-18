import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { classifyGenre } from '../utils/gemini';
import { Book, ShelfType } from '../types';

interface AddBookModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (book: Omit<Book, 'id' | 'dateAdded'>) => void;
}

const AddBookModal: React.FC<AddBookModalProps> = ({ isOpen, onClose, onAdd }) => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [coverUrl, setCoverUrl] = useState('');
    const [shelf, setShelf] = useState<ShelfType>('Want to Read');
    const [isClassifying, setIsClassifying] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsClassifying(true);

        let genre = 'Other';
        try {
            genre = await classifyGenre(title, author);
        } catch (error) {
            console.error('Classification failed:', error);
        }

        onAdd({
            title,
            author,
            genre,
            coverUrl,
            shelf,
            rating: 0,
            review: '',
            dateRead: null,
            notes: '',
        });

        setTitle('');
        setAuthor('');
        setCoverUrl('');
        setShelf('Want to Read');
        setIsClassifying(false);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Book</h2>
                    <button onClick={onClose}><X size={24} /></button>
                </div>
                <form onSubmit={handleSubmit} className="add-book-form">
                    <div className="form-group">
                        <label>Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                            placeholder="e.g. The Great Gatsby"
                        />
                    </div>
                    <div className="form-group">
                        <label>Author</label>
                        <input
                            type="text"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            required
                            placeholder="e.g. F. Scott Fitzgerald"
                        />
                    </div>
                    <div className="form-group">
                        <label>Cover Image URL</label>
                        <input
                            type="url"
                            value={coverUrl}
                            onChange={(e) => setCoverUrl(e.target.value)}
                            placeholder="https://..."
                        />
                    </div>
                    <div className="form-group">
                        <label>Shelf</label>
                        <select value={shelf} onChange={(e) => setShelf(e.target.value as ShelfType)}>
                            <option value="Want to Read">Want to Read</option>
                            <option value="Currently Reading">Currently Reading</option>
                            <option value="Read">Read</option>
                        </select>
                    </div>
                    <button type="submit" className="submit-btn" disabled={isClassifying}>
                        {isClassifying ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                <span>Classifying Genre...</span>
                            </>
                        ) : (
                            'Add Book'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddBookModal;
