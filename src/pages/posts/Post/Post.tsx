import emailjs from '@emailjs/browser';
import { PortableText, PortableTextReactComponents } from '@portabletext/react';
import { useQuery } from '@tanstack/react-query';
import { Button, Loader, Seo, TagPill } from 'components';
import { post as postCopy, seo, site } from 'content/siteContent';
import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import sanityClient, { imgUrlFor } from '../../../client';
import { formatDate, isSameDay } from '../../../utils/formatDate';
import { isValidEmail } from '../../../utils/isValidEmail';
import NotFound from '../../notFound';
import { Post as PostData } from '../types';
import { Comments, CustomComponents } from './compositions';
import {
  Article,
  ButtonWrapper,
  CommentItem,
  CommentsHeading,
  CommentsIntro,
  Description,
  Divider,
  Form,
  Header,
  Image,
  Input,
  Label,
  Meta,
  Prose,
  Success,
  Tags,
  TextArea,
  Title,
} from './Post.style';
import { fetchPost } from './postQuery';

interface FormInputType {
  name: string;
  email: string;
  comment: string;
}

const copy = postCopy.comments;

const Post = () => {
  const { slug } = useParams<{ slug: string }>();
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTags, setActiveTags] = useState<Set<string>>(new Set());

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputType>();

  const {
    data: postData,
    isPending,
    isError,
  } = useQuery<PostData | null>({
    queryKey: ['post', slug],
    queryFn: () => fetchPost(slug),
  });

  if (isPending) {
    return (
      <>
        <Seo path={`/posts/${slug}`} type="article" />
        <Loader />
      </>
    );
  }

  if (isError || !postData) {
    return <NotFound />;
  }

  const {
    _id,
    title,
    description,
    categories,
    author,
    publishedAt,
    _createdAt,
    _updatedAt,
    mainImage,
    body,
    comments,
  } = postData;

  const publishedDate = publishedAt ?? _createdAt;
  const hasBeenUpdated = !isSameDay(publishedDate, _updatedAt);
  const imageUrl = mainImage ? imgUrlFor(mainImage).width(1600).auto('format').url() : undefined;
  const socialImageUrl = mainImage
    ? imgUrlFor(mainImage).width(1200).height(630).fit('max').auto('format').url()
    : undefined;
  const postUrl = `${seo.siteUrl}posts/${slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: socialImageUrl ? [socialImageUrl] : undefined,
    datePublished: publishedDate,
    dateModified: _updatedAt,
    author: { '@type': 'Person', name: author.name, url: seo.siteUrl },
    publisher: { '@type': 'Person', name: site.name, url: seo.siteUrl },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    url: postUrl,
  };

  const onSubmit: SubmitHandler<FormInputType> = async (data) => {
    const { name, email, comment } = data;
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedComment) {
      toast.error(copy.emptyError);
      setSubmitted(false);

      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      toast.error(copy.emailError);
      setSubmitted(false);

      return;
    }

    try {
      setIsSubmitting(true);
      await sanityClient.create({
        _type: 'comment',
        post: {
          _type: 'reference',
          _ref: _id,
        },
        name: trimmedName,
        email: trimmedEmail,
        comment: trimmedComment,
      });
      toast.success(copy.successToast);
      setSubmitted(true);
      setIsSubmitting(false);

      /* Sending an email when someone comments on a post */
      emailjs
        .send(
          import.meta.env.VITE_EMAIL_SERVICE_ID,
          import.meta.env.VITE_EMAIL_TEMPLATE_ID,
          {
            post_name: title,
            name: trimmedName,
            email: trimmedEmail,
            comment: trimmedComment,
          },
          import.meta.env.VITE_EMAIL_PUBLIC_KEY
        )
        .catch(() => {
          /* The comment is saved; the notification is best effort. */
        });
    } catch {
      setSubmitted(false);
      setIsSubmitting(false);
      toast.error(copy.genericError);
    }
  };

  return (
    <>
      <Seo
        title={`${title} · ${site.name}`}
        description={description}
        image={socialImageUrl}
        imageAlt={title}
        path={`/posts/${slug}`}
        type="article"
        publishedTime={publishedDate}
        modifiedTime={_updatedAt}
        jsonLd={jsonLd}
      />
      <Article>
        <Header>
          <Title>{title}</Title>
          <Meta>
            <span>
              {postCopy.publishedLabel}{' '}
              <time dateTime={publishedDate}>{formatDate(publishedDate)}</time>
            </span>
            {hasBeenUpdated && (
              <span>
                {postCopy.updatedLabel} <time dateTime={_updatedAt}>{formatDate(_updatedAt)}</time>
              </span>
            )}
          </Meta>
          {categories.length > 0 && (
            <Tags>
              {categories.map((category) => {
                const isActive = activeTags.has(category.title);

                return (
                  <TagPill
                    key={category.title}
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveTags((prev) => {
                        const next = new Set(prev);

                        if (next.has(category.title)) {
                          next.delete(category.title);
                        } else {
                          next.add(category.title);
                        }

                        return next;
                      });
                    }}
                  >
                    {category.title}
                  </TagPill>
                );
              })}
            </Tags>
          )}
        </Header>

        <Description>{description}</Description>

        {imageUrl && <Image src={imageUrl} alt="" loading="lazy" decoding="async" />}

        <Prose>
          <PortableText
            value={body}
            components={CustomComponents as Partial<PortableTextReactComponents>}
          />
        </Prose>

        <Divider />

        <section aria-labelledby="comments-heading">
          <CommentsHeading id="comments-heading">{copy.heading}</CommentsHeading>
          <CommentsIntro>{copy.intro}</CommentsIntro>

          {!submitted ? (
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Label>
                <span>{copy.nameLabel}</span>
                <Input
                  {...register('name', { required: true })}
                  placeholder={copy.namePlaceholder}
                  type="text"
                  name="name"
                  autoComplete="name"
                  data-invalid={!!errors.name || undefined}
                />
              </Label>
              <Label>
                <span>{copy.emailLabel}</span>
                <Input
                  {...register('email', { required: true })}
                  placeholder={copy.emailPlaceholder}
                  type="email"
                  name="email"
                  autoComplete="email"
                  data-invalid={!!errors.email || undefined}
                />
              </Label>
              <Label>
                <span>{copy.commentLabel}</span>
                <TextArea
                  {...register('comment', { required: true })}
                  placeholder={copy.commentPlaceholder}
                  name="comment"
                  rows={6}
                  data-invalid={!!errors.comment || undefined}
                />
              </Label>
              <ButtonWrapper>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  text={isSubmitting ? copy.submitting : copy.submit}
                />
              </ButtonWrapper>
            </Form>
          ) : (
            <Success>
              <h3>{copy.successTitle}</h3>
              <p>{copy.successText}</p>
            </Success>
          )}

          {comments?.map((comment) => (
            <CommentItem key={comment._id}>
              <Comments comments={comment} />
            </CommentItem>
          ))}
        </section>
      </Article>
    </>
  );
};

export default Post;
