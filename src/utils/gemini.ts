import { GoogleGenerativeAI } from '@google/generative-ai';

// Note: In a real app, this should be an environment variable
// For this demo, we'll try to get it from localStorage or prompt if missing
const getApiKey = () => {
    return localStorage.getItem('GEMINI_API_KEY') || '';
};

export const classifyGenre = async (title: string, author: string): Promise<string> => {
    const apiKey = getApiKey();
    if (!apiKey) {
        console.warn('Gemini API Key missing. Please set GEMINI_API_KEY in localStorage.');
        return 'Other';
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Classify this book into one primary genre: Fiction, Non-Fiction, Science Fiction, Fantasy, Mystery, Thriller, Romance, Biography, History, Science, Self-Help, Business, or Other. Respond with only the genre name.
  
  Book Title: ${title}
  Author: ${author}`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().trim();
        return text || 'Other';
    } catch (error) {
        console.error('Error classifying genre:', error);
        return 'Other';
    }
};
