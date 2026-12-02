import { formatDate } from '../../../../utils/formatDate';
import { Comment } from '../../types';
import { CommentDate, CommentHeader, CommentName, CommentText } from '../Post.style';

const Comments = ({ comments }: { comments: Comment }) => {
  const { name, comment, _createdAt } = comments;

  return (
    <>
      <CommentHeader>
        <CommentName>{name}</CommentName>
        <CommentDate>{formatDate(_createdAt)}</CommentDate>
      </CommentHeader>
      <CommentText>{comment}</CommentText>
    </>
  );
};

export default Comments;
