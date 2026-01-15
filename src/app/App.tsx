import styled from "styled-components";

function App() {
  return (
    <AppLayout>
      <Wrapper>aboba</Wrapper>
    </AppLayout>
  );
}

const AppLayout = styled.div`
  height: 100%;
  padding: 32px;
`;

const Wrapper = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #eee;
  border-radius: 16px;
`;

export default App;
