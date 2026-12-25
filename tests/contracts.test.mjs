import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { services, routes, brand, contactHref, comfortChoices } from '../src/lib/content.js';
import { houseFigure, header } from '../src/lib/visuals.js';
const read=path=>readFile(new URL(path, import.meta.url),'utf8');
test('six unique services generate six static slugs',()=>{assert.equal(services.length,6);assert.equal(new Set(services.map(x=>x.id)).size,6);});
test('real contractor facts are absent, not fabricated',()=>{assert.equal(brand.name,'Atmos');assert.equal(brand.demo,true);assert.equal(brand.phone,null);assert.equal(brand.contactEndpoint,null);assert.equal(brand.schedulingEndpoint,null);assert.deepEqual(brand.serviceAreas,[]);assert.deepEqual(brand.verifiedReviews,[]);});
test('four authored comfort routes connect guide to intake',()=>{assert.equal(Object.keys(routes).length,4);for(const r of Object.values(routes)){assert.match(r.href,/^\/(?:services|heating-cooling)\//);assert.match(r.contactHref,/^\/contact\/\?service=/);assert.match(r.contactHref,/#request$/);}assert.match(routes.replace.contactHref,/intent=estimate/);assert.match(routes.uneven.contactHref,/concern=uneven/);});
test('interactive house is labeled as illustrative',()=>{const html=houseFigure();assert.match(html,/NOT LIVE DATA/);assert.match(html,/aria-pressed="true"/);assert.match(html,/<svg/);});
test('selector exposes keyboard controls and cautions',async()=>{const html=await read('../src/components/ComfortSelector.astro');assert.match(html,/role="group"/);assert.match(html,/not an equipment diagnosis/i);assert.match(html,/data-comfort=/);});
test('service detail is a reusable Astro module driven by service data',async()=>{const html=await read('../src/components/ServiceDetail.astro');assert.match(html,/service\.symptoms\.map/);assert.match(html,/service\.scope\.map/);assert.match(html,/service\.safeSteps\.map/);assert.match(html,/service\.heroLine/);assert.match(html,/What you might notice/);});
test('service cards and navigation use Astro canonical paths',async()=>{const card=await read('../src/components/ui/ServiceCard.astro');assert.match(card,/\/services\//);assert.match(card,/service\.id/);assert.match(header('/'),/aria-current="page"/);});
test('browser-only scripts never send demo details anywhere',async()=>{
 for(const file of ['../src/scripts/interactions.js','../src/scripts/request-preview.js']){
   const script=await read(file);
   assert.doesNotMatch(script,/fetch\(|sendBeacon\(|XMLHttpRequest\(|localStorage|sessionStorage/);
 }
 const preview=await read('../src/scripts/request-preview.js');
 assert.match(preview,/Nothing was submitted, saved on a server/);
 assert.match(preview,/form\.addEventListener\('submit', event => event\.preventDefault\(\)\)/);
 assert.match(preview,/\.textContent = noteField\.value\.trim\(\)/);
});
test('Astro static routes and shell exist',async()=>{for(const p of ['index.astro','about.astro','areas.astro','contact.astro','heating-cooling.astro','services/index.astro','services/[slug].astro']){assert.match(await read(`../src/pages/${p}`),/SiteLayout/);}const dynamic=await read('../src/pages/services/[slug].astro');assert.match(dynamic,/getStaticPaths/);assert.match(await read('../src/layouts/SiteLayout.astro'),/robots/);});
test('no legacy html or service query links in site source',async()=>{for(const p of ['../src/lib/content.js','../src/lib/visuals.js','../src/lib/templates.js']){assert.doesNotMatch(await read(p),/href="\/[a-z-]+\.html/);assert.doesNotMatch(await read(p),/service\.html\?type=/);}});

test('service guides retain contextual intake URLs',async()=>{const component=await read('../src/components/ServiceDetail.astro');assert.match(component,/contactHref/);assert.match(component,/service\.id/);assert.match(component,/intent: service\.id === 'replacement'/);for(const service of services)assert.match(contactHref({service:service.id}),new RegExp(`service=${service.id}`));});
test('native Astro contact explains non-submission, sample data and emergency limits',async()=>{
 const { heatingCooling }=await import('../src/lib/templates.js');
 const page=await read('../src/pages/contact.astro');
 const journey=await read('../src/components/ContactJourney.astro');
 const form=await read('../src/components/RequestPreviewForm.astro');
 assert.match(page,/<ContactJourney\s*\/>/);
 assert.match(journey,/fictional contractor/i);
 assert.match(journey,/urgent hazard/i);
 assert.match(form,/nothing is sent to a contractor/i);
 assert.match(form,/browser may retain autofill/i);
 assert.match(form,/request-type/);
 assert.match(form,/id="request"/);
 assert.match(form,/requestIntents\.map/);
 assert.match(form,/services\.map/);
 assert.match(form,/id="fill-sample"[^>]*disabled/);
 assert.match(heatingCooling(),/services\/heating/);
 assert.match(heatingCooling(),/services\/cooling/);
});
test('data contract and URLs are stable for reuse without a CMS',()=>{for(const service of services){assert.match(service.id,/^[a-z]+(?:-[a-z]+)*$/);assert.ok(service.description.length>=35);for(const key of ['symptoms','scope','safeSteps'])assert.ok(service[key].length>=3);}assert.equal(contactHref(),'/contact/#request');assert.match(contactHref({service:'cooling',concern:'warm',intent:'repair'}),/^\/contact\/\?service=cooling&concern=warm&intent=repair#request$/);});


test('nested Astro pages import existing local files', async()=>{
  const { access }=await import('node:fs/promises');
  for(const file of ['../src/pages/index.astro','../src/pages/about.astro','../src/pages/areas.astro','../src/pages/contact.astro','../src/pages/heating-cooling.astro','../src/pages/services/index.astro','../src/pages/services/[slug].astro','../src/components/ServiceOverview.astro','../src/components/ServiceDetail.astro']){
    const text=await read(file);
    for(const match of text.matchAll(/from ['"](\.[^'"]+)['"]/g)){
      await assert.doesNotReject(access(new URL(match[1],new URL(file,import.meta.url))),`${file} cannot resolve ${match[1]}`);
    }
  }
});


test('portfolio intake has no native data submission or enabled action without scripts', async()=>{

 const contact=await read('../src/components/RequestPreviewForm.astro');
 assert.match(contact,/<form id="contact-form"/);
 assert.match(contact,/id="preview-request"[^>]*disabled/);
 assert.doesNotMatch(contact, /type="submit"/);
 assert.doesNotMatch(contact, /\sname="(?:name|email|zip|service|requestType|message|understand)"/);
 assert.match(contact, /<noscript>/);
 assert.match(contact, /id="request-preview"[^>]*hidden/);
 assert.match(contact, /<fieldset/);
 assert.match(contact, /aria-describedby=/);
 const interactions=await read('../src/scripts/interactions.js');
 const preview=await read('../src/scripts/request-preview.js');
 assert.match(interactions,/initRequestPreview\(\{ routes \}\)/);
 assert.match(preview, /previewButton\?\.addEventListener\('click'/);
 assert.match(preview, /form\.addEventListener\('submit', event => event\.preventDefault\(\)\)/);
});

test('all shared preview navigation is honest about demo-only contact', async()=>{
 const {header,footer}=await import('../src/lib/visuals.js');
 for(const html of [header('/'),footer()]) assert.match(html, /Preview (?:a request|request)/);
 const component=await read('../src/components/ServiceDetail.astro');
 assert.match(component,/Preview a request/);
});


test('open navigation can be dismissed with Escape from the trigger',async()=>{
 const script=await read('../src/scripts/interactions.js');
 assert.match(script,/document\.addEventListener\('keydown'/);
 assert.match(script,/menu && !menu\.hidden/);
 assert.match(script,/menuBtn\?\.focus\(\)/);
});

import { rebaseHtml } from '../scripts/rewrite-pages.mjs';
test('GitHub Pages link rewrite preserves local anchors, external links and contact context', () => {
  const sample = '<a href="/services/">guide</a><a href="/contact/?service=heating#request">preview</a><a href="#main">skip</a><img src="/favicon.svg"><a href="https://example.com">external</a>';
  const once = rebaseHtml(sample);
  assert.match(once, /href="\/modular-HVAC\/contact\/\?service=heating#request"/);
  assert.match(once, /href="\/modular-HVAC\/services\/"/);
  assert.match(once, /src="\/modular-HVAC\/favicon.svg"/);
  assert.match(once, /href="#main"/);
  assert.match(once, /href="https:\/\/example\.com"/);
  assert.equal(rebaseHtml(once), once);
});

test('Astro editorial home sections are semantic modules rather than string-template wrappers', async () => {
  const names = ['Hero','ComfortStatement','ComfortSelector','SeasonalGuide','ServiceOverview','VisitProcess','AreasTeaser','FinalCTA'];
  for (const name of names) {
    const source = await read(`../src/components/${name}.astro`);
    assert.match(source, /<section\b/, `${name} should own its semantic section`);
    assert.doesNotMatch(source, /set:html=\{(?:rebaseMarkup\()?\s*(?:hero|seasonal|introStatement|serviceOverview|clearProcess|areasSnippet|selectors|cta)\(/,
      `${name} should not be a string-template wrapper`);
  }
});
test('service guide headings are specific and authored per service', () => {
  for (const service of services) {
    assert.ok(service.heroLine?.length > 12, service.id);
    assert.doesNotMatch(service.heroLine, /guesswork|best|peace of mind/i);
    assert.ok(service.heroLine.endsWith('.'), service.id);
  }
});
test('comfort options and context carry through to demo-only request', async () => {
  const {comfortChoices}=await import('../src/lib/content.js');
  const choices=await read('../src/components/ComfortSelector.astro');
  assert.equal(comfortChoices.length, 4);
  for (const choice of comfortChoices) assert.ok(routes[choice.key]?.contactHref.includes('concern='));
  assert.match(choices,/data-comfort=/);
  assert.match(choices,/outcome-request/);
  assert.match(choices,/aria-live="polite"/);
});

test('services index reuses the same semantic Astro service modules', async () => {
 const page=await read('../src/pages/services/index.astro');
 assert.match(page, /<ServiceOverview\b/);
 assert.match(page, /<FinalCTA\b/);
 assert.match(page, /houseFigure/);
 assert.doesNotMatch(page, /servicesPage\(/);
});

test('Fontshare typography stays consistent across all Astro routes', async () => {
  const css=await read('../src/styles/global.css');
  const shell=await read('../src/layouts/SiteLayout.astro');
  assert.match(css,/--heading:'Cabinet Grotesk'/);
  assert.match(css,/--body:'Ranade'/);
  assert.match(css,/--mono:'IBM Plex Mono'/);
  assert.doesNotMatch(css,/Bricolage Grotesque|DM Sans|fonts\.googleapis\.com\/css2\?family=Bricolage/);
  assert.match(shell,/api\.fontshare\.com\/v2\/css/);
  assert.match(shell,/cabinet-grotesk@400,500,700,800/);
  assert.match(shell,/ranade@400,500,700/);
  assert.match(shell,/display=swap/);
  assert.match(shell,/fonts\.googleapis\.com\/css2\?family=IBM\+Plex\+Mono/);
  assert.match(css,/@media\(max-width:350px\)/);
});

test('Cinematic hero is one semantic H1 with contextual CTAs and no decorative labels',async()=>{
 const hero=await read('../src/components/Hero.astro');
 assert.match(hero,/<h1 id="home-title">Make room/);
 assert.match(hero,/href="#comfort-selector">Find my next step/);
 const atlas=await read('../src/components/ComfortSelector.astro');
 assert.match(atlas,/id="comfort-selector"/);
 assert.match(atlas,/data-plan-controls/);
 assert.match(atlas,/data-plan-hazard/);
 assert.match(hero,/href="\/contact\/#request"/);
 assert.match(hero,/No bookings or quotes are submitted/);
 assert.doesNotMatch(hero,/SectionLabel|hero-paper-label|arrowUp|hero-kicker/);
 assert.match(hero,/hero-cinematic-scene/);
 assert.match(hero,/data-hero-asset/);
});
test('Layered house hero has accessible static and reduced-motion fallbacks',async()=>{
 const hero=await read('../src/components/Hero.astro');
 const css=await read('../src/styles/global.css');
 const script=await read('../src/scripts/interactions.js');
 for(const name of ['atmos-house.webp','atmos-house-mobile.webp','atmos-garden.webp','atmos-atmosphere.webp'])assert.match(hero,new RegExp(name));
 assert.match(hero,/aria-label="Conceptual three-dimensional cutaway/);
 assert.match(hero,/houseFigure\(\)/);
 assert.match(hero,/width="1400" height="1050"/);
 assert.match(css,/@media \(prefers-reduced-motion:reduce\)/);
 assert.match(script,/requestAnimationFrame\(updateScene\)/);
 assert.match(script,/matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
 assert.match(script,/showFallback/);
 assert.doesNotMatch(script,/setInterval\(|localStorage|sessionStorage/);
});
test('Existing compact logo motif is retained while its cluttered descriptor is removed',async()=>{
 const visuals=await read('../src/lib/visuals.js');
 assert.match(visuals,/function logomark\(/);
 assert.match(visuals,/M9 35V17\.5L24 7l15 10\.5V35/);
 assert.doesNotMatch(visuals,/HOME CLIMATE CARE/);
 assert.match(visuals,/Preview a request/);
});

test('Hosting deployment is guarded until all four hero artwork files are committed', async () => {
  const workflow = await read('../.github/workflows/deploy-firebase.yml');
  const script = await read('../scripts/verify-hero-assets.mjs');
  assert.match(workflow,/node scripts\/verify-hero-assets\.mjs/);
  assert.match(script,/atmos-house-mobile\.webp/);
  assert.match(script,/atmos-atmosphere\.webp/);
  assert.match(script,/atmos-garden\.webp/);
  assert.match(script,/Missing hero art:/);
});

test('Comfort selector binds four authored concerns to accessible choices, guidance and contextual requests',async()=>{
  const source=await read('../src/components/ComfortSelector.astro');
  const script=await read('../src/scripts/interactions.js');
  assert.match(source,/class="comfort-choices atlas-choices"/);
  assert.match(source,/data-comfort-state="warm"/);
  assert.match(source,/role="group"/);
  assert.match(source,/aria-pressed=/);
  assert.match(source,/aria-live="polite"/);
  assert.match(source,/outcome-link-label/);
  assert.match(source,/outcome-request/);
  assert.match(source,/not an equipment diagnosis/i);
  assert.doesNotMatch(source,/arrowUp|icon\('arrow'/);
  assert.match(script,/interfaceElement\.dataset\.comfortState = button\.dataset\.comfort/);
  for(const choice of comfortChoices) assert.ok(routes[choice.key]?.contactHref?.includes('concern='));
});
test('Parallax is bounded, pointer-only and honors motion preference',async()=>{
  const script=await read('../src/scripts/interactions.js');
  assert.match(script,/!finePointer\.matches \|\| heroParallax/);
  assert.match(script,/depth \* 5/);
  assert.match(script,/centerOffset \* 6/);
  assert.match(script,/motionPreference\.matches/);
});

test('Seasonal paths remain two real service guides with no fabricated promises', async()=>{
  const {seasonalPaths,brand}=await import('../src/lib/content.js');
  assert.deepEqual(seasonalPaths.map(p=>p.id),['heating','cooling']);
  assert.deepEqual(seasonalPaths.map(p=>p.href),['/services/heating/','/services/cooling/']);
  for(const path of seasonalPaths){
    assert.equal(path.service,path.id);
    assert.equal(path.observations.length,3);
    assert.doesNotMatch(path.description,/guarantee|same.day|licensed|save money|free estimate/i);
  }
  assert.equal(brand.companyStory.approved,false);
  assert.equal(brand.companyStory.origin,null);
  assert.deepEqual(brand.companyStory.people,[]);
});
test('Seasonal paths are compact authored links without competing illustrations',async()=>{
  const section=await read('../src/components/SeasonalGuide.astro');
  const card=await read('../src/components/SeasonPathCard.astro');
  const css=await read('../src/styles/continuity.css');
  assert.match(section,/seasonalPaths\.map/);
  assert.match(section,/seasonal-flow/);
  assert.match(card,/<a class:list=/);
  assert.match(card,/href=\{path\.href\}/);
  assert.doesNotMatch(card,/SeasonRoomIllustration|tile-arrow|arrowUp/);
  assert.match(css,/\.seasonal-flow \.season-path/);
  assert.match(css,/@media \(max-width:390px\)/);
});

test('request intent options and validated route context are centrally managed',async()=>{
 const {requestIntents,services,routes}=await import('../src/lib/content.js');
 assert.deepEqual(requestIntents.map(x=>x.id),['repair','maintenance','estimate','unsure']);
 for(const path of Object.values(routes)){
   assert.ok(services.some(service=>service.id===path.service)||path.service==='unsure');
   assert.ok(requestIntents.some(intent=>intent.id===path.intent));
 }
 const preview=await read('../src/scripts/request-preview.js');
 assert.match(preview,/Object\.hasOwn\(routes, concern\)/);
 assert.match(preview,/\.selectedOptions\[0\]\.text/);
 assert.match(preview,/sampleButton\?\.addEventListener\('click'/);
 assert.match(preview,/summary\.focus\(\)/);
 assert.match(preview,/editButton\?\.addEventListener\('click'/);
 assert.doesNotMatch(preview,/\.innerHTML\s*=/);
});
test('contact page is assembled from native Astro modules, not the legacy template',async()=>{
 const page=await read('../src/pages/contact.astro');
 const template=await read('../src/lib/templates.js');
 const form=await read('../src/components/RequestPreviewForm.astro');
 assert.match(page,/ContactJourney/);
 assert.doesNotMatch(page,/set:html/);
 assert.doesNotMatch(template,/function contactPage/);
 assert.match(form,/id="customer-service"/);
 assert.match(form,/id="request-type"/);
 assert.match(form,/id="contact-status"/);
 assert.match(form,/id="request-context"/);
 assert.match(form,/id="request-preview"/);
});

test('fictional sample notes follow the service context instead of reusing cooling copy',async()=>{
 const script=await read('../src/scripts/request-preview.js');
 for(const id of ['heating','cooling','heat-pumps','air-quality','maintenance','replacement','unsure'])
   assert.ok(script.includes(id+':') || script.includes("'"+id+"':"), id);
 assert.match(script,/noteField\.value = exampleNotes\[topicField\.value\]/);
});

test('About page is authored Astro content with a verified-story gate',async()=>{
 const page=await read('../src/pages/about.astro');
 const body=await read('../src/components/AboutExperience.astro');
 const templates=await read('../src/lib/templates.js');
 assert.match(page,/<AboutExperience\s*\/>/);
 assert.doesNotMatch(page,/set:html/);
 assert.doesNotMatch(templates,/function aboutPage/);
 assert.match(body,/story\?\.approved === true/);
 assert.match(body,/typeof story\.origin === 'string'/);
 assert.match(body,/hasApprovedStory &&/);
 assert.match(body,/\/services\//);
 assert.match(body,/\/contact\/#request/);
 assert.doesNotMatch(body,/01 \/|02 \/|03 \/|proof-placeholder|OUR APPROACH|GOOD SERVICE IS CLEAR SERVICE/);
 assert.doesNotMatch(body,/AboutHouseStudy|about-authored-illustration/);
 assert.equal(brand.companyStory.approved,false);
 assert.equal(brand.companyStory.origin,null);
});

test('Service Areas uses authored Astro modules without false ZIP coverage',async()=>{
 const page=await read('../src/pages/areas.astro');
 const body=await read('../src/components/AreasExperience.astro');
 const legacy=await read('../src/lib/templates.js');
 const interactions=await read('../src/scripts/interactions.js');
 assert.match(page,/<AreasExperience\s*\/>/);
 assert.doesNotMatch(page,/set:html/);
 assert.doesNotMatch(legacy,/function areasPage/);
 assert.match(body,/brand\.coverageApproved === true/);
 assert.match(body,/brand\.demo === false/);
 assert.match(body,/brand\.serviceAreas\.length > 0/);
 assert.match(body,/\/services\//);
 assert.match(body,/\/contact\/#request/);
 assert.doesNotMatch(body,/zip-code|area-check|topo-pin|01\s*\/|fake map|coverage calculator/i);
 assert.doesNotMatch(interactions,/zipForm|areaButton|area-result/);
 assert.doesNotMatch(body,/NeighborhoodStudy|areas-illustration/);
 assert.equal(brand.coverageApproved,false);
 assert.deepEqual(brand.serviceAreas,[]);
});

test('continuity: six distinct homepage stages and no redundant labels',async()=>{
  const index=await read('../src/pages/index.astro');
  const sequence=['<Hero />','<ComfortSelector />','<SeasonalGuide />','<ServiceOverview />','<VisitProcess />','<FinalCTA dark />'];
  let previous=-1;
  for(const tag of sequence){const pos=index.indexOf(tag);assert.ok(pos>previous,tag);previous=pos;}
  assert.doesNotMatch(index,/<ComfortStatement\s*\/>|<AreasTeaser\s*\/>/);
  const card=await read('../src/components/ui/ServiceCard.astro');
  const final=await read('../src/components/FinalCTA.astro');
  assert.doesNotMatch(card,/tile-arrow|arrowUp/);
  assert.doesNotMatch(final,/arrowUp|icon\('arrow'/);
  const css=await read('../src/styles/continuity.css');
  assert.match(css,/prefers-reduced-motion:reduce/);
  const layout=await read('../src/layouts/SiteLayout.astro');
  assert.match(layout,/continuity\.css/);
});

test('Atmos close-up comfort atlas is a single authored interaction',async()=>{
 const component=await read('../src/components/ComfortSelector.astro');
 const css=await read('../src/styles/comfort-atlas.css');
 const layout=await read('../src/layouts/SiteLayout.astro');
 assert.match(component,/id="comfort-selector"/);
 assert.match(component,/class="comfort-choices atlas-choices"/);
 assert.match(component,/selector-interface atlas-workbench/);
 assert.match(component,/data-comfort-state="warm"/);
 assert.match(component,/aria-pressed=/);
 assert.match(component,/outcome-link-label/);
 assert.match(component,/outcome-request/);
 assert.match(component,/\/hero\/atmos-house.webp/);
 assert.doesNotMatch(component,/comfort-choice-glyph|comfort-room-art|comfort-home-roof|<Fragment set:html/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/@media\(max-width:410px\)/);
 assert.match(layout,/comfort-atlas\.css/);
});
