import { lazy } from 'react';

export const Home = lazy(() => import('./home'));
export const Posts = lazy(() => import('./posts'));
export const Post = lazy(() => import('./posts/Post'));
export const NotFound = lazy(() => import('./notFound'));
