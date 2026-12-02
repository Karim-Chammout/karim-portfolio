import { useQuery } from '@tanstack/react-query';
import { Loader, Seo, TagPill } from 'components';
import { posts as postsContent, site } from 'content/siteContent';
import { useState } from 'react';

import { formatMonthDay, getYear } from '../../utils/formatDate';
import NotFound from '../notFound';
import {
  DateText,
  Description,
  Empty,
  H1,
  List,
  Page,
  Row,
  RowTags,
  RowTitle,
  SearchInput,
  SearchWrapper,
  TagCount,
  TagFilter,
  TagFilterLabel,
  TagList,
  YearGroup,
  YearHeading,
} from './Posts.style';
import { fetchAllPosts } from './postsQuery';
import { PostPreview } from './types';

const groupByYear = (items: Array<PostPreview>) => {
  const groups = new Map<string, Array<PostPreview>>();

  items.forEach((post) => {
    const year = getYear(post._updatedAt);
    const group = groups.get(year) ?? [];

    group.push(post);
    groups.set(year, group);
  });

  return [...groups.entries()];
};

const Posts = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const { data, isPending, isError } = useQuery<Array<PostPreview>>({
    queryKey: ['posts'],
    queryFn: fetchAllPosts,
  });

  const seo = (
    <Seo
      title={`${postsContent.title} · ${site.name}`}
      description={postsContent.description}
      path="/posts"
    />
  );

  if (isPending) {
    return (
      <>
        {seo}
        <Loader />
      </>
    );
  }

  if (isError || !data) {
    return <NotFound />;
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const tagCounts = new Map<string, number>();

  data.forEach((post) => {
    post.categories.forEach((category) => {
      tagCounts.set(category.title, (tagCounts.get(category.title) ?? 0) + 1);
    });
  });

  const allTags = [...tagCounts.entries()].sort(([a], [b]) => a.localeCompare(b));
  const filteredPosts = data.filter((post) => {
    const matchesTag =
      !activeTag || post.categories.some((category) => category.title === activeTag);

    if (!matchesTag) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [post.title, post.description, ...post.categories.map((c) => c.title)]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
  const groupedPosts = groupByYear(filteredPosts);

  const toggleTag = (tag: string) => {
    setActiveTag((current) => (current === tag ? null : tag));
  };

  return (
    <>
      {seo}
      <Page>
        <H1>{postsContent.title}</H1>
        <Description>{postsContent.description}</Description>

        <SearchWrapper>
          <SearchInput
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={postsContent.searchPlaceholder}
            aria-label={postsContent.searchLabel}
          />
        </SearchWrapper>

        {allTags.length > 0 && (
          <TagFilter>
            <TagFilterLabel>{postsContent.filterLabel}</TagFilterLabel>
            <TagList>
              <TagPill
                type="button"
                onClick={() => setActiveTag(null)}
                aria-pressed={activeTag === null}
              >
                {postsContent.allTags}
              </TagPill>
              {allTags.map(([tag, count]) => (
                <TagPill
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  aria-pressed={activeTag === tag}
                  aria-label={postsContent.filterTagAria(tag)}
                >
                  {tag}
                  <TagCount>{count}</TagCount>
                </TagPill>
              ))}
            </TagList>
          </TagFilter>
        )}

        {groupedPosts.length === 0 ? (
          <Empty>{postsContent.emptyState}</Empty>
        ) : (
          <List>
            {groupedPosts.map(([year, group]) => (
              <YearGroup key={year}>
                <YearHeading>{year}</YearHeading>
                <ul>
                  {group.map((post) => (
                    <li key={post._id}>
                      <Row>
                        <DateText dateTime={post._updatedAt}>
                          {formatMonthDay(post._updatedAt)}
                        </DateText>
                        <RowTitle to={`/posts/${post.slug.current}`} data-title>
                          {post.title}
                        </RowTitle>
                        <RowTags>
                          {post.categories.map((category) => (
                            <TagPill
                              key={category.title}
                              type="button"
                              onClick={() => toggleTag(category.title)}
                              aria-pressed={activeTag === category.title}
                              aria-label={postsContent.filterTagAria(category.title)}
                            >
                              {category.title}
                            </TagPill>
                          ))}
                        </RowTags>
                      </Row>
                    </li>
                  ))}
                </ul>
              </YearGroup>
            ))}
          </List>
        )}
      </Page>
    </>
  );
};

export default Posts;
