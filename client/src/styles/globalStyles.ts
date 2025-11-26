import { createGlobalStyle } from "styled-components";
import type { ThemeType } from "./themes";

export const GlobalStyles = createGlobalStyle<{ theme: ThemeType }>`
 * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    font-family: Inter, sans-serif;
  }
`;
