import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import BookCard from './components/BookCard';
import AddBookModal from './components/AddBookModal';
import BookDetails from './components/BookDetails';
import ImportView from './components/ImportView';
import ReadingChallenge from './components/ReadingChallenge';
import StatsDashboard from './components/StatsDashboard';
import { useBooks } from './hooks/useBooks';
import { Book } from './types';
import { Search } from 'lucide-react';
import './index.css';

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { books, addBook, addBooks, updateBook, deleteBook, moveBook } = useBooks();

    const filteredBooks = books.filter((book) => {
        const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            book.author.toLowerCase().includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        if (activeTab === 'all') return true;
        if (activeTab === 'currently-reading') return book.shelf === 'Currently Reading';
        if (activeTab === 'want-to-read') return book.shelf === 'Want to Read';
        if (activeTab === 'read') return book.shelf === 'Read';
        return true;
    });

    const getPageTitle = () => {
        switch (activeTab) {
            case 'dashboard': return 'Dashboard';
            case 'all': return 'All Books';
            case 'currently-reading': return 'Currently Reading';
            case 'want-to-read': return 'Want to Read';
            case 'read': return 'Read';
            case 'stats': return 'Reading Statistics';
            case 'import': return 'Import Data';
            default: return 'My Books';
        }
    };

    return (
        <div className="app-container">
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
            />

            <main className="main-content">
                <header className="content-header">
                    <div className="header-left">
                        <h1>{getPageTitle()}</h1>
                    </div>
                    <div className="header-right">
                        <div className="search-bar">
                            <Search size={18} color="var(--color-text-muted)" />
                            <input
                                type="text"
                                placeholder="Search your library..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="add-book-inline" onClick={() => setIsAddModalOpen(true)}>
                            Add Book
                        </button>
                    </div>
                </header>

                {activeTab === 'dashboard' ? (
                    <div className="dashboard-content">
                        <div className="welcome-card">
                            <h2>Welcome back!</h2>
                            <p>You have read <b>{books.filter(b => b.shelf === 'Read').length}</b> books so far.</p>
                            <div className="quick-actions">
                                <button onClick={() => setActiveTab('currently-reading')}>Check Reading List</button>
                                <button className="secondary" onClick={() => setIsAddModalOpen(true)}>Add New Book</button>
                            </div>
                        </div>

                        <ReadingChallenge books={books} />

                        <div className="stats-preview">
                            <div className="stat-card">
                                <span className="stat-value">{books.length}</span>
                                <span className="stat-label">Total Books</span>
                            </div>
                            <div className="stat-card">
                                <span className="stat-value">{books.filter(b => b.shelf === 'Currently Reading').length}</span>
                                <span className="stat-label">Currently Reading</span>
                            </div>
                            <div className="stat-card">
                                <span className="stat-value">{books.filter(b => b.shelf === 'Want to Read').length}</span>
                                <span className="stat-label">Want to Read</span>
                            </div>
                        </div>

                        {books.length > 0 && <StatsDashboard books={books} />}
                    </div>
                ) : activeTab === 'stats' ? (
                    <div className="full-stats-view">
                        <StatsDashboard books={books} />
                    </div>
                ) : activeTab === 'import' ? (
                    <ImportView onAddBooks={addBooks} />
                ) : (
                    <div className="book-grid">
                        {filteredBooks.length > 0 ? (
                            filteredBooks.map((book) => (
                                <div key={book.id} onClick={() => setSelectedBook(book)}>
                                    <BookCard
                                        book={book}
                                        onMoveShelf={moveBook}
                                        onDelete={deleteBook}
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="empty-state">
                                <p>{searchQuery ? 'No books matching your search.' : 'No books found in this shelf.'}</p>
                                {!searchQuery && (
                                    <button className="add-book-inline" onClick={() => setIsAddModalOpen(true)}>
                                        Add your first book
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </main>

            <AddBookModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={addBook}
            />

            {selectedBook && (
                <BookDetails
                    book={selectedBook}
                    onClose={() => setSelectedBook(null)}
                    onUpdate={updateBook}
                    onDelete={deleteBook}
                />
            )}
        </div>
    );
}

export default App;
