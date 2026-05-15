import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const fetchFacts = async () => {
  const response = await fetch(
    "https://dogapi.dog/api/v2/facts"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch dog facts");
  }

  return response.json();
};

function DogFacts() {
  const [fetchKey, setFetchKey] = useState(0);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["facts", fetchKey],
    queryFn: fetchFacts,
  });

  const randomFact = data
    ? data.data[Math.floor(Math.random() * data.data.length)]
    : null;

  const handleRefresh = () => {
    setFetchKey((k) => k + 1);
  };

  if (isPending) {
    return (
      <div className="card">
        <h2>Dog Facts</h2>
        <p>Loading dog facts...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card">
        <h2>Dog Facts</h2>
        <p>Error: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Dog Facts</h2>

      {randomFact && (
        <div className="fact-box">
           {randomFact.attributes.body}
        </div>
      )}

      <button className="refresh-btn" onClick={handleRefresh}>
         Get New Fact
      </button>
    </div>
  );
}

export default DogFacts;
