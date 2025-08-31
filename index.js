import React, { useState } from "react";
import ReactDOM from "react-dom/client";

const BookFinder = () => {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchBooks = async () => {
    if (!query.trim()) {
      setError("Please enter a book title to search.");
      setBooks([]);
      return;
    }
    setLoading(true);
    setError(null);
    setBooks([]);
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await response.json();
      if (data.docs.length === 0) {
        setError("No books found for this title.");
      } else {
        setBooks(data.docs.slice(0, 20)); // Limit to 20 results
      }
    } catch (err) {
      setError("Failed to fetch books. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchBooks();
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Book Finder</h1>
      <div style={styles.searchContainer}>
        <input
          type="text"
          placeholder="Enter book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
          aria-label="Book title"
        />
        <button onClick={searchBooks} style={styles.button} aria-label="Search books">
          Search
        </button>
      </div>
      {loading && <p>Loading books...</p>}
      {error && <p style={styles.error}>{error}</p>}
      <div style={styles.booksGrid}>
        {books.map((book) => {
          const coverId = book.cover_i;
          const coverUrl = coverId
            ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
            : "https://via.placeholder.com/128x193?text=No+Cover";
          return (
            <div key={book.key} style={styles.bookCard}>
              <img
                src={coverUrl}
                alt={`Cover of ${book.title}`}
                style={styles.bookCover}
              />
              <div style={styles.bookInfo}>
                <h3 style={styles.bookTitle}>{book.title}</h3>
                <p style={styles.bookAuthor}>
                  {book.author_name ? book.author_name.join(", ") : "Unknown Author"}
                </p>
                <p style={styles.bookYear}>
                  First Published: {book.first_publish_year || "N/A"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 900,
    margin: "0 auto",
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  searchContainer: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 20,
  },
  input: {
    width: "60%",
    padding: 10,
    fontSize: 16,
    borderRadius: 4,
    border: "1px solid #ccc",
    marginRight: 10,
  },
  button: {
    padding: "10px 20px",
    fontSize: 16,
    borderRadius: 4,
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
  error: {
    color: "red",
    textAlign: "center",
  },
  booksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: 20,
  },
  bookCard: {
    border: "1px solid #ddd",
    borderRadius: 6,
    padding: 10,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  bookCover: {
    width: 128,
    height: 193,
    objectFit: "cover",
    marginBottom: 10,
  },
  bookInfo: {
    textAlign: "center",
  },
  bookTitle: {
    fontSize: 16,
    margin: "5px 0",
  },
  bookAuthor: {
    fontSize: 14,
    color: "#555",
    margin: "5px 0",
  },
  bookYear: {
    fontSize: 12,
    color: "#777",
  },
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<BookFinder />);
