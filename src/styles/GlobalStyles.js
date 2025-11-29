import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #f8f8f8;
    color: #24292f;
  }
  * {
    box-sizing: border-box;
  }
`;

export default GlobalStyle;