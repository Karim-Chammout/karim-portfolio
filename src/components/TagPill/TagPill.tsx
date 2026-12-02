import { ComponentPropsWithoutRef } from 'react';

import { Wrapper } from './TagPill.style';

type TagPillProps = ComponentPropsWithoutRef<'button'>;

const TagPill = (props: TagPillProps) => {
  return <Wrapper type="button" {...props} />;
};

export default TagPill;
