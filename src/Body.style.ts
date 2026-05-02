import styled from "styled-components";

export const Button = styled.button<{ $width: number }>`
  display: flex;
  width: ${({ $width }) => `${$width}px`};
  background-color: #aa3bff;
`;
