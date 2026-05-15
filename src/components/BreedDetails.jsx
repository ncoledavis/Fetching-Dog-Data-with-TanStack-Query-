import { useQuery } from "@tanstack/react-query";

const fetchBreedDetails = async (breedId) => {
  const response = await fetch(
    `https://dogapi.dog/api/v2/breeds/${breedId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch breed details");
  }

  return response.json();
};

const fetchGroups = async () => {
  const response = await fetch("https://dogapi.dog/api/v2/groups");
  if (!response.ok) throw new Error("Failed to fetch groups");
  return response.json();
};

function BreedDetails({ breedId }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["breed", breedId],
    queryFn: () => fetchBreedDetails(breedId),
    enabled: !!breedId,
  });

  // Reuses the cached result from DogGroups — no extra network call
  const { data: groupData } = useQuery({
    queryKey: ["groups"],
    queryFn: fetchGroups,
  });

  if (!breedId) {
    return (
      <div className="card">
        <h2>Breed Details</h2>
        <div className="breed-details-empty">
          <span className="dog-icon"></span>
          <p>Select a breed from the list to see more details.</p>
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="card">
        <h2>Breed Details</h2>
        <p>Loading breed details...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card">
        <h2>Breed Details</h2>
        <p>Error: {error.message}</p>
      </div>
    );
  }

  const breed = data.data.attributes;
  const groupId = data.data.relationships?.group?.data?.id;

  // Look up the group name from the cached groups list
  const groupName = groupData?.data?.find((g) => g.id === groupId)?.attributes?.name ?? null;

  return (
    <div className="card">
      <h2>Breed Details</h2>

      <h3>{breed.name}</h3>

      <div className="breed-stat">
        <strong>Description</strong>
        <span>{breed.description}</span>
      </div>

      <div className="breed-stat">
        <strong>Group</strong>
        {groupName ? (
          <span className="breed-badge breed-badge--group">{groupName}</span>
        ) : (
          <span>—</span>
        )}
      </div>

      <div className="breed-stat">
        <strong>Life Expectancy</strong>
        <span>{breed.life.min} – {breed.life.max} years</span>
      </div>

      <div className="breed-stat">
        <strong>Male Weight</strong>
        <span>{breed.male_weight.min} – {breed.male_weight.max} lbs</span>
      </div>

      <div className="breed-stat">
        <strong>Female Weight</strong>
        <span>{breed.female_weight.min} – {breed.female_weight.max} lbs</span>
      </div>

      <div className="breed-stat">
        <strong>Hypoallergenic</strong>
        <span
          className={`breed-badge ${breed.hypoallergenic ? "breed-badge--yes" : "breed-badge--no"}`}
        >
          {breed.hypoallergenic ? "Yes" : "No"}
        </span>
      </div>
    </div>
  );
}

export default BreedDetails;
