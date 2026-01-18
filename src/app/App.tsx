import styled from "styled-components";
import { NavPanel } from "../widgets";
import { Route, Routes } from "react-router-dom";
import { PostsPage } from "../pages";

function App() {
    return (
        <AppLayout>
            <NavPanel />

            <Routes>
                <Route path="/posts" element={<PostsPage />} />
                <Route
                    path="/profile"
                    element={<Wrapper>Profile Page</Wrapper>}
                />
                <Route
                    path="/settings"
                    element={<Wrapper>Settings Page</Wrapper>}
                />
            </Routes>
        </AppLayout>
    );
}

const AppLayout = styled.div`
    display: flex;
    gap: ${({ theme }) => theme.spacing.xl};
    width: 100%;
    height: 100%;
    padding: ${({ theme }) => theme.spacing.xl};
    background-color: ${({ theme }) => theme.colors.background};
`;

const Wrapper = styled.div`   // Удалить этот компонент и использовать PageWrapper из pages/PageWrapper.tsx
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: ${({ theme }) => theme.colors.surface};
    border-radius: ${({ theme }) => theme.radius.md};
    box-shadow: ${({ theme }) => theme.shadow.md};
`;

export default App;
