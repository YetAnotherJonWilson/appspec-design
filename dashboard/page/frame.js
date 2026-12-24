// A mockup shown inside the dashboard. A mockup file is a whole page: notes, controls, and
// somewhere among them the drawn screen. The frame loads the file as it is and, where it can
// find the drawn screen, shows that part alone, scaled to fit. A mockup whose whole page is
// the screen, under a bar of notes and controls, is shown with that bar hidden. The mockup's
// file does not change.

/** Where a mockup keeps its drawn screen, most specific first. */
const SCREEN = ['#scr', '#stage', '#screen', '.screen'];

/** The bar of notes and controls above a mockup that is otherwise all screen. */
const CONTROLS = '.knobs';

const WIDE = 1360;
const NARROW = 390;
/** The height shown of a mockup that is one whole page, with no screen to cut down to. */
const PAGE_HEIGHT = { wide: 820, narrow: 760 };

export const mockupAddress = (file, tag) => `/mockups/${file}${tag ? `#${tag}` : ''}`;

/** Hides the mockup's bar of controls, and has the mockup lay itself out again without it. */
function hideControls(doc) {
  const shown = [...doc.querySelectorAll(CONTROLS)].filter((bar) => bar.style.display !== 'none');
  if (shown.length === 0) return;
  for (const bar of shown) bar.style.display = 'none';
  doc.defaultView.dispatchEvent(new Event('resize'));
}

/**
 * The frame for `file` opened at `tag`. `narrow` asks for a phone's width; a drawing that
 * has one width only is shown at that width, and `onOneWidth` is told. `small` makes a
 * picture to look at, not to use: it loads only when scrolled near and takes no clicks.
 */
export function mockupFrame(file, tag, { narrow = false, small = false, onOneWidth = () => {} } = {}) {
  const box = document.createElement('div');
  box.className = `frame${small ? ' small' : ''}`;
  const iframe = document.createElement('iframe');
  iframe.title = `The mockup ${file}${tag ? ` at ${tag}` : ''}`;
  if (small) {
    iframe.loading = 'lazy';
    iframe.inert = true;
  }
  let wide = !narrow;
  const setWidth = () => {
    iframe.style.width = `${wide ? WIDE : NARROW}px`;
    iframe.style.height = `${wide ? PAGE_HEIGHT.wide : PAGE_HEIGHT.narrow}px`;
    box.style.maxWidth = wide ? '' : `${NARROW}px`;
  };
  setWidth();
  // The frame asks the server to set the tag, for the reason `in-frame.js` gives.
  iframe.src = `/mockups/${file}${tag ? `?at=${tag}` : ''}`;
  box.append(iframe);

  const widen = () => {
    wide = true;
    setWidth();
    onOneWidth();
  };

  const fit = () => {
    const doc = iframe.contentDocument;
    const available = box.clientWidth;
    if (!doc?.body || available === 0) return;
    const screen = SCREEN.map((selector) => doc.querySelector(selector)).find(
      (found) => found && found.offsetWidth > 0 && found.offsetHeight > 0,
    );

    if (!screen) {
      // One whole page: show its top at the frame's own size, and let it scroll inside.
      hideControls(doc);
      if (!wide && doc.documentElement.scrollWidth > NARROW + 10) return widen(), fit();
      const width = wide ? WIDE : NARROW;
      const scale = Math.min(1, available / width);
      iframe.style.transform = `scale(${scale})`;
      box.style.height = `${iframe.offsetHeight * scale}px`;
      return;
    }

    if (!wide && screen.offsetWidth > NARROW + 10) return widen(), fit();
    // Lay the whole page out with nothing to scroll, then show the screen's own rectangle.
    iframe.style.height = `${doc.documentElement.scrollHeight}px`;
    iframe.contentWindow.scrollTo(0, 0);
    let rect = screen.getBoundingClientRect();
    if (rect.right > iframe.offsetWidth) {
      iframe.style.width = `${Math.ceil(rect.right + rect.left)}px`;
      rect = screen.getBoundingClientRect();
    }
    const scale = Math.min(1, available / rect.width);
    iframe.style.transform = `scale(${scale}) translate(${-rect.left}px, ${-rect.top}px)`;
    box.style.height = `${rect.height * scale}px`;
  };

  iframe.addEventListener('load', () => {
    fit();
    // A mockup may finish drawing itself a moment after it loads.
    setTimeout(fit, 500);
  });
  new ResizeObserver(fit).observe(box);
  return box;
}
