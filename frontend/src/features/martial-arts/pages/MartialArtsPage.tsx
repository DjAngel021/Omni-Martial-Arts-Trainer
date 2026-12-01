
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { martialArts } from "../data/martialArtsData";
import "./MartialArts.css";

export default function MartialArtsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Striking", "Grappling"];

  const filteredArts = useMemo(() => {
    return martialArts.filter((art) => {
      const matchesSearch =
        art.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        art.origin.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        art.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <main className="martial-arts-page">
      <section className="martial-arts-heading">
        <p className="martial-arts-eyebrow">
          OMNI / MARTIAL ARTS LIBRARY
        </p>

        <h1>
          Discover the <span>Martial Arts.</span>
        </h1>

        <p className="martial-arts-intro">
          Explore different martial arts, their origins, training methods
          and techniques. Find a discipline that inspires your journey.
        </p>
      </section>

      <section className="martial-arts-search-section">
        <div className="martial-arts-search">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Search martial arts or country of origin..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="martial-arts-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "martial-filter active"
                  : "martial-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="martial-arts-results">
        <div className="martial-arts-section-heading">
          <div>
            <p className="martial-arts-eyebrow">EXPLORE THE LIBRARY</p>
            <h2>Available Disciplines</h2>
          </div>

          <span className="martial-arts-count">
            {filteredArts.length} DISCIPLINES
          </span>
        </div>

        {filteredArts.length > 0 ? (
          <div className="martial-arts-grid">
            {filteredArts.map((art, index) => (
              <Link
                to={`/martial-arts/${art.slug}`}
                className="martial-art-card"
                key={art.slug}
              >
                <div className="martial-art-card-top">
                  <span className="martial-art-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="martial-art-category">
                    {art.category}
                  </span>
                </div>

                <h3>{art.name}</h3>

                <p className="martial-art-origin">
                  ORIGIN / {art.origin}
                </p>

                <p className="martial-art-summary">
                  {art.summary}
                </p>

                <div className="martial-art-card-bottom">
                  <span>EXPLORE DISCIPLINE</span>
                  <span className="martial-art-arrow">↗</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="martial-arts-empty">
            <h3>No martial arts found</h3>
            <p>Try another search term or category.</p>

            <button
              className="martial-filter active"
              onClick={() => {
                setSearchTerm("");
                setActiveCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
