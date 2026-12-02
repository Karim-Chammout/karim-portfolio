import sanityClient from '../../client';

export const fetchAllPosts = async () => {
  const postsQuery = `
      *[_type == 'post' && !(_id in path("drafts.**"))] | order(_updatedAt desc) {
        _id,
        title,
        slug,
        description,
        _updatedAt,
        categories[] -> {
          title
        }
      }
    `;

  return sanityClient.fetch(postsQuery);
};
