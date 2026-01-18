import styled from "styled-components";

interface PageWrapperProps {
    children: React.ReactNode;
}

export const PageWrapper = ({ children }: PageWrapperProps) => {
    return <Wrapper>{children}</Wrapper>;
};

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    padding: ${({ theme }) => theme.spacing.lg};
    display: flex;
    background: ${({ theme }) => theme.colors.surface};
    border-radius: ${({ theme }) => theme.radius.md};
    box-shadow: ${({ theme }) => theme.shadow.md};
`;
