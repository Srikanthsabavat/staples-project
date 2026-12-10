const convertSplCharToEntities = (titleName) => titleName
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export const titleLoader = ((pagetitle) => {
  if (pagetitle && pagetitle != '') {
    return `<title>${convertSplCharToEntities(pagetitle)}</title>`;
  }
  return '<title>Staples&reg; Official Online Store</title>';
});