import styled from "styled-components";
import StartGames from "./Components/StartGames";
import { useState } from "react";
import GamePlay from "./Components/GamePlay";

const Button = styled.button`
  background-color: black;
  color: white;
  padding: 10px;
`;

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);
  const toggleGamePlay = () => {
    setIsGameStarted((pre) => !pre);
  };
  return (
    <>{isGameStarted ? <GamePlay /> : <StartGames toggle={toggleGamePlay} />}</>
  );
}

export default App;
