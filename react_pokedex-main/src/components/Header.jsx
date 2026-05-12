import React, { useEffect, useRef } from "react";
import logo from "../assets/logo.png";
import "../css/Header.css";
import { useNavigate } from "react-router-dom";

const Header = ({ searchQuery, onSearch, isSearching }) => {
  const navigate = useNavigate();
  const inputRef = useRef(null);

  // navigate on Enter key
  function handleKeyDown(e) {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/${searchQuery.trim().toLowerCase()}`);
    }
  }

  return (
    <header>
      <nav className="maxWidth">
        <img src={logo} alt="Pokédex logo" />
        <div className="search-container">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search by name or id…"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
          />
          <div className="search-status">
            {isSearching && <span className="search-spinner" />}
          </div>
          {searchQuery && (
            <button className="search-clear" onClick={() => onSearch("")} aria-label="Clear search">
              ×
            </button>
          )}
          <button
            className="btn"
            onClick={() => searchQuery.trim() && navigate(`/${searchQuery.trim().toLowerCase()}`)}
          >
            Go
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;