const path = require('node:path');
const { text } = require('node:stream/consumers');

if (hexo.config.theme === 'aurora') {
  const directory = path.join(hexo.base_dir, 'custom', 'journal');
  const { milestones, series } = require(path.join(directory, 'content.js'));
  const pages = {
    timeline: ['成长时间轴', '成長時間軸', 'Timeline'],
    life: ['生活随笔', '生活隨筆', 'Life notes']
  };
  const readJson = async route => JSON.parse(await text(hexo.route.get(route)));
  const render = (name, locals) => hexo.render.render({ path: path.join(directory, `${name}.ejs`) }, locals);
  const writeJson = (route, data) => hexo.route.set(route, JSON.stringify(data));

  hexo.extend.injector.register('head_end',
    `<link rel="stylesheet" href="${hexo.config.root}journal/aurora.css"><script defer src="${hexo.config.root}journal/navigation.js"></script>`);

  hexo.extend.filter.register('after_generate', async () => {
    const site = await readJson('api/site.json');
    const shell = await text(hexo.route.get('index.html'));
    const posts = (await Promise.all(hexo.route.list()
      .filter(route => /^api\/articles\/[^/]+\.json$/.test(route)).map(readJson)))
      .filter(post => !post.hidden).sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
    const bySlug = new Map(posts.map(post => [post.slug, post]));
    const postUrl = slug => bySlug.has(slug) ? `${bySlug.get(slug).permalink}/` : undefined;

    const assigned = new Set();
    for (const [group, slugs] of Object.entries(series)) {
      const items = [...new Set(slugs)].map(slug => bySlug.get(slug)).filter(Boolean);
      if (items.length < 2) continue;
      for (const post of items) {
        if (assigned.has(post.slug)) continue;
        const links = await render('series', { group, items, post, postUrl });
        writeJson(post.path, { ...post, content: links + post.content });
        assigned.add(post.slug);
      }
    }

    const formatDay = new Intl.DateTimeFormat('sv-SE', {
      timeZone: hexo.config.timezone || undefined, year: 'numeric', month: '2-digit', day: '2-digit'
    });
    const notes = posts.filter(post => post.tags.some(tag => tag.name === '生活')).map(post => ({
      title: post.title, href: postUrl(post.slug), day: formatDay.format(new Date(post.date))
    }));
    for (const [slug, [title, traditional, en]] of Object.entries(pages)) {
      site.theme_config.menu[slug] = {
        name: slug, path: `/page/${slug}`, i18n: { 'zh-CN': title, 'zh-TW': traditional, en }
      };
      const content = await render(slug, { notes, milestones, postUrl });
      const symbolsCount = content.replace(/<[^>]+>|\s/g, '').length;
      const date = posts[0]?.date || milestones[0]?.[0] || '2026-01-01';
      const route = `api/pages/${slug}/index.json`;
      writeJson(route, {
        title, uid: slug, path: route, comments: false, covers: site.theme_config.site.avatar, content, text: title,
        count_time: { symbolsCount, symbolsTime: `${Math.ceil(symbolsCount / 500)} mins.` },
        data: [], toc: '', date, updated: date
      });
      hexo.route.set(`page/${slug}/index.html`, shell);
    }
    writeJson('api/site.json', site);
  }, 40);
}
