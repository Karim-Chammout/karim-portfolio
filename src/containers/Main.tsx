import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

import PageTemplate from './PageTemplate';

const Home = lazy(() => import('../pages/home/Home'));
const Posts = lazy(() => import('../pages/posts'));
const Post = lazy(() => import('../pages/posts/Post'));
const NotFound = lazy(() => import('../pages/notFound'));

const Main = () => {
  return (
    <PageTemplate>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:slug" element={<Post />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTemplate>
  );
};

export default Main;
