import styled from 'styled-components';

const Wrapper = styled.div`
  text-align: center;
  margin-top: 80px;
`;

const NotFound = () => (
  <Wrapper>
    <h2>Page Not Found</h2>
    <p>Sorry, this page does not exist.</p>
  </Wrapper>
);


// function NotFound(){
//     throw new Error('I crashed!');
// }

export default NotFound;
