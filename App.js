import React from 'react';
import { useState, useMemo } from 'react'

function App() {
  const [movies, setMovies] = useState([
    {
      "id": 1,
      "title": "The Last Horizon",
      "genre": "Sci-Fi",
      "year": 2023,
      "rating": 8.2,
      "img": "https://picsum.photos/300/450?random=1"
    },
    {
      "id": 2,
      "title": "Midnight Shadows",
      "genre": "Thriller",
      "year": 2022,
      "rating": 7.5,
      "img": "https://picsum.photos/300/450?random=2"
    },
    {
      "id": 3,
      "title": "Love in Paris",
      "genre": "Romance",
      "year": 2021,
      "rating": 6.9,
      "img": "https://picsum.photos/300/450?random=3"
    },
    {
      "id": 4,
      "title": "Dragon Warriors",
      "genre": "Fantasy",
      "year": 2024,
      "rating": 8.7,
      "img": "https://picsum.photos/300/450?random=4"
    },
    {
      "id": 5,
      "title": "City Under Fire",
      "genre": "Action",
      "year": 2020,
      "rating": 7.8,
      "img": "https://picsum.photos/300/450?random=5"
    },
    {
      "id": 6,
      "title": "Silent Whispers",
      "genre": "Mystery",
      "year": 2022,
      "rating": 7.1,
      "img": "https://picsum.photos/300/450?random=6"
    },
    {
      "id": 7,
      "title": "The Lost Expedition",
      "genre": "Adventure",
      "year": 2023,
      "rating": 8.0,
      "img": "https://picsum.photos/300/450?random=7"
    },
    {
      "id": 8,
      "title": "Laugh Out Loud",
      "genre": "Comedy",
      "year": 2021,
      "rating": 6.5,
      "img": "https://picsum.photos/300/450?random=8"
    },
    {
      "id": 9,
      "title": "Haunted Manor",
      "genre": "Horror",
      "year": 2024,
      "rating": 7.9,
      "img": "https://picsum.photos/300/450?random=9"
    },
    {
      "id": 10,
      "title": "Broken Dreams",
      "genre": "Drama",
      "year": 2019,
      "rating": 8.3,
      "img": "https://picsum.photos/300/450?random=10"
    },
    {
      "id": 11,
      "title": "Cyber Pulse",
      "genre": "Sci-Fi",
      "year": 2025,
      "rating": 8.5,
      "img": "https://picsum.photos/300/450?random=11"
    },
    {
      "id": 12,
      "title": "Desert Storm",
      "genre": "Action",
      "year": 2022,
      "rating": 7.4,
      "img": "https://picsum.photos/300/450?random=12"
    },
    {
      "id": 13,
      "title": "The Time Keeper",
      "genre": "Fantasy",
      "year": 2023,
      "rating": 8.1,
      "img": "https://picsum.photos/300/450?random=13"
    },
    {
      "id": 14,
      "title": "Hidden Truth",
      "genre": "Crime",
      "year": 2020,
      "rating": 7.6,
      "img": "https://picsum.photos/300/450?random=14"
    },
    {
      "id": 15,
      "title": "Ocean's Secret",
      "genre": "Adventure",
      "year": 2021,
      "rating": 7.2,
      "img": "https://picsum.photos/300/450?random=15"
    },
    {
      "id": 16,
      "title": "Echoes of War",
      "genre": "War",
      "year": 2018,
      "rating": 8.4,
      "img": "https://picsum.photos/300/450?random=16"
    },
    {
      "id": 17,
      "title": "Neon Streets",
      "genre": "Drama",
      "year": 2024,
      "rating": 7.7,
      "img": "https://picsum.photos/300/450?random=17"
    },
    {
      "id": 18,
      "title": "The Final Code",
      "genre": "Tech Thriller",
      "year": 2025,
      "rating": 8.6,
      "img": "https://picsum.photos/300/450?random=18"
    },
    {
      "id": 19,
      "title": "Golden Empire",
      "genre": "Historical",
      "year": 2019,
      "rating": 7.3,
      "img": "https://picsum.photos/300/450?random=19"
    },
    {
      "id": 20,
      "title": "Parallel Lives",
      "genre": "Sci-Fi",
      "year": 2022,
      "rating": 8.0,
      "img": "https://picsum.photos/300/450?random=20"
    }
  ]);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState([]);
  const [fav, setFav] = useState([]);
  //filter data func
  const filteredData = useMemo(() => {
    return movies.filter((m) => {
      const matchSearch =
        search === "" ||
        m.title.toLowerCase().includes(search.toLowerCase());

      const matchGenre =
        query.length === 0 ||
        query.includes(m.genre);

      return matchSearch && matchGenre;
    });
  }, [search, movies, query]);
  //generic options
  const options = [...new Set(movies.map((m) => m.genre))];

  const handleQuery = (e) => {
    const { checked, value } = e.target;
    if (checked) {
      setQuery((prev) => [...prev, value])
    } else {
      setQuery((prev) => prev.filter((v) => v !== value))
    }
  }
  //fav func
  const handleFav = (movie) => {
    let exist = fav.find((m) => m.id === movie.id);
    if (exist) {
      setFav((prev) => prev.filter((m) => m.id !== movie.id))
    } else {
      setFav((prev) => [...prev, movie])
    }
  }
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        backgroundColor: "#111",
        minHeight: "100vh",
        color: "white",
        boxSizing: "border-box"
      }}
    >
      {/* Search */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
          width: "100%",
        }}
      >
        <h1>Movie Search App</h1>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "8px 12px",
            marginTop: "10px",
            width: "90%",
            maxWidth: "300px",
            borderRadius: "6px",
            border: "none",
            outline: "none"
          }}
        />
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "20px",
          width: "100%"
        }}
      >
        {options.map((o, index) => (
          <div key={index} style={{ display: "flex", gap: "5px" }}>
            <label>{o}</label>
            <input
              type="checkbox"
              value={o}
              checked={query.includes(o)}
              onChange={handleQuery}
            />
          </div>
        ))}
      </div>

      {/* Movie Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          width: "100%",
          maxWidth: "1200px"
        }}
      >
        {filteredData.map((m) => (
          <div
            key={m.id}
            style={{
              backgroundColor: "#222",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              transition: "0.3s",
            }}
          >
            <img
              src={m.img}
              alt={m.title}
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />

            <h3 style={{ margin: "10px 0" }}>{m.title}</h3>
            <p>{m.genre}</p>
            <p>{m.year}</p>

            <h5>Rating: {m.rating}</h5>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap"
              }}
            >
              {Array.from(
                { length: Math.floor(m.rating) },
                (_, index) => (
                  <span key={index}>⭐</span>
                )
              )}
            </div>

            <div
              onClick={() => handleFav(m)}
              style={{
                cursor: "pointer",
                fontSize: "22px",
                marginTop: "10px"
              }}
            >
              {fav.some((movie) => movie.id === m.id)
                ? "❤️"
                : "🤍"}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ marginTop: "40px" }}>
        <h2>Thanks for coming</h2>
      </div>
    </div>
  );
}

export default App