import mediumZoom, { type Zoom } from 'medium-zoom';

let zoom: Zoom | undefined;

/**
 * Makes the images of a documentation article open enlarged on a click. Docusaurus calls this
 * after each page has rendered, on the first load and on every navigation inside the site.
 */
export function onRouteDidUpdate(): void {
  zoom?.detach();
  zoom = mediumZoom('article img', {
    background: 'rgba(0, 0, 0, 0.9)',
    margin: 24,
    scrollOffset: 40,
  });
}
