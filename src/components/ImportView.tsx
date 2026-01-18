import React, { useState, useCallback } from 'react';
import Papa from 'papaparse';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Book } from '../types';
import { classifyGenre } from '../utils/gemini';

interface ImportViewProps {
    onAddBooks: (books: Omit<Book, 'id' | 'dateAdded'>[]) => void;
}

const ImportView: React.FC<ImportViewProps> = ({ onAddBooks }) => {
    const [isImporting, setIsImporting] = useState(false);
    const [progress, setProgress] = useState({ current: 0, total: 0 });
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsImporting(true);
        setStatus('idle');

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                const data = results.data as any[];
                setProgress({ current: 0, total: data.length });

                const importedBooks: Omit<Book, 'id' | 'dateAdded'>[] = [];

                for (let i = 0; i < data.length; i++) {
                    const row = data[i];
                    const title = row.title || row.Title || '';
                    const author = row.author || row.Author || '';

                    if (!title || !author) continue;

                    // Optional: AI classification for each book
                    // For bulk imports, we might want to skip this or do it in small batches to avoid rate limits
                    // For now, let's use the genre from CSV or default to 'Other'
                    const genre = row.genre || row.Genre || 'Other';

                    importedBooks.push({
                        title,
                        author,
                        genre,
                        coverUrl: row.cover_url || row.CoverUrl || '',
                        shelf: (row.date_read || row.Rating) ? 'Read' : 'Want to Read',
                        rating: parseInt(row.rating || row.Rating) || 0,
                        review: row.review || row.Review || '',
                        dateRead: row.date_read || row.DateRead || null,
                        notes: '',
                    });

                    setProgress({ current: i + 1, total: data.length });
                }

                onAddBooks(importedBooks);
                setIsImporting(false);
                setStatus('success');
            },
            error: (error) => {
                console.error('CSV Parse Error:', error);
                setIsImporting(false);
                setStatus('error');
            }
        });
    };

    return (
        <div className="import-container">
            <div className="import-card">
                <div className="import-icon">
                    <Upload size={48} color="var(--color-accent)" />
                </div>
                <h2>Import Books from CSV/Excel</h2>
                <p>Upload a CSV file with columns: <b>title, author, genre, cover_url, rating, review, date_read</b></p>

                <div className="upload-zone">
                    <input
                        type="file"
                        accept=".csv"
                        id="csv-upload"
                        onChange={handleFileUpload}
                        disabled={isImporting}
                    />
                    <label htmlFor="csv-upload" className={isImporting ? 'disabled' : ''}>
                        {isImporting ? (
                            <div className="progress-content">
                                <Loader2 className="animate-spin" size={24} />
                                <span>Importing {progress.current} of {progress.total}...</span>
                            </div>
                        ) : (
                            <>
                                <FileText size={20} />
                                <span>Choose a CSV file</span>
                            </>
                        )}
                    </label>
                </div>

                {status === 'success' && (
                    <div className="status-msg success">
                        <CheckCircle size={20} />
                        <span>Success! {progress.total} books imported.</span>
                    </div>
                )}

                {status === 'error' && (
                    <div className="status-msg error">
                        <AlertCircle size={20} />
                        <span>Failed to import books. Please check your CSV format.</span>
                    </div>
                )}

                <div className="template-info">
                    <h3>Required Columns:</h3>
                    <ul>
                        <li><b>title</b> (required)</li>
                        <li><b>author</b> (required)</li>
                        <li>genre, rating, review (optional)</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default ImportView;
