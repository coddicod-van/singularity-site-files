/* ---------------- DATA ---------------- */
const services = [
  {icon:"✎", title:"Content Creation", short:"Creative content strategies, social content, blogs, captions, and branded storytelling.", img:"content-creation", benefits:["Consistent brand voice across every channel","Content calendars planned around your funnel","Higher engagement through native-feeling formats"], process:["Audit existing content & voice","Build content pillars & calendar","Produce, publish, and iterate weekly"]},
  {icon:"⚡", title:"Digital Marketing", short:"Complete digital marketing strategies to increase brand awareness, traffic, and growth.", img:"digital-marketing", benefits:["One strategy across every digital channel","Budget allocated to what's proven to convert","Monthly reporting tied to business goals"], process:["Discovery & competitive analysis","Channel strategy & budget plan","Launch, measure, optimize"]},
  {icon:"◎", title:"Social Media Marketing", short:"Social management, campaigns, content planning, and audience engagement.", img:"social-media", benefits:["Grown, engaged communities on the right platforms","Faster response times and community management","Campaigns tied to real business outcomes"], process:["Platform & audience audit","Content & campaign calendar","Community management & reporting"]},
  {icon:"▲", title:"SEO Services", short:"Improve search engine ranking, organic traffic, and long-term visibility.", img:"seo-services", benefits:["Higher organic rankings for buyer-intent terms","Technical SEO issues found and fixed","Sustainable, compounding organic traffic"], process:["Technical & content audit","Keyword & competitor mapping","On-page, technical & link building execution"]},
  {icon:"$", title:"Google Ads / PPC", short:"Performance-driven paid advertising campaigns focused on leads and conversions.", img:"google-ads", benefits:["Lower cost-per-lead through tighter targeting","Continuous A/B testing on ad creative","Transparent spend and conversion reporting"], process:["Account audit & keyword research","Campaign build & landing page alignment","Daily bid & budget optimization"]},
  {icon:"⌘", title:"Website Development", short:"Professional, responsive, high-performance websites built to convert.", img:"web-development", benefits:["Fast-loading, mobile-first builds","Clean codebase built for easy scaling","Conversion-focused page structure"], process:["Sitemap & wireframes","Design-to-code build","QA, testing, and launch"]},
  {icon:"↑", title:"Website Deployment", short:"Complete hosting, domain, deployment, and live website setup services.", img:"website-deployment", benefits:["Secure, reliable hosting configuration","Zero-downtime deployment process","Ongoing monitoring and support"], process:["Environment & domain setup","Deployment pipeline configuration","Go-live & post-launch monitoring"]},
  {icon:"◐", title:"Web Design and Development", short:"Creative UI/UX design paired with modern, functional website development.", img:"web-design", benefits:["Distinct visual identity, not a template","Design and dev handled by one team","Faster turnaround from concept to live site"], process:["UX research & wireframes","Visual design system","Build, test, launch"]},
  {icon:"◈", title:"PR Services", short:"Public relations, media communication, brand reputation, and press campaigns.", img:"pr-services", benefits:["Stronger media relationships and coverage","Consistent brand narrative across press","Proactive reputation management"], process:["Narrative & messaging development","Media list building & outreach","Coverage tracking & reputation monitoring"]},
  {icon:"◇", title:"Graphic Design", short:"Logos, social designs, banners, brochures, and marketing creatives.", img:"graphic-design", benefits:["Cohesive visual assets across every channel","Faster creative turnaround for campaigns","Design that matches your brand system"], process:["Creative brief & moodboard","Design production","Revisions & final asset delivery"]},
  {icon:"◆", title:"Branding", short:"Complete brand identity, strategy, visual identity, and brand guidelines.", img:"branding", benefits:["A brand identity that's instantly recognizable","Guidelines your whole team can use consistently","Positioning that's clearly differentiated"], process:["Brand strategy & positioning","Visual identity design","Brand guidelines documentation"]},
  {icon:"▶", title:"Video Production", short:"Promotional videos, reels, advertisements, and brand films.", img:"video-production", benefits:["Scroll-stopping video built for each platform","Scripts tied to a clear marketing goal","Full production from concept to final cut"], process:["Concept & scriptwriting","Filming & production","Editing & platform-specific cuts"]},
  {icon:"◉", title:"Photography", short:"Professional product, brand, corporate, and advertising photography.", img:"photography", benefits:["Consistent, high-quality visual assets","Photography styled to match your brand","Assets usable across web, social, and print"], process:["Shot list & styling plan","On-location or studio shoot","Editing & asset delivery"]},
  {icon:"✦", title:"Influencer Marketing", short:"Influencer campaigns and creator partnerships for brand promotion.", img:"influencer-marketing", benefits:["Access to audiences that trust their creators","Campaigns matched to the right creator niche","Performance tracked against real KPIs"], process:["Creator research & vetting","Campaign briefing & content approval","Performance tracking & reporting"]},
  {icon:"✉", title:"Email Marketing", short:"Professional email campaigns, automation, and customer engagement.", img:"email-marketing", benefits:["Higher open and click-through rates","Automated flows that nurture leads on autopilot","Clean list segmentation and personalization"], process:["List audit & segmentation","Flow & campaign design","Send, test, and optimize"]},
  {icon:"➤", title:"Lead Generation", short:"Generate high-quality leads using digital marketing and advertising strategies.", img:"lead-generation", benefits:["A steady, predictable pipeline of leads","Lower cost-per-lead over time","Leads qualified before they reach sales"], process:["Funnel & offer strategy","Channel setup & launch","Lead scoring & handoff"]},
  {icon:"◫", title:"Marketing Strategy", short:"Data-driven marketing plans designed around your business goals.", img:"marketing-strategy", benefits:["A clear roadmap tied to business objectives","Budget prioritized toward the highest ROI channels","Quarterly strategy reviews and adjustments"], process:["Business goal & data audit","Strategy & roadmap development","Quarterly review & refinement"]},
  {icon:"⛁", title:"E-commerce Marketing", short:"Marketing strategies built specifically for online stores and e-commerce brands.", img:"ecommerce-marketing", benefits:["Higher conversion rate across your store","Better repeat-purchase and retention rates","Ad spend optimized around actual margin"], process:["Store & funnel audit","Channel & retention strategy","Launch, scale, and optimize"]}
];

const processSteps = [
  {n:"01", t:"Discover", d:"We learn your business, audience, and competitive landscape."},
  {n:"02", t:"Research", d:"Data, keywords, and market gaps are mapped before anything is built."},
  {n:"03", t:"Plan", d:"A strategy and roadmap tied directly to your growth goals."},
  {n:"04", t:"Create", d:"Design, content, and campaigns are produced with intent."},
  {n:"05", t:"Launch", d:"Coordinated go-live across every channel involved."},
  {n:"06", t:"Optimize", d:"Continuous testing on creative, targeting, and spend."},
  {n:"07", t:"Grow", d:"Scale what's working, reallocate what isn't."}
];

const portfolioItems = [
  {cat:"Branding", title:"Solace Skincare Rebrand", client:"Beauty & Wellness", img:"portfolio-branding-1"},
  {cat:"Website", title:"Fintra Banking Platform", client:"Fintech", img:"portfolio-website-1"},
  {cat:"Social Media", title:"Roam Travel Campaign", client:"Travel & Hospitality", img:"portfolio-social-1"},
  {cat:"Graphic Design", title:"Brewhouse Packaging System", client:"Food & Beverage", img:"portfolio-graphic-1"},
  {cat:"Advertising", title:"Pulse Fitness Launch Ads", client:"Health & Fitness", img:"portfolio-ads-1"},
  {cat:"Video", title:"Atlas Logistics Brand Film", client:"Logistics", img:"portfolio-video-1"},
  {cat:"Website", title:"Verve Real Estate Portal", client:"Real Estate", img:"portfolio-website-2"},
  {cat:"Branding", title:"Nomad Coffee Co. Identity", client:"Food & Beverage", img:"portfolio-branding-2"},
  {cat:"Social Media", title:"Lumen Tech Product Drop", client:"Technology", img:"portfolio-social-2"}
];

const caseStudies = [
  {badge:"E-commerce", title:"Scaling an online apparel brand", problem:"Stagnant traffic and a high cart-abandonment rate.", strategy:"Rebuilt funnel, SEO overhaul, and retargeting ad system.", solution:"Streamlined checkout plus a full content and paid media relaunch.", stats:[["+150%","Website Traffic"],["+120%","Conversion Growth"]]},
  {badge:"Healthcare", title:"Building a patient acquisition engine", problem:"Low-quality leads with a costly sales cycle.", strategy:"Targeted local SEO and a qualified-lead ad funnel.", solution:"New landing pages, lead scoring, and automated nurture emails.", stats:[["+80%","Lead Generation"],["+45%","Consultation Bookings"]]},
  {badge:"Technology", title:"Growing reach for a SaaS launch", problem:"A new product with zero brand awareness.", strategy:"Influencer partnerships paired with organic social content.", solution:"A coordinated 90-day social and PR launch calendar.", stats:[["+200%","Social Media Reach"],["+65%","Trial Sign-Ups"]]},
  {badge:"Real Estate", title:"Modernizing a regional brokerage", problem:"An outdated site losing leads to competitors.", strategy:"Full website rebuild with local SEO and PPC support.", solution:"A fast, mobile-first site with an integrated listings CRM.", stats:[["+120%","Conversion Growth"],["+90%","Organic Leads"]]}
];

const industries = ["Startups","E-commerce","Education","Real Estate","Healthcare","Technology","Finance","Restaurants","Fashion","Corporate"];

const team = [
  {name:"Maya Chen", role:"Founder & CEO", img:"team-portrait-1"},
  {name:"Diego Alvarez", role:"Creative Director", img:"team-portrait-2"},
  {name:"Priya Nair", role:"Head of SEO", img:"team-portrait-3"},
  {name:"Owen Bright", role:"Paid Media Lead", img:"team-portrait-4"},
  {name:"Lena Kowalski", role:"Brand Strategist", img:"team-portrait-5"},
  {name:"Marcus Webb", role:"Lead Developer", img:"team-portrait-6"},
  {name:"Aisha Karim", role:"Content Director", img:"team-portrait-7"},
  {name:"Tom Kessler", role:"Video Producer", img:"team-portrait-8"}
];

const testimonials = [
  {quote:"Singularity Advertising rebuilt our entire funnel and our conversion rate nearly doubled within a quarter.", name:"Sarah Whitfield", company:"CMO, Solace Skincare", img:"client-1"},
  {quote:"The most strategic agency we've worked with — every recommendation was tied to a number.", name:"James Okafor", company:"Founder, Fintra", img:"client-2"},
  {quote:"Our organic traffic tripled and it's still compounding a year later.", name:"Elena Vasquez", company:"Head of Growth, Roam Travel", img:"client-3"}
];

const blogCategories = ["All","Digital Marketing","SEO","Branding","Advertising","Web Development","Social Media"];
const blogPosts = [
  {cat:"SEO", title:"7 SEO shifts that matter more than backlinks in 2026", desc:"Why technical health and search intent are outweighing link volume.", date:"Jun 12, 2026", img:"blog-seo"},
  {cat:"Branding", title:"How to build a brand system that scales past launch", desc:"The difference between a logo and a real identity system.", date:"Jun 3, 2026", img:"blog-branding"},
  {cat:"Digital Marketing", title:"Building a full-funnel strategy from scratch", desc:"A practical framework for aligning every channel to one goal.", date:"May 22, 2026", img:"blog-digital"},
  {cat:"Advertising", title:"Why your PPC budget isn't the problem", desc:"Common structural issues that quietly waste ad spend.", date:"May 14, 2026", img:"blog-ads"},
  {cat:"Web Development", title:"Speed as a conversion lever, not a vanity metric", desc:"How load time impacts every stage of your funnel.", date:"May 2, 2026", img:"blog-web"},
  {cat:"Social Media", title:"Designing content calendars that survive real life", desc:"A planning system built for teams, not just individuals.", date:"Apr 24, 2026", img:"blog-social"}
];

/* ---------------- RENDER ---------------- */
const img = (seed,w=600,h=400) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

// nav dropdown
document.getElementById('servicesMenu').innerHTML = services.map((s,i)=>`<a href="#services" data-svc="${i}"><span class="num">${String(i+1).padStart(2,'0')}</span>${s.title}</a>`).join('');

// services grid
document.getElementById('servicesGrid').innerHTML = services.map((s,i)=>`
  <button class="svc-card reveal" data-svc="${i}">
    <div class="svc-icon">${s.icon}</div>
    <h4>${s.title}</h4>
    <p>${s.short}</p>
    <span class="svc-link">Learn More →</span>
  </button>`).join('');

// process
document.getElementById('processTrack').innerHTML = processSteps.map(p=>`
  <div class="p-step">
    <div class="p-num">${p.n}</div>
    <div class="p-line"></div>
    <h4>${p.t}</h4>
    <p>${p.d}</p>
  </div>`).join('');

// portfolio filters + grid
const pfCats = ["All","Branding","Social Media","Website","Graphic Design","Advertising","Video"];
document.getElementById('filters').innerHTML = pfCats.map((c,i)=>`<button class="filter-btn ${i===0?'active':''}" data-cat="${c}">${c}</button>`).join('');
function renderPortfolio(cat){
  document.getElementById('portfolioGrid').innerHTML = portfolioItems.map(p=>`
    <div class="p-card reveal in ${cat!=='All' && p.cat!==cat ? 'hidden':''}" data-cat="${p.cat}">
      <img src="${img(p.img,700,600)}" alt="${p.title}">
      <div class="p-overlay">
        <div class="p-tag">${p.cat}</div>
        <h4>${p.title}</h4>
        <p>${p.client}</p>
      </div>
    </div>`).join('');
}
renderPortfolio("All");
document.getElementById('filters').addEventListener('click', e=>{
  const btn = e.target.closest('.filter-btn');
  if(!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderPortfolio(btn.dataset.cat);
});

// case studies
document.getElementById('csGrid').innerHTML = caseStudies.map(c=>`
  <div class="cs-card reveal">
    <div class="cs-top"><h4 style="max-width:70%;">${c.title}</h4><span class="cs-badge">${c.badge}</span></div>
    <div class="cs-row"><b>Problem</b><span>${c.problem}</span></div>
    <div class="cs-row"><b>Strategy</b><span>${c.strategy}</span></div>
    <div class="cs-row"><b>Solution</b><span>${c.solution}</span></div>
    <div class="cs-stats">
      ${c.stats.map(s=>`<div><div class="num grad-text">${s[0]}</div><div class="lbl">${s[1]}</div></div>`).join('')}
    </div>
  </div>`).join('');

// industries
document.getElementById('indGrid').innerHTML = industries.map(i=>`
  <div class="ind-card reveal">
    <img src="${img('industry-'+i.toLowerCase(),500,400)}" alt="${i} industry">
    <div class="ind-label">${i}</div>
  </div>`).join('');

// team
document.getElementById('teamGrid').innerHTML = team.map(t=>`
  <div class="t-card reveal">
    <img src="${img(t.img,400,500)}" alt="${t.name}, ${t.role}">
    <div class="t-info">
      <h4>${t.name}</h4>
      <span>${t.role}</span>
      <div class="t-socials">
        <a href="#" aria-label="LinkedIn">in</a>
        <a href="#" aria-label="X / Twitter">X</a>
      </div>
    </div>
  </div>`).join('');

// testimonials
document.getElementById('testiWrap').innerHTML = `
  <div id="testiSlides">
  ${testimonials.map((t,i)=>`
    <div class="testi-slide ${i===0?'active':''}" data-i="${i}">
      <div class="stars">★★★★★</div>
      <p class="quote">"${t.quote}"</p>
      <div class="testi-person">
        <img src="${img(t.img,120,120)}" alt="${t.name}">
        <div><b>${t.name}</b><span>${t.company}</span></div>
      </div>
    </div>`).join('')}
  </div>
  <div class="testi-dots">${testimonials.map((_,i)=>`<button class="t-dot ${i===0?'active':''}" data-i="${i}"></button>`).join('')}</div>
`;
let testiIndex = 0;
function showTesti(i){
  document.querySelectorAll('.testi-slide').forEach(s=>s.classList.toggle('active', +s.dataset.i===i));
  document.querySelectorAll('.t-dot').forEach(d=>d.classList.toggle('active', +d.dataset.i===i));
  testiIndex = i;
}
document.getElementById('testiWrap').addEventListener('click', e=>{
  const dot = e.target.closest('.t-dot');
  if(dot) showTesti(+dot.dataset.i);
});
setInterval(()=>showTesti((testiIndex+1)%testimonials.length), 5500);

// blog
document.getElementById('blogCats').innerHTML = blogCategories.map((c,i)=>`<button class="filter-btn ${i===0?'active':''}" data-bcat="${c}">${c}</button>`).join('');
function renderBlog(cat){
  const items = cat==='All' ? blogPosts : blogPosts.filter(b=>b.cat===cat);
  document.getElementById('blogGrid').innerHTML = items.map(b=>`
    <div class="b-card reveal in">
      <img src="${img(b.img,600,380)}" alt="${b.title}">
      <div class="b-body">
        <div class="b-cat">${b.cat}</div>
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
        <div class="b-meta"><span>${b.date}</span><a href="#" style="color:var(--blue); font-weight:600;">Read More →</a></div>
      </div>
    </div>`).join('');
}
renderBlog('All');
document.getElementById('blogCats').addEventListener('click', e=>{
  const btn = e.target.closest('.filter-btn');
  if(!btn) return;
  document.querySelectorAll('#blogCats .filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderBlog(btn.dataset.bcat);
});

/* ---------------- MODAL ---------------- */
const overlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
function openServiceModal(i){
  const s = services[i];
  modalContent.innerHTML = `
    <button class="modal-close" id="modalClose">&times;</button>
    <img src="${img(s.img,700,400)}" alt="${s.title}">
    <div class="eyebrow">Service</div>
    <h3>${s.title}</h3>
    <p>${s.short}</p>
    <h5>Benefits</h5>
    <ul>${s.benefits.map(b=>`<li>${b}</li>`).join('')}</ul>
    <h5>Our Process</h5>
    <ul>${s.process.map(p=>`<li>${p}</li>`).join('')}</ul>
    <div class="modal-ctas">
      <a href="#contact" class="btn btn-primary btn-sm" id="modalQuote">Request a Quote</a>
      <a href="#contact" class="btn btn-ghost btn-sm" id="modalTalk">Talk to Our Expert</a>
    </div>`;
  overlay.classList.add('show');
  document.getElementById('modalClose').onclick = closeModal;
  modalContent.querySelectorAll('.modal-ctas a').forEach(a=>a.addEventListener('click', closeModal));
}
function closeModal(){ overlay.classList.remove('show'); }
overlay.addEventListener('click', e=>{ if(e.target===overlay) closeModal(); });
document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });

document.body.addEventListener('click', e=>{
  const svcEl = e.target.closest('[data-svc]');
  if(svcEl){ e.preventDefault(); openServiceModal(+svcEl.dataset.svc); }
});

/* ---------------- NAV ---------------- */
const servicesDrop = document.getElementById('servicesDrop');
servicesDrop.addEventListener('mouseenter', ()=>servicesDrop.classList.add('open'));
servicesDrop.addEventListener('mouseleave', ()=>servicesDrop.classList.remove('open'));
servicesDrop.querySelector('a').addEventListener('click', e=>{
  if(window.innerWidth <= 1000){ e.preventDefault(); servicesDrop.classList.toggle('open'); }
});

const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle.addEventListener('click', ()=>{
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.cssText += 'position:fixed; top:78px; left:0; right:0; background:var(--navy); flex-direction:column; padding:20px 32px; border-bottom:1px solid var(--line); align-items:flex-start;';
});

/* ---------------- SCROLL REVEAL ---------------- */
const io = new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} });
},{threshold:0.15});
function observeReveals(){ document.querySelectorAll('.reveal:not(.in)').forEach(el=>io.observe(el)); }
observeReveals();
new MutationObserver(observeReveals).observe(document.body,{childList:true, subtree:true});

/* trajectory line draw */
const traj = document.getElementById('trajectory');
new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting){ traj.classList.add('in'); } });
},{threshold:0.4}).observe(traj);

/* ---------------- COUNTERS ---------------- */
const counters = document.querySelectorAll('.stat .num');
let countersStarted = false;
function startCounters(){
  if(countersStarted) return; countersStarted = true;
  counters.forEach(el=>{
    const target = +el.dataset.count;
    let cur = 0;
    const step = Math.max(1, Math.round(target/40));
    const t = setInterval(()=>{
      cur += step;
      if(cur >= target){ cur = target; clearInterval(t); }
      el.textContent = cur + '+';
    }, 30);
  });
}
new IntersectionObserver(entries=>{
  entries.forEach(en=>{ if(en.isIntersecting) startCounters(); });
},{threshold:0.3}).observe(document.querySelector('.hero-stats'));

/* ---------------- FORM VALIDATION ---------------- */
const form = document.getElementById('contactForm');
form.addEventListener('submit', e=>{
  e.preventDefault();
  let valid = true;
  const checks = [
    ['name', v=>v.trim().length>1],
    ['email', v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
    ['phone', v=>v.trim().length>6],
    ['company', v=>v.trim().length>1],
    ['service', v=>v.trim().length>0],
    ['message', v=>v.trim().length>9]
  ];
  checks.forEach(([name, fn])=>{
    const fieldEl = form.querySelector(`[data-field="${name}"]`);
    const input = fieldEl.querySelector('input, select, textarea');
    const ok = fn(input.value);
    fieldEl.classList.toggle('err', !ok);
    if(!ok) valid = false;
  });
  if(!valid) return;
  form.style.display = 'none';
  document.getElementById('formSuccess').classList.add('show');
});
form.querySelectorAll('input, select, textarea').forEach(el=>{
  el.addEventListener('input', ()=> el.closest('.field').classList.remove('err'));
});

/* newsletter */
document.getElementById('newsletterBtn').addEventListener('click', ()=>{
  const val = document.getElementById('newsletterEmail').value;
  const msg = document.getElementById('newsletterMsg');
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){
    msg.textContent = "You're subscribed — welcome aboard.";
    document.getElementById('newsletterEmail').value = '';
  } else {
    msg.textContent = "Please enter a valid email address.";
  }
});