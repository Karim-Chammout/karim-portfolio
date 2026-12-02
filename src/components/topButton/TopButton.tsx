import { useEffect, useState } from 'react';

import ArrowUp from './ArrowUp';
import { Wrapper } from './TopButton.style';

const SCROLL_THRESHOLD = 300;

const TopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const scrollListener = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD);
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    scrollListener();

    return () => {
      window.removeEventListener('scroll', scrollListener);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Wrapper
      type="button"
      aria-label="Scroll back to top"
      data-visible={visible}
      onClick={scrollToTop}
      title="Go up"
    >
      <ArrowUp />
    </Wrapper>
  );
};
export default TopButton;
