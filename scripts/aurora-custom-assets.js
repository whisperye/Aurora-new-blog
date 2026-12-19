const { existsSync } = require('node:fs');
const path = require('node:path');

function renderSubtitle(config) {
  const configured = Array.isArray(config.subtitle_quotes) ? config.subtitle_quotes : [];
  const quotes = [...new Set(configured.filter(quote => typeof quote === 'string')
    .map(quote => quote.trim()).filter(Boolean))];
  if (!quotes.length && typeof config.subtitle === 'string' && config.subtitle.trim()) {
    quotes.push(config.subtitle.trim());
  }
  if (!quotes.length) return '';

  const escapeText = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const measurements = quotes.map(quote =>
    `<span class="home-subtitle__measure" aria-hidden="true">${escapeText(quote)}</span>`
  ).join('');
  return `<template id="home-subtitle-template"><p class="home-subtitle"><span class="home-subtitle__fallback">${escapeText(quotes[0])}</span><span class="home-subtitle__output" aria-hidden="true"></span>${measurements}</p></template>`;
}

if (hexo.config.theme === 'aurora') {
  const { root } = hexo.config;
  const subtitle = renderSubtitle(hexo.config);
  const css = filename => `<link rel="stylesheet" href="${root}css/${filename}.css">`;
  const script = filename => `<script defer src="${root}js/${filename}.js"></script>`;
  const assets = [css('cursor-style'), script('cursor-effect'), script('embedded-java-cards'),
    css('home-learning-routes'), script('home-learning-routes')];
  if (existsSync(path.join(hexo.source_dir, 'img', 'your-banner.jpg'))) assets.push(css('home-banner'));
  if (subtitle) assets.push(css('home-subtitle'), script('home-subtitle'));

  // Leave the upstream shell and its versioned entry points untouched.
  hexo.extend.injector.register('head_end', assets.join('\n'));
  hexo.extend.injector.register('body_end', () => {
    const postPaths = new Map(hexo.locals.get('posts').map(post => [post.slug, `${root}${post.path}`]));
    const routes = hexo.render.renderSync({
      path: path.join(hexo.base_dir, 'custom', 'journal', 'learning-routes.ejs')
    }, { postUrl: slug => postPaths.get(slug) });
    return `${subtitle}\n${routes}`;
  });
}
