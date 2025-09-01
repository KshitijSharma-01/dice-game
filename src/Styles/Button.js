import styled from "styled-components";

export const Button = styled.button`
  display: flex;
  color: white;
  padding: 10px 18px;
  background: #000000;
  border-radius: 5px;
  min-width: 220px;
  border: none;
  justify-content: center;
  font-size: 16px;
  border: 1px solid transparent;
  transition: 0.4s background ease-in-out;
  cursor: pointer;

  &:hover {
    background: white;
    border: 1px solid black;
    color: black;
    transition: 0.3s background ease-in-out;
  }
`;

export const OutLine = styled(Button)`
color: black;
background-color: white;
border: 1px solid black;
font-weight: 700;
  &:hover {
    background: black;
    border: 1px solid white;
    color: white;
  }
`;