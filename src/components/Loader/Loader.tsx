import { loader as loaderCopy } from 'content/siteContent';

import {
  Body,
  Cursor,
  Dot,
  Dots,
  Line,
  Progress,
  Prompt,
  SrOnly,
  Terminal,
  TitleBar,
  WindowTitle,
  Wrapper,
} from './Loader.style';

const Loader = () => {
  return (
    <Wrapper role="status" aria-live="polite">
      <Terminal aria-hidden="true">
        <TitleBar>
          <Dots>
            <Dot />
            <Dot />
            <Dot />
          </Dots>
          <WindowTitle>{loaderCopy.windowTitle}</WindowTitle>
        </TitleBar>
        <Body>
          <Line>
            <Prompt>$</Prompt> {loaderCopy.command}
          </Line>
          <Line>
            <Prompt>›</Prompt> {loaderCopy.status}
            <Cursor>▍</Cursor>
          </Line>
          <Progress>
            <span />
          </Progress>
        </Body>
      </Terminal>
      <SrOnly>{loaderCopy.label}</SrOnly>
    </Wrapper>
  );
};

export default Loader;
