import { nav, site } from 'content/siteContent';
import { useContext, useEffect, useState } from 'react';

import Dark from '../../assets/Dark';
import Light from '../../assets/Light';
import { ThemeContext } from '../../globals/context';
import { ClockLink, Nav, NavSurface, PostsLink, Right, ToggleButton } from './Navbar.style';

const { city, timeZone } = site.location;

const clockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone,
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const getClockText = () => {
  const parts = clockFormatter.formatToParts(new Date());
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? '';

  return `${value('weekday')} ${value('hour')}:${value('minute')}, ${city}`;
};

const Navbar = () => {
  const { selectedTheme, themeToggler } = useContext(ThemeContext);
  const [clock, setClock] = useState(getClockText);

  useEffect(() => {
    const intervalId = window.setInterval(() => setClock(getClockText()), 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <NavSurface>
      <Nav>
        <ClockLink to="/" aria-label={`Home, current time in ${city}`}>
          {clock}
        </ClockLink>
        <Right>
          <PostsLink to={nav.posts.href}>{nav.posts.label}</PostsLink>
          <ToggleButton
            type="button"
            onClick={themeToggler}
            aria-label={selectedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={selectedTheme === 'dark'}
          >
            {selectedTheme === 'dark' ? <Light /> : <Dark />}
          </ToggleButton>
        </Right>
      </Nav>
    </NavSurface>
  );
};

export default Navbar;
