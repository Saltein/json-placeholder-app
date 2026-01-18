import styled from "styled-components";
import { PageWrapper } from "../PageWrapper";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
    selectPosts,
    selectPostsError,
    selectPostsLoading,
} from "../../entities/post/model/slice";
import { useEffect } from "react";
import { fetchPosts } from "../../entities/post/model/thunks";
import { PostCard } from "../../widgets/PostCard/PostCard";
import { fetchUsers } from "../../entities/user/model/thunks";

export const PostsPage = () => {
    const dispatch = useAppDispatch();
    const posts = useAppSelector(selectPosts); // Получение списка постов из состояния
    const loading = useAppSelector(selectPostsLoading); // Получение состояния загрузки
    const error = useAppSelector(selectPostsError); // Получение ошибки, если есть

    useEffect(() => {
        dispatch(fetchPosts()); // Асинхронный экшен для загрузки постов при монтировании компонента
        dispatch(fetchUsers());
    }, [dispatch]);

    useEffect(() => {
        console.log("Posts updated:", posts);
    });

    return (
        <PageWrapper>
            <Wrapper>
                {loading && posts.length === 0 && <div>Loading...</div>}
                {error && <div>Error: {error}</div>}
                {!loading &&
                    !error &&
                    posts.map((post) => (
                        <PostCard key={post.id} postData={post} />
                    ))}
            </Wrapper>
        </PageWrapper>
    );
};

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${(props) => props.theme.spacing.md};
    overflow-y: auto;
`;
