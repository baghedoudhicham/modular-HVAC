import { contactHref } from './content.js';
import { icon, eyebrow, cta, houseFigure, visitSteps } from './visuals.js';





function clearProcess(){return `<section class="process-section"><div class="container process-layout"><div class="process-left">${eyebrow('04','HOW A VISIT TAKES SHAPE')}<h2>No mystery in<br>the <em>middle.</em></h2><p>Knowing what happens after you reach out is part of feeling comfortable.</p><div class="process-illustration" aria-hidden="true"><div class="process-circle process-circle-a"></div><div class="process-circle process-circle-b"></div><div class="process-circle process-circle-c"></div><div class="process-core">${icon('home',45)}</div></div></div>${visitSteps()}</div></section>`;}



function subhero({index='01',kicker,title,description,skin='light',right=''}){return `<section class="subhero subhero-${skin}"><div class="container subhero-grid"><div>${eyebrow(index,kicker)}<h1>${title}</h1><p>${description}</p></div>${right?`<div class="subhero-visual">${right}</div>`:''}</div></section>`;}

function heatingCooling(){return `${subhero({index:'01',kicker:'HEATING & COOLING',title:'Heat or cold?<br><em>Start with the symptom.</em>',description:'Whether a system needs attention or you’re weighing a larger change, start with what you notice and learn what the visit could look like.',skin:'mint',right:'<div class="seasonal-wheel"><div class="wheel-ring"></div><div class="wheel-ring wheel-ring-two"></div><span class="wheel-mark wheel-warm">WARMTH</span><span class="wheel-mark wheel-cool">COOLING</span><div class="wheel-core">ALL<br>SEASONS</div></div>'})}<section class="routes-section"><div class="container">${eyebrow('02','CHOOSE A PATH')}<div class="routes-heading"><h2>What are you<br>looking to do?</h2><p>Different situations call for different conversations. These are starting points, not diagnoses.</p></div><div class="path-grid"><div class="path-card"><span class="mono">REPAIR / INVESTIGATE</span><div class="path-glyph glyph-one">01</div><h3>Something feels wrong.</h3><p>Explore cooling or heating concerns and what to note before contacting a technician.</p><div class="path-actions"><a href="/services/cooling/" class="underlink">Cooling ${icon('arrow')}</a><a href="/services/heating/" class="underlink">Heating ${icon('arrow')}</a></div></div><a class="path-card" href="/services/maintenance/"><span class="mono">MAINTAIN / CHECK</span><div class="path-glyph glyph-two">02</div><h3>Let's keep it working.</h3><p>Understand the purpose of routine maintenance and the questions worth asking.</p><span class="card-action">View maintenance ${icon('arrow')}</span></a><a class="path-card" href="/services/replacement/"><span class="mono">REPLACE / PLAN</span><div class="path-glyph glyph-three">03</div><h3>It may be time to change.</h3><p>Learn about equipment decisions, home assessments and professional load calculations.</p><span class="card-action">Plan replacement ${icon('arrow')}</span></a></div></div></section><section class="split-explainer" id="uneven-comfort"><div class="container split-explainer-grid"><div>${eyebrow('03','ROOM BY ROOM')}<h2>One house.<br><em>Different feelings.</em></h2><p>A warmer bedroom or cooler hallway is worth describing clearly. Several factors could be involved, and an in-person review is needed to determine why.</p><ul class="simple-list"><li>Which rooms feel different?</li><li>Does it happen at particular times?</li><li>Have filters, vents or settings changed?</li></ul><a class="button button-primary" href="${contactHref({service:'unsure',concern:'uneven',intent:'repair'})}">Ask about uneven comfort ${icon('arrowUp')}</a></div><div class="split-figure">${houseFigure({compact:true})}</div></div></section>${clearProcess()}${cta({dark:true})}`;}





export { clearProcess, heatingCooling };
