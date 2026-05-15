import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const fetchGroups = async () => {
  const response = await fetch("https://dogapi.dog/api/v2/groups");
  if (!response.ok) throw new Error("Failed to fetch dog groups");
  return response.json();
};

const fetchBreeds = async () => {
  const response = await fetch("https://dogapi.dog/api/v2/breeds");
  if (!response.ok) throw new Error("Failed to fetch breeds");
  return response.json();
};

function DogGroups() {
  const [expandedId, setExpandedId] = useState(null);

  const { data: groupData, isPending: groupsPending, isError: groupsError } = useQuery({
    queryKey: ["groups"],
    queryFn: fetchGroups,
  });

  // Reuses the cached result from BreedList — no extra network call
  const { data: breedData } = useQuery({
    queryKey: ["breeds"],
    queryFn: fetchBreeds,
  });

  if (groupsPending) {
    return (
      <div className="card">
        <h2>Dog Groups</h2>
        <p>Loading dog groups...</p>
      </div>
    );
  }

  if (groupsError) {
    return (
      <div className="card">
        <h2>Dog Groups</h2>
        <p>Error loading groups.</p>
      </div>
    );
  }

  // Build a lookup map of breed id → breed name
  const breedMap = {};
  if (breedData) {
    breedData.data.forEach((b) => {
      breedMap[b.id] = b.attributes.name;
    });
  }

  const toggle = (id) => setExpandedId((prev) => (prev === id ? null : id));

  return (
    <div className="card">
      <h2>Dog Groups</h2>

      {groupData.data.map((group) => {
        const breedIds = group.relationships?.breeds?.data ?? [];
        const breedNames = breedIds
          .map((b) => breedMap[b.id])
          .filter(Boolean)
          .sort();
        const isOpen = expandedId === group.id;

        return (
          <div key={group.id} className="groupCard">
            <div className="groupCard-header" onClick={() => toggle(group.id)}>
              <div className="groupCard-title">
                <span className="groupCard-name">{group.attributes.name}</span>
                <span className="groupCard-count">
                  {breedNames.length} breed{breedNames.length !== 1 ? "s" : ""}
                </span>
              </div>
              <span className="groupCard-chevron">{isOpen ? "▲" : "▼"}</span>
            </div>

            {isOpen && (
              <div className="groupCard-breeds">
                {breedNames.length > 0 ? (
                  <ul className="group-breed-list">
                    {breedNames.map((name) => (
                      <li key={name} className="group-breed-item">{name}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="groupCard-empty">No breeds listed for this group.</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default DogGroups;
