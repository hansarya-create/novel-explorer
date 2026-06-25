import { useEffect, useState } from "react";

export default function Characters() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://potterapi-fedeperin.vercel.app/en/characters")
      .then((res) => res.json())
      .then((data) => setCharacters(data.slice(0, data.length - 1)));
  }, []);

  return (
    <div className="container">
      <h1>Harry Potter Characters</h1>

      {characters.map((c) => (
        <div className="card" key={c.index}>
          
          {/* ✅ SAFE IMAGE FIX */}
          <img
            src={
              c.image ||
              "https://via.placeholder.com/300x400?text=No+Image"
            }
            alt={c.fullName}
          />

          <h3>{c.fullName}</h3>
        </div>
      ))}
    </div>
  );
}