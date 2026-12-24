// Runs inside a mockup shown in one of the dashboard's frames, ahead of the mockup's own
// code. The server adds the line that loads it (`sendFramedMockup` in serve.mjs); the mockup
// file on disk is not touched.
//
// A mockup reads the tag at the end of its address as it loads, to open at one screen. The
// browser also reads that tag: when the mockup has an element of the same name it scrolls to
// it, and it scrolls the dashboard too. So the tag is set here for the mockup's code to
// read, and taken off again once that code has run, before the browser gets to act on it.

// In a block, so that no name here meets one of the mockup's own.
{
  const { tag } = document.currentScript.dataset;
  const address = location.pathname;
  history.replaceState(null, '', `${address}#${tag}`);
  document.addEventListener('DOMContentLoaded', () => history.replaceState(null, '', address), { once: true });
}
