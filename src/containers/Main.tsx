import { Home, NotFound, Post, Posts } from 'pages';
import { Route, Routes } from 'react-router-dom';

import PageTemplate from './PageTemplate';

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
