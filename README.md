# [Random Gradients](https://randomgradients.com/)

Click or tap the shuffle icon to see another gradient. Gradients can be horizontal, vertical, or radial, but are always colorful.

![Screenshot.](https://netplasticism.com/images/screenshot-1024x768-488.jpg)

## Implementation

Serve `www/` as the document root. The inline script in `www/index.html` generates a new gradient on load and on each activation of the native shuffle button (mouse, tap, Enter or Space). The artwork’s HTML, CSS, SVG and JavaScript are contained in that single file. No separate touch handler, external icon stylesheet or runtime library is needed.

The original independent uniform 24-bit RGB color choices, equal two/three-stop selection and 50% radial probability are retained. The other half is split between horizontal and vertical linear gradients, matching the original description. Gradients use CSS; older engines receive historical prefixed syntax, or a solid random color if gradients are unsupported. A static CSS gradient remains without JavaScript.

The shuffle icon is now inline SVG, with a 44 × 44 CSS pixel target and a keyboard focus indicator. Obsolete Universal Analytics snippets were removed; no replacement analytics property has been configured. Existing installable-app metadata and artwork metadata are retained.

## Tests

Run `node test/gradients.test.js` from the repository root. Tests extract and execute the inline script and cover each orientation, both color counts, one update per click and CSS fallback behavior. For device review, open `www/index.html`, tap repeatedly, try mouse and keyboard, and resize/rotate. The gradient should always fill the viewport, with no navigation or duplicate generation.
