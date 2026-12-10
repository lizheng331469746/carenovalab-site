const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function(request, ...rest) { return resolve.call(this, request.startsWith('@/') ? path.join(root, request.slice(2)) : request, ...rest); };
require.extensions['.ts'] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {compilerOptions:{target:ts.ScriptTarget.ES2017,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText, filename);
const {launchCollection} = require('../lib/launch-collection');
const {productCategories} = require('../lib/products');
const {getCatalogDetail} = require('../lib/product-detail/catalog');
const {productPath,productSlug} = require('../lib/product-paths');
const {productMetadata,faqJsonLd} = require('../lib/product-detail/seo');
const sitemap = require('../app/sitemap').default();
process.env.NEXT_PUBLIC_R2_BASE_URL = 'https://example.invalid';
const {asset} = require('../lib/assets');
assert.equal(launchCollection.length,9);
const allPaths=productCategories.flatMap(c=>c.groups.flatMap(g=>g.products.map(p=>productPath(c.slug,g.name,p.name))));
let imageCount=0;
for(const item of launchCollection){
 const p=productPath(item.category,item.group,item.product.name);
 assert.equal(allPaths.filter(v=>v===p).length,1);
 const product=getCatalogDetail(item.category,productSlug(item.group),productSlug(item.product.name));
 assert(product && !product.demo);
 assert.equal(product.seo.canonicalPath,p);
 assert(sitemap.some(s=>s.url.endsWith(p)));
 const metadata=productMetadata(product);
 assert(metadata.robots.index);
 assert.equal(metadata.openGraph.images.length,1);
 assert.equal(JSON.parse(faqJsonLd(product)).mainEntity.length,7);
 assert.equal(product.quickInfo.find(f=>f.label==='MOQ').value,'MOQ confirmed by project');
 for(const img of product.gallery){
  assert(img.alt.length>10);
  const file=path.join(root,'public',img.src);
  const buf=fs.readFileSync(file);
  assert.equal(buf.toString('ascii',0,4),'RIFF');
  assert.equal(buf.toString('ascii',8,12),'WEBP');
  assert.equal(asset(img.src),img.src,'Bundled assets must bypass external R2');
  imageCount++;
 }
}
assert.equal(imageCount,15);
assert(!launchCollection.some(p=>p.product.name==='Kojic Acid Body Lotion'));
assert(allPaths.includes('/products/skincare/facial-cleansers/amino-acid-cleanser'));
console.log('PASS: 9 unique product routes, catalog and sitemap, metadata, 15 WebP assets, external-storage paths, FAQs, MOQ and held draft.');
