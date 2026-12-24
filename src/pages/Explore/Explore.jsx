
import "./Explore.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

const suggestedPeople = [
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
  {
    id: 5,
    name: "Mohammed Ali",
    username: "mohammedali",
    role: "Full-Stack Developer",
    location: "Jimma, Ethiopia",
    initials: "MA",
  },
  {
    id: 6,
    name: "Liya Tesfaye",
    username: "liyatesfaye",
    role: "Product Designer",
    location: "Hawassa, Ethiopia",
    initials: "LT",
  },
];

function Explore() {
  const handleViewProfile = (name) => {
    alert(`Profile preview for ${name} is coming soon.`);
  };

  return (
    <>
      <Header />
      <main className="explore-page">
      <header className="explore-header">
        <h1>Explore People</h1>
        <p>Discover new people, skills, and professional connections.</p>
      </header>

      <section className="explore-section">
        <div className="explore-section-heading">
          <h2>People You May Know</h2>
          <span>{suggestedPeople.length} people</span>
        </div>

        <div className="explore-grid">
          {suggestedPeople.map((person) => (
            <article className="explore-card" key={person.id}>
              <div className="explore-avatar">{person.initials}</div>

              <h3>{person.name}</h3>
              <p className="explore-username">@{person.username}</p>
              <p className="explore-role">{person.role}</p>
              <p className="explore-location">{person.location}</p>

              <button
                className="explore-profile-btn"
                onClick={() => handleViewProfile(person.name)}
              >
                View Profile
              </button>
            </article>
          ))}
        </div>
      </section>
      </main>
      <Footer />
    </>
  );
}

export default Explore;
