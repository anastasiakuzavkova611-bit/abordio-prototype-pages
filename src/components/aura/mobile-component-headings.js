// Application typography in the B2C catalog is opt-in. Raw Figma references stay intact.
const modalPlaceholderScreens = new Set([
  '275:4847', '282:11772', '282:12342', '282:12492', '282:12567'
]);

export function prepareMobileComponentHeadings(component, { name, screenId }) {
  if (name === 'SetCard') {
    const large = component.getBoundingClientRect().width > 200;
    for (const text of component.querySelectorAll('p')) {
      Object.assign(text.style, {fontSize: large ? '24px' : '20px', lineHeight: large ? '32px' : '24px'});
    }
    return;
  }
  const ordinary = name === 'CardBasicInfo' ||
    name === 'Placeholder' && !modalPlaceholderScreens.has(screenId);
  if (!ordinary) return;
  for (const text of component.querySelectorAll('p,h1,h2,h3')) {
    if (getComputedStyle(text).fontSize !== '24px') continue;
    Object.assign(text.style, { fontSize: '20px', lineHeight: '24px' });
  }
}
