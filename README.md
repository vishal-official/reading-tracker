# 📚 ReadingTracker

A premium, Goodreads-inspired personal reading tracker built with React, Vite, and AI. Track your reading goals, manage your library, and get visual insights into your reading habits.

![Dashboard Overview](screenshots/dashboard.png)

## ✨ Features

### 📖 Book Management
- **Clean Card Layout**: Beautifully designed book cards with high-quality cover displays, ratings, and authors.
- **Dynamic Shelves**: Organize your books into "Want to Read", "Currently Reading", and "Read" shelves.
- **Interactive Details**: Add/edit 5-star ratings, write rich text reviews, and keep private reading notes.
- **Quick Actions**: Move books between shelves or rate them directly from the card hover menu.

### 🤖 AI Genre Classification
- **Gemini Powered**: Automatically classifies book genres based on Title and Author using the Gemini 1.5 Flash API.
- **Smart Categorization**: Supports Fiction, Non-Fiction, Sci-Fi, Fantasy, Mystery, Biography, and more.

### 📊 Reading Statistics & Challenges
- **Yearly Challenge**: Set a goal for the year and track your progress with a visual meter that tells you if you're "Ahead" or "Behind" schedule.
- **Visual Insights**:
  - **Genre Breakdown**: Interactive Pie Chart showing your diverse reading interests.
  - **Reading Activity**: Bar Chart visualizing your recent library growth.
- **Quick Stats**: At-a-glance counters for your total library and current reading list.

### 📥 Data Portability
- **CSV Import**: Import your existing reading history from CSV files (including Goodreads exports) using PapaParse.
- **Local Persistence**: All data is stored securely in your browser's `localStorage`—no account required.

## 🛠️ Tech Stack
- **Framework**: React 18 + Vite
- **Styling**: Custom Vanilla CSS (Dark Green/Gold Theme)
- **Visualizations**: Recharts
- **Icons**: Lucide React
- **AI**: Google Generative AI (Gemini SDK)
- **Parsing**: PapaParse

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Gemini API Key

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/[your-username]/reading-tracker.git
   cd reading-tracker
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

### Enabling AI Classification
To enable the automatic genre classification, you need to provide your Gemini API key. For security, this is stored in your local browser session:
1. Open the app in your browser.
2. Open the browser console (F12).
3. Run:
   ```javascript
   localStorage.setItem('GEMINI_API_KEY', 'your-api-key-here');
   ```

## 📸 Screenshots

### All Books View
![All Books Grid](screenshots/all_books.png)

### Book Details & Reviews
![Book Detail](screenshots/book_detail.png)

---
*Built with ❤️ by Antigravity*
