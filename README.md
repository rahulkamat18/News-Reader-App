📰 News Reader App

A simple React-based News Reader built with Vite, Bootstrap, and the NewsAPI
.
Search for the latest news articles by topic and read them instantly in a clean card-based UI.

🚀 Features

🔍 Search news by topic (e.g., "Technology", "Sports", "Bitcoin")

🖼️ Clean card layout with images, titles, and descriptions

📱 Responsive design using React-Bootstrap

🌐 Links to full articles for detailed reading

📂 Folder Structure
src/
 ├── components/
 │    └── NewsCard.jsx
 ├── App.jsx
 ├── main.jsx
 ├── App.css

⚡ Installation & Setup

Clone this repository:

git clone https://github.com/your-username/NewsReaderApp.git
cd NewsReaderApp


Install dependencies:

npm install


Add your NewsAPI
 key:

Open App.jsx

Replace YOUR_API_KEY with your actual API key.

const res = await fetch(
  `https://newsapi.org/v2/everything?q=${query}&apiKey=YOUR_API_KEY&pageSize=6`
);


Run the development server:

npm run dev

🛠️ Tech Stack

React (via Vite)

Bootstrap / React-Bootstrap

NewsAPI (for fetching articles)

📌 Sample Usage

Enter a search term (e.g., India) in the search box.

Press Search.

Browse news cards with titles, descriptions, and "Read More" links.

📜 License

This project is licensed under the MIT License.
