import styled from "styled-components";

export const TotalScore = ({ score }) => {
  return (
    <ScoreCounter>
      <h1>{score}</h1>
      <p>Totle score</p>
    </ScoreCounter>
  );
};

const ScoreCounter = styled.div`
  max-width: 200px;
  text-align: center;
  h1 {
    font-size: 100px;
    line-height: 100px;
  }
  p {
    font-size: 24px;
    font-weight: 500px;
  }
`;
