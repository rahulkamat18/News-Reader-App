import { useState, useEffect } from "react";
import NewsCard from "./NewsCard";

function App() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("technology");
  const [loading, setLoading] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&apiKey=0696a7faaa20487098331d06e595be50&pageSize=6`
      );
      const data = await res.json();
      setArticles(data.articles || []);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1 className="text-center">📰 News Reader</h1>

      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search news..."
          className="form-control w-50 me-2"
        />
        <button onClick={fetchNews} className="btn btn-success">
          Search
        </button>
      </div>

      {loading && <h3 className="text-center">Loading...</h3>}

      <div className="row">
        {articles.map((article, index) => (
          <div className="col-md-4" key={index}>
            <NewsCard {...article} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
