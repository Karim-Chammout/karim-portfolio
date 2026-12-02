import { createClient } from '@sanity/client';
import { createImageUrlBuilder, SanityImageSource } from '@sanity/image-url';

const sanityConfig = {
  projectId: import.meta.env.VITE_PUBLIC_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_PUBLIC_SANITY_DATASET,
  token: import.meta.env.VITE_SANITY_API_TOKEN,
  ignoreBrowserTokenWarning: true,
  apiVersion: '2026-12-01',
  useCdn: true,
};

const sanityClient = createClient(sanityConfig);
const builder = createImageUrlBuilder(sanityClient);

export const imgUrlFor = (source: SanityImageSource) => {
  return builder.image(source);
};

export default sanityClient;
