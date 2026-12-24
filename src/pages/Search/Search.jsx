
import { useState } from "react";
import "./Search.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const sampleUsers = [
  {
    id: 1,
    name: "Abel Bekele",
    username: "abelbekele",
    role: "Frontend Developer",
    location: "Addis Ababa, Ethiopia",
    initials: "AB",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    username: "saramohammed",
    role: "UI/UX Designer",
    location: "Dire Dawa, Ethiopia",
    initials: "SM",
  },
  {
    id: 3,
    name: "Daniel Tadesse",
    username: "danieltadesse",
    role: "Computer Science Student",
    location: "Haramaya, Ethiopia",
    initials: "DT",
  },
  {
    id: 4,
    name: "Hana Girma",
    username: "hanagirma",
    role: "Software Developer",
    location: "Adama, Ethiopia",
    initials: "HG",
  },
];

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = sampleUsers.filter((user) => {
    const search = searchTerm.toLowerCase().trim();

    return (
      user.name.toLowerCase().includes(search) ||
      user.username.toLowerCase().includes(search)
    );
  });

  return (
    <>
      <Header />
      <main className="search-page">
      <div className="search-header">
        <h1>Find People</h1>
        <p>Discover people and grow your network.</p>
      </div>

      <div className="search-box">
        <span className="search-icon">⌕</span>

        <input
          type="search"
          placeholder="Search by name or username..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <section className="search-results">
        <h2>
          {searchTerm.trim()
            ? `Search Results (${filteredUsers.length})`
            : "Suggested People"}
        </h2>

        {filteredUsers.length === 0 ? (
          <div className="search-empty">
            <h3>No people found</h3>
            <p>Try searching with another name or username.</p>
          </div>
        ) : (
          <div className="search-grid">
            {filteredUsers.map((user) => (
              <article className="search-user-card" key={user.id}>
                <div className="search-avatar">{user.initials}</div>

                <h3>{user.name}</h3>
                <p className="search-username">@{user.username}</p>
                <p>{user.role}</p>
                <p className="search-location">{user.location}</p>
              </article>
            ))}
          </div>
        )}
      </section>
      </main>
      <Footer />
    </>
  );
}

export default Search;
