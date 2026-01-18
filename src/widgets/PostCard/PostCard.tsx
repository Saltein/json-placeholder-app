import styled from "styled-components";
import type { Post } from "../../entities/post/model/types";
import { useAppSelector } from "../../app/hooks";

interface PostCardProps {
    postData: Post;
}

export const PostCard = ({ postData }: PostCardProps) => {
    const user = useAppSelector((state) =>
        state.user.items[postData.userId]
    );

    return (
        <PostCardWrapper>
            <h2>{postData.title}</h2>
            <p>{postData.body}</p>
            <span>Author: {user ? user.name : "Loading..."}</span>
        </PostCardWrapper>
    );
};

const PostCardWrapper = styled.div`
    border: 1px solid #ccc;
    padding: ${(props) => props.theme.spacing.md};
    background-color: ${(props) => props.theme.colors.items};
`;
