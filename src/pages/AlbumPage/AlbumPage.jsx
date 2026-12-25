import React, { useEffect, useState } from "react";
import "./AlbumPage.css";
import { FaCamera, FaVideo, FaTimes, FaSearch, FaFilter } from "react-icons/fa";
import { albums } from "../../data/albums";
export default function AlbumPage() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);
  // Get unique categories
  const categories = ["All", ...new Set(albums.map((item) => item.category))];

  // Filter albums based on search and category
  const filteredAlbums = albums.filter((album) => {
    const matchesSearch =
      album.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      album.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase()),
      ) ||
      album.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || album.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const openLightbox = setSelectedMedia;
  const closeLightbox = () => setSelectedMedia(null);
  useEffect(() => {
    if (!selectedMedia) return;
    const previous = document.activeElement;
    document.body.style.overflow = "hidden";
    const escape = (e) => {
      if (e.key === "Escape") setSelectedMedia(null);
    };
    document.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", escape);
      previous?.focus();
    };
  }, [selectedMedia]);
  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (selectedMedia && e.target.classList.contains("lightbox-backdrop")) {
        closeLightbox();
      }

      // Close filter dropdown when clicking outside
      if (filterOpen && !e.target.closest(".filter-section")) {
        setFilterOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [selectedMedia, filterOpen]);

  return (
    <section className="portfolio-container">
      <div className="portfolio-header">
        <h1>Visual Portfolio</h1>
        <p>A collection of moments captured through my lens</p>

        <div className="portfolio-controls">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              aria-label="Search albums"
              type="text"
              placeholder="Search by title, tags, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-section">
            <button
              className="filter-toggle"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <FaFilter /> Filter
            </button>

            <div className={`category-filters ${filterOpen ? "open" : ""}`}>
              {categories.map((category) => (
                <button
                  key={category}
                  className={selectedCategory === category ? "active" : ""}
                  onClick={() => {
                    setSelectedCategory(category);
                    setFilterOpen(false);
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="masonry-grid">
        {filteredAlbums.length > 0 ? (
          filteredAlbums.map((item) => (
            <div
              key={item.src}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  openLightbox(item);
                }
              }}
              className="portfolio-item"
              onClick={() => openLightbox(item)}
            >
              <div className="item-media">
                {item.type === "image" ? (
                  <>
                    <FaCamera className="media-icon" />
                    <img src={item.thumbnail} alt={item.title} loading="lazy" />
                  </>
                ) : (
                  <>
                    <FaVideo className="media-icon" />
                    <div className="video-thumbnail">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        loading="lazy"
                      />
                      <div className="play-button">
                        <svg viewBox="0 0 24 24" width="24" height="24">
                          <path fill="currentColor" d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </>
                )}
                <div className="item-overlay">
                  <h3>{item.title}</h3>
                  <p>{item.location}</p>
                </div>
              </div>

              <div className="item-info">
                <h3>{item.title}</h3>
                <p className="item-meta">
                  {item.date} • {item.location}
                </p>

                <div className="item-tags">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="item-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>No photos or videos found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
      {selectedMedia && (
        <dialog
          ref={(node) => {
            if (node && !node.open) node.showModal();
          }}
          className="lightbox-backdrop"
          aria-label={selectedMedia.title}
        >
          <div className="lightbox-content">
            <button
              aria-label="Close preview"
              className="close-lightbox"
              onClick={closeLightbox}
            >
              <FaTimes />
            </button>

            {selectedMedia.type === "image" ? (
              <img src={selectedMedia.src} alt={selectedMedia.title} />
            ) : (
              <div className="video-container">
                <video src={selectedMedia.src} controls playsInline />
              </div>
            )}

            <div className="lightbox-info">
              <h2>{selectedMedia.title}</h2>
              <p className="lightbox-meta">
                {selectedMedia.date} • {selectedMedia.location}
              </p>
              <div className="lightbox-tags">
                {selectedMedia.tags.map((tag, i) => (
                  <span key={i} className="lightbox-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
