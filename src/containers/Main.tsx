import { lazy } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';

import PageTemplate from './PageTemplate';

const Home = lazy(() => import('../pages/home/Home'));
const Posts = lazy(() => import('../pages/posts'));
const Post = lazy(() => import('../pages/posts/Post'));
const NotFound = lazy(() => import('../pages/notFound'));

const LegacyPostRedirect = () => {
  const { slug } = useParams<{ slug: string }>();

  return <Navigate to={slug ? `/posts/${slug}` : '/posts'} replace />;
};

const Main = () => {
  return (
    <PageTemplate>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:slug" element={<Post />} />

        {/* Old URLs still work */}
        <Route path="/blog" element={<Navigate to="/posts" replace />} />
        <Route path="/blog/:slug" element={<LegacyPostRedirect />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/contact" element={<Navigate to="/" replace />} />
        <Route path="/projects" element={<Navigate to="/" replace />} />
        <Route path="/splash" element={<Navigate to="/" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTemplate>
  );
};

export default Main;
