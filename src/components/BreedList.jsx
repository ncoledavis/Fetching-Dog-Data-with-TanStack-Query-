import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const fetchBreeds = async () => {
  const response = await fetch(
    "https://dogapi.dog/api/v2/breeds"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch breeds");
  }

  return response.json();
};

const PAGE_SIZE = 20; // 2 columns × 10 rows

function BreedList({ onSelectBreed }) {
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["breeds"],
    queryFn: fetchBreeds,
  });

  if (isPending) {
    return <p>Loading dog breeds...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  // Filter by search, then paginate
  const allBreeds = data.data;
  const filtered = search.trim()
    ? allBreeds.filter((b) =>
        b.attributes.name.toLowerCase().includes(search.toLowerCase())
      )
    : allBreeds;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageBreeds = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleSelect = (breed) => {
    setSelectedId(breed.id);
    onSelectBreed(breed.id);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1); // reset to first page on new search
  };

  return (
    <div className="card">
      <h2>Dog Breeds</h2>

      <ul className="breed-list">
        {pageBreeds.length > 0 ? (
          pageBreeds.map((breed) => (
            <li
              key={breed.id}
              className={`breed-item${selectedId === breed.id ? " breed-item--active" : ""}`}
              onClick={() => handleSelect(breed)}
            >
              {breed.attributes.name}
            </li>
          ))
        ) : (
          <li className="breed-item breed-item--empty">No breeds found</li>
        )}
      </ul>

      <input
        type="text"
        className="breed-search"
        placeholder="Search breeds..."
        value={search}
        onChange={handleSearch}
      />

      <div className="pagination">
        <button
          className="page-btn"
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={safePage === 1}
        >
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            className={`page-btn${safePage === num ? " page-btn--active" : ""}`}
            onClick={() => setPage(num)}
          >
            {num}
          </button>
        ))}

        <button
          className="page-btn"
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={safePage === totalPages}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default BreedList;
