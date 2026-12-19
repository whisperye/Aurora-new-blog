(() => {
  // Aurora 2.5.3 fetches custom page data only when its view mounts.
  // Load a new document when moving directly between two custom page slugs.
  const isCustomPage = pathname => /^\/page\/[^/]+\/?$/.test(pathname);
  const isJournalPage = pathname => /^\/page\/(?:timeline|life)\/?$/.test(pathname);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    const link = target.closest?.('a[href]');
    if (link?.hasAttribute('download') || (link?.target && link.target !== '_self')) return;
    const mobileItem = target.closest?.('#App-Mobile-Profile > ul > li');
    const slug = target.closest?.('[data-menu]')?.dataset.menu ||
      mobileItem?.querySelector('span:nth-child(2)')?.textContent.trim();
    const href = link?.href || (slug === 'timeline' || slug === 'life' ? `/page/${slug}/` : null);
    if (!href) return;
    const destination = new URL(href, location.href);
    if (destination.origin !== location.origin || !isCustomPage(location.pathname) || !isCustomPage(destination.pathname)) return;
    if (!isJournalPage(location.pathname) && !isJournalPage(destination.pathname)) return;
    if (destination.pathname.replace(/\/$/, '') === location.pathname.replace(/\/$/, '')) return;
    event.preventDefault();
    event.stopPropagation();
    location.assign(destination.href);
  }, true);
})();
