import fs from 'node:fs';
import path from 'node:path';

const seo = JSON.parse(fs.readFileSync(new URL('./src/data/seo.json', import.meta.url), 'utf8'));

/** After the build, write dist/<route>/index.html with that route's own title,
 *  description and canonical, so crawlers and link previews see them without JavaScript. */
export function seoPages() {
  let outDir;
  return {
    name: 'seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      for (const [route, meta] of Object.entries(seo.pages)) {
        if (route === '/') continue;
        const url = seo.origin + route;
        const set = (source, key, value) =>
          source.replace(new RegExp(`(${key}"\\s+(?:content|href)=")[^"]*`), (_, start) => start + value);
        let page = html.replace(/<title>.*?<\/title>/, () => `<title>${meta.title}</title>`);
        for (const key of ['name="description', 'property="og:description', 'name="twitter:description']) {
          page = set(page, key, meta.description);
        }
        for (const key of ['property="og:title', 'name="twitter:title']) page = set(page, key, meta.title);
        for (const key of ['rel="canonical', 'property="og:url']) page = set(page, key, url);
        fs.mkdirSync(path.join(outDir, route), { recursive: true });
        fs.writeFileSync(path.join(outDir, route, 'index.html'), page);
      }
    }
  };
}
