import { NavLink } from "react-router-dom";
import styled from "styled-components";

interface NavButtonProps {
    to: string;
    title: string;
}

export const NavButton = ({ to, title }: NavButtonProps) => {
    return <NavButtonStyled to={to}>{title}</NavButtonStyled>;
};

const NavButtonStyled = styled(NavLink)`
    padding: ${(props) => props.theme.spacing.xs} ${(props) => props.theme.spacing.sm};
`;