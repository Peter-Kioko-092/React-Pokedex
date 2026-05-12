import React, { useEffect, useState, useCallback } from "react";
import Header from "../components/Header";
import Feed from "../components/Feed";
import LoadingScreen from "../components/LoadingScreen";

const Home = () => {
  const [allPokemons, setAllPokemons] = useState([]);   // full page of 50
  const [filtered, setFiltered] = useState([]);   // what Feed shows
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [offSet, setOffSet] = useState(() => {
    const s = sessionStorage.getItem("offset");
    return s ? parseInt(s, 10) : 0;
  });
  const [loading, setLoading] = useState(true);

  // ── fetch a page of 50 ──────────────────────────────────────────────────
  useEffect(() => {
    let alive = true;
    setLoading(true);

    (async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=50&offset=${offSet}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (alive) {
          setAllPokemons(data.results);
          setFiltered(data.results);
          setSearchQuery("");
        }
      } catch {
        // silently fail — feed stays empty
      } finally {
        if (alive) setTimeout(() => setLoading(false), 400);
      }
    })();

    return () => { alive = false; };
  }, [offSet]);

  // ── live search with debounce ────────────────────────────────────────────
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    const q = query.trim().toLowerCase();

    if (!q) {
      setFiltered(allPokemons);
      setIsSearching(false);
      return;
    }

    // instant client-side filter from current page
    const local = allPokemons.filter((p) => p.name.includes(q));
    setFiltered(local);
    setIsSearching(true);
  }, [allPokemons]);

  // debounced API search (500 ms) so typing feels live but doesn't flood API
  useEffect(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) { setIsSearching(false); return; }

    const timer = setTimeout(async () => {
      try {
        // PokeAPI supports searching by partial name via ?limit+offset — we
        // instead fetch a large list and filter, which is the most reliable approach.
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=200&offset=0`);
        const data = await res.json();
        const hits = data.results.filter((p) => p.name.includes(q));
        setFiltered(hits.slice(0, 50));
      } catch {
        // keep whatever client-side results we already have
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  function handleNextPage() {
    const n = offSet + 50;
    setOffSet(n);
    sessionStorage.setItem("offset", n.toString());
  }

  function handlePreviousPage() {
    const n = Math.max(0, offSet - 50);
    setOffSet(n);
    sessionStorage.setItem("offset", n.toString());
  }

  if (loading) return <LoadingScreen />;

  return (
    <div className="Home maxWidth">
      <Header
        searchQuery={searchQuery}
        onSearch={handleSearch}
        isSearching={isSearching}
      />
      <Feed pokemons={filtered} />
      {!searchQuery && (
        <div className="pagination">
          <button onClick={handlePreviousPage} className="btn" disabled={offSet === 0}>
            ← Prev
          </button>
          <button onClick={handleNextPage} className="btn">
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;