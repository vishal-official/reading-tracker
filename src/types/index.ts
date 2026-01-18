export type ShelfType = 'Want to Read' | 'Currently Reading' | 'Read' | string;

export interface Book {
    id: string;
    title: string;
    author: string;
    genre: string;
    coverUrl: string;
    shelf: ShelfType;
    rating: number; // 0-5
    review: string;
    dateRead: string | null;
    notes: string;
    dateAdded: string;
}

export interface ReadingGoal {
    year: number;
    target: number;
}

export interface Statistics {
    totalBooks: number;
    booksByGenre: Record<string, number>;
    monthlyActivity: Record<string, number>;
    averageRating: number;
}
