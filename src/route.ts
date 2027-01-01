import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// The sidebar shows only the subject you are reading, and previous/next stay inside it.
export const onRequest = defineRouteMiddleware(({ locals }) => {
  const route = locals.starlightRoute;
  const home = `/${route.id.split('/')[0]}/`;
  const link = (e: any): boolean => (e.type === 'link' ? e.href.startsWith(home) : e.entries.some(link));
  const group: any = route.sidebar.find((e) => e.type === 'group' && link(e));
  if (!group) return;
  const plain = { type: 'link' as const, isCurrent: false, badge: undefined, attrs: {} };
  const portfolio = (route.sidebar.at(-1) as any).href;
  route.sidebar = [{ ...plain, label: '← All subjects', href: '/' }, { ...group, collapsed: false }, { ...plain, label: 'Author’s portfolio ↗', href: portfolio }];
  for (const way of ['prev', 'next'] as const) if (!route.pagination[way]?.href.startsWith(home)) route.pagination[way] = undefined;
});
