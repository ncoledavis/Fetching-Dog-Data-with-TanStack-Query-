import { useState } from "react";
import BreedList from "./components/BreedList";
import BreedDetails from "./components/BreedDetails";
import DogFacts from "./components/DogFacts";
import DogGroups from "./components/DogGroups";

function App() {
  const [selectedBreedId, setSelectedBreedId] = useState(null);

  return (
    <div className="container">
      <header className="app-header">
        <h1>Dog Query App</h1>
        <p>Browse breeds, discover facts, and explore dog groups</p>
      </header>

      <BreedList onSelectBreed={setSelectedBreedId} />

      <BreedDetails breedId={selectedBreedId} />

      <DogFacts />

      <DogGroups />
    </div>
  );
}

export default App;