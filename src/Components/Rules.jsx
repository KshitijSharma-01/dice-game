import React from "react";
import styled from "styled-components";

const Rules = () => {
  return (
    <RulesContainer>
      <h2>How To play dice games</h2>
      <div className="text">
        <ul>

        <li>Select any number</li>
        <li>Click on dice image</li>
        <li>
          after click on dice if selected number is equal to dice number you
          will get same point as dice{" "}
        </li>
        <li>is you get wrong guss then point will be deducted</li>
        </ul>
      </div>
    </RulesContainer>
  );
};

export default Rules;

const RulesContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  margin-top: 40px;
  border-radius: 10px;
  background-color: #fbf1f1;
  padding: 20px;
  h2 {
    font-size: 24px;
  }

  .text {
    margin-top: 24px;
  }
`;
