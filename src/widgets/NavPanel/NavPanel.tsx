import styled from "styled-components";
import { NavButton } from "../../shared/ui/buttons/NavButton/NavButton";

export const NavPanel = () => {
    return (
        <NavWrapper>
            <NavButton to="/posts" title="Posts" />
            <NavButton to="/profile" title="Profile" />
            <NavButton to="/settings" title="Settings" />
        </NavWrapper>
    );
};

const NavWrapper = styled.nav`
    width: 200px;
    height: fit-content;
    display: flex;
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.md};
    padding: ${({ theme }) => theme.spacing.md};
    background-color: ${({ theme }) => theme.colors.surface};
    border-radius: ${({ theme }) => theme.radius.md};
    box-shadow: ${({ theme }) => theme.shadow.md};
`;