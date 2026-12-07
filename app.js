const products=[  {
  id:"iphone-15-pro",
  name:"iPhone 15 Pro",
  category:"Smartphones",
  price:99900,
  image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1000&q=85",
  description:"A capable everyday smartphone with a brilliant display, versatile camera system and dependable performance."
},
 {
  id:"work-laptop",
  name:"Everyday Work Laptop",
  category:"Laptops",
  price:84900,
  image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=85",
  description:"A practical laptop for work, study and daily tasks. Ask about available configurations."
},
 {
  id:"wireless-headphones",
  name:"Wireless Headphones",
  category:"Audio",
  price:8900,
  image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85",
  description:"Comfortable wireless audio for calls, commutes and downtime. Contact us to confirm the available model."
},
 {
  id:"smart-watch",
  name:"Smart Watch",
  category:"Wearables",
  price:null,
  image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
  description:"Keep everyday activity, notifications and time close at hand. Ask the team for current options."
},
 {
  id:"phone-essentials",
  name:"Smartphone Essentials",
  category:"Smartphones",
  price:null,
  image:"https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1000&q=85",
  description:"Explore phones and useful accessories selected for work, study and everyday life."
},
 {
  id:"bluetooth-speaker",
  name:"Bluetooth Speaker",
  category:"Audio",
  price:null,
  image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85",
  description:"Portable sound for home and on the move. Message us to check current availability."
}
];
const services=[  ["device-setup",
"⌘",
"Device setup & guidance",
"Get help choosing, setting up and getting more from phones, laptops and everyday devices."],
 ["network-installation",
"⌁",
"Network installation",
"Plan a reliable Wi-Fi or wired network for your home, shop or office."],
 ["tech-support",
"✳",
"Technology support",
"Talk through a technical issue and find a clear next step with our local team."],
 ["business-solutions",
"▦",
"Business technology",
"Get practical advice on devices, connectivity and technology setups for your business."],
 ["product-sourcing",
"◎",
"Product sourcing",
"Tell us what you need and we can help check suitable options and current availability."],
 ["after-sales",
"↗",
"After-sales assistance",
"Contact our team for product guidance and local assistance after your purchase."] ];
const projects=[  ["Small business Wi-Fi refresh",
"Connectivity",
"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85",
"Network planning for improved coverage across a local workspace."],
 ["Home office technology setup",
"Devices & setup",
"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
"A considered mix of computing and connectivity for work from home."],
 ["Retail connectivity support",
"Business solutions",
"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
"Technology guidance to help a retail team stay connected."],
 ["Everyday device consultation",
"Product guidance",
"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
"Helping customers compare devices against the way they plan to use them."] ];
const app=document.querySelector("#app"),
money=n=>n==null?"Ask for price":"KES "+n.toLocaleString("en-KE");
const productCard=p=>`<article class="product-card">
<a href="#product/${p.id}">
<img loading="lazy" src="${p.image}" alt="${p.name}">
</a>
<div class="card-body">
<span class="type">${p.category}</span>
<h3>
<a href="#product/${p.id}">${p.name}</a>
</h3>
<div class="card-row">
<span class="price">${money(p.price)}</span>
<button class="button button-small button-dark" data-add="${p.id}">Ask about it</button>
</div>
</div>
</article>`;
const serviceCard=s=>`<article class="service-card">
<span class="service-icon">${s[1]}</span>
<h3>
<a href="#service/${s[0]}">${s[2]}</a>
</h3>
<p>${s[3]}</p>
<a class="text-link" href="#service/${s[0]}">Explore service ↗</a>
</article>`;
const cta=(title="Looking for something specific?",
copy="Tell us what you need and our team will help you explore the right option.")=>`<div class="cta-band">
<div>
<h2>${title}</h2>
<p>${copy}</p>
</div>
<a class="button" href="#contact">Contact our team ↗</a>
</div>`;
const contactPanel=()=>`<div class="contact-panel">
<div>
<span class="eyebrow">We're easy to reach</span>
<h2>Let's find the right tech for you.</h2>
<p>Have a product, service or connectivity question? Talk to Gad Tech Solution in Nakuru.</p>
<a class="button button-cyan" href="#contact">Use the contact form ↗</a>
</div>
<div class="contact-details">
<a href="tel:+254751460579">
<small>Call us</small>
<strong>+254 751 460 579</strong>
</a>
<a href="#contact">
<small>Email</small>
<strong>Email setup pending</strong>
</a>
<div>
<small>Visit</small>
<strong>Nakuru, Kenya</strong>
</div>
</div>
</div>`;
const pageHero=(tag,
title,
copy)=>`<section class="page-hero">
<div class="wrap">
<div class="breadcrumbs">
<a href="#home">Home</a> / ${title.replace(/<[^>]*>/g,"")}</div>
<span class="eyebrow">${tag}</span>
<h1>${title}</h1>
<p>${copy}</p>
</div>
</section>`;
function home() {
  return `<section class="hero wrap">
  <div class="hero-panel">
  <div class="hero-copy">
  <span class="eyebrow">Technology, made more useful</span>
  <h1>Smart tech.<br>
  <em>Clear advice.</em>
  <br>Local support.</h1>
  <p>Discover devices, connectivity and technology support to help you work, learn and stay connected in Nakuru and beyond.</p>
  <div class="hero-buttons">
  <a class="button button-cyan" href="#shop">Explore the shop →</a>
  <a class="button button-line" style="color:white;border-color:#ffffff55" href="#services">See what we do</a>
  </div>
  <div class="hero-note">Here to help you choose with confidence · Nakuru, Kenya</div>
  </div>
  <div class="hero-art">
  <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85" alt="A team working together with technology">
  <div class="art-tag">Your local tech partner<small>Nakuru, Kenya</small>
  </div>
  </div>
  </div>
  <div class="trust-row">
  <div>
  <strong>Useful technology</strong>
  <small>Devices for everyday needs</small>
  </div>
  <div>
  <strong>Personal guidance</strong>
  <small>Advice from a local team</small>
  </div>
  <div>
  <strong>Local assistance</strong>
  <small>Support when you need it</small>
  </div>
  </div>
  </section>
  <section class="section wrap">
  <div class="section-head">
  <div>
  <span class="eyebrow">Explore the shop</span>
  <h2>Find your everyday essentials</h2>
  </div>
  <a class="text-link" href="#shop">Browse all products ↗</a>
  </div>
  <div class="category-grid">
  <a class="category-card" style="background-image:url('https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80')" href="#shop">
  <strong>Smartphones</strong>
  <span>Stay connected →</span>
  </a>
  <a class="category-card" style="background-image:url('https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80')" href="#shop">
  <strong>Laptops</strong>
  <span>Work and study →</span>
  </a>
  <a class="category-card" style="background-image:url('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80')" href="#shop">
  <strong>Audio</strong>
  <span>Listen your way →</span>
  </a>
  <a class="category-card" style="background-image:url('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80')" href="#shop">
  <strong>Wearables</strong>
  <span>Make each day easier →</span>
  </a>
  </div>
  </section>
  <section class="section section-soft">
  <div class="wrap">
  <div class="section-head">
  <div>
  <span class="eyebrow">Popular picks</span>
  <h2>Technology that fits your day</h2>
  <p>Contact us to confirm current models, prices and availability.</p>
  </div>
  <a class="text-link" href="#shop">Visit the shop ↗</a>
  </div>
  <div class="product-grid">${products.slice(0,3).map(productCard).join("")}</div>
  </div>
  </section>
  <section class="section wrap">
  <div class="split">
  <div>
  <span class="eyebrow">More than a shop</span>
  <h2>Practical help, from people who listen.</h2>
  <p>We help you compare useful options, plan connectivity and get support for everyday devices.</p>
  <ul class="check-list">
  <li>Personal product guidance</li>
  <li>Home and business network solutions</li>
  <li>Friendly local support in Nakuru</li>
  </ul>
  <a class="button button-dark" href="#about">Get to know us ↗</a>
  </div>
  <img class="split-image" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt="People sharing ideas around a table">
  </div>
  </section>
  <section class="section section-soft">
  <div class="wrap">
  <div class="section-head">
  <div>
  <span class="eyebrow">How we can help</span>
  <h2>Technology support for real life</h2>
  </div>
  <a class="text-link" href="#services">Explore all services ↗</a>
  </div>
  <div class="service-grid">${services.slice(0,3).map(serviceCard).join("")}</div>
  </div>
  </section>
  <section class="section wrap">${contactPanel()}</section>`
}
function shop() {
  return `${pageHero("The Gad Tech shop","Technology for work, study and everyday life.","Browse featured devices and accessories. Prices and availability are confirmed by our team, so get in touch before you decide.")}<section class="section wrap">
  <div class="search-row">
  <div class="search-box">
  <input id="product-search" type="search" placeholder="Search products" aria-label="Search products">
  </div>${["All","Smartphones","Laptops","Audio","Wearables"].map((x,i)=>`<button class="filter-button ${i===0?"active":""}" data-filter="${x}">${x}
  </button>`).join("")}</div>
  <div class="product-grid" id="products">${products.map(productCard).join("")}</div>
  <p class="notice" style="margin-top:20px">Prices shown are guide prices where provided. Confirm the latest price and stock with Gad Tech Solution before ordering.</p>
  </section>`
}
function servicesPage() {
  return `${pageHero("Our services","Helpful technology services for home and business.","From choosing the right device to planning a dependable network, our team can help you find a sensible next step.")}<section class="section wrap">
  <div class="service-grid">${services.map(serviceCard).join("")}</div>
  </section>
  <section class="section section-soft">
  <div class="wrap">${cta("Have a project in mind?","Share a little about your setup and we'll get back to you.")}</div>
  </section>`
}
function network() {
  return `${pageHero("Network solutions","A better connection starts with a thoughtful setup.","Plan home, office and small business connectivity with support from a local technology team.")}<section class="section wrap">
  <div class="split">
  <div>
  <span class="eyebrow">Connected with confidence</span>
  <h2>Good coverage. Fewer dead zones.</h2>
  <p>Whether refreshing Wi-Fi or setting up a workspace, we can help you think through equipment, coverage and layout.</p>
  <ul class="check-list">
  <li>Home and small office Wi-Fi planning</li>
  <li>Router and network device guidance</li>
  <li>Connectivity setup and troubleshooting</li>
  <li>Business network conversations</li>
  </ul>
  <a class="button" href="#contact">Discuss your network ↗</a>
  </div>
  <img class="split-image" src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=85" alt="Network servers and connectivity equipment">
  </div>
  <div class="feature-grid" style="margin-top:42px">
  <article class="info-card">
  <span class="icon-box">⌁</span>
  <h3>Home connectivity</h3>
  <p>Equipment and placement ideas for the way your household uses the internet.</p>
  </article>
  <article class="info-card">
  <span class="icon-box">▦</span>
  <h3>Small business networks</h3>
  <p>Talk through coverage and connected devices for your workspace.</p>
  </article>
  <article class="info-card">
  <span class="icon-box">✳</span>
  <h3>Setup support</h3>
  <p>Guidance with network devices and common setup questions.</p>
  </article>
  </div>
  </section>
  <section class="section section-soft">
  <div class="wrap">${cta("Let's talk about your connection.","Every space is different. Tell us what you need and we'll discuss options.")}</div>
  </section>`
}
function portfolio() {
  return `${pageHero("Our portfolio","Local technology work, shaped around people.","A look at the kinds of device, connectivity and product guidance conversations we support.")}<section class="section wrap">
  <div class="project-grid">${projects.map(p=>`<article class="project-card"><img loading="lazy" src="${p[2]}" alt="${p[0]}"><div class="card-body"><span class="pill">${p[1]}
  </span><h3>${p[0]}
  </h3><p>${p[3]}
  </p><a class="text-link" href="#contact">Discuss a similar project ↗</a></div></article>`).join("")}</div>
  <p class="notice" style="margin-top:20px">These examples illustrate the kinds of work we support. Ask the team about current projects and capabilities.</p>
  </section>`
}
function about() {
  return `${pageHero("About Gad Tech Solution","A local team with a practical approach to technology.","We help people and businesses explore technology that suits their needs, with clear guidance and local support in Nakuru.")}<section class="section wrap">
  <div class="split">
  <img class="split-image" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt="Colleagues working together">
  <div>
  <span class="eyebrow">Smart solutions. Smarter shopping.</span>
  <h2>Technology should make life a little easier.</h2>
  <p>Good advice starts with understanding what you need. Whether choosing a phone, setting up a workspace or improving connectivity, we're here to help you compare options.</p>
  <ul class="check-list">
  <li>Customer-first product guidance</li>
  <li>Practical solutions for everyday needs</li>
  <li>Friendly support from Nakuru, Kenya</li>
  </ul>
  </div>
  </div>
  <div class="stats-grid">
  <div class="stat">
  <strong>Local</strong>
  <span>Based in Nakuru, Kenya</span>
  </div>
  <div class="stat">
  <strong>Helpful</strong>
  <span>Advice shaped around your needs</span>
  </div>
  <div class="stat">
  <strong>Connected</strong>
  <span>Devices, services and support</span>
  </div>
  </div>
  </section>
  <section class="section section-soft">
  <div class="wrap">${cta("Need a hand choosing?","Our team is happy to talk through what works for you.")}</div>
  </section>`
}
function support() {
  return `${pageHero("Customer support","We're here to help you get the most from your tech.","Contact Gad Tech Solution for product questions, setup guidance and help with your technology needs.")}<section class="section wrap">
  <div class="support-grid">
  <article class="info-card">
  <span class="icon-box">☎</span>
  <h3>Talk to our team</h3>
  <p>For a product or service question, give us a call.</p>
  <a class="text-link" href="tel:+254751460579">+254 751 460 579 ↗</a>
  </article>
  <article class="info-card">
  <span class="icon-box">✉</span>
  <h3>Contact the team</h3>
  <p>Share a few details and we'll follow up.</p>
  <a class="text-link" href="#contact">Use contact form ↗</a>
  </article>
  <article class="info-card">
  <span class="icon-box">⌖</span>
  <h3>Local assistance</h3>
  <p>Gad Tech Solution serves customers in Nakuru, Kenya.</p>
  <a class="text-link" href="#contact">Contact details ↗</a>
  </article>
  </div>
  <div class="section-head" style="margin-top:55px">
  <div>
  <span class="eyebrow">Common questions</span>
  <h2>Good to know</h2>
  </div>
  </div>
  <div class="faq">
  <details>
  <summary>How do I confirm a product is available?</summary>
  <p>Availability can change. Contact our team with the product name and we will help confirm current stock.</p>
  </details>
  <details>
  <summary>Are the website prices final?</summary>
  <p>Prices shown are guides and should be confirmed before ordering.</p>
  </details>
  <details>
  <summary>Can you help with network setup?</summary>
  <p>Get in touch to discuss home and small business network guidance and setup options.</p>
  </details>
  <details>
  <summary>How can I reach the team?</summary>
  <p>Call +254 751 460 579 or email Email setup pending.</p>
  </details>
  </div>
  </section>`
}
function contact() {
  return `${pageHero("Contact us","Let's talk about what you need.","Questions about a device, network setup or service? Send the Gad Tech Solution team a message.")}<section class="section wrap">
  <div class="contact-panel">
  <div>
  <span class="eyebrow">Nakuru, Kenya</span>
  <h2>We're ready to help you find a clear next step.</h2>
  <p>Call or email us, or use the form to prepare a message for your email app.</p>
  <div class="contact-details">
  <a href="tel:+254751460579">
  <small>Call us</small>
  <strong>+254 751 460 579</strong>
  </a>
  <a href="#contact">
  <small>Email</small>
  <strong>Email setup pending</strong>
  </a>
  </div>
  </div>
  <form class="form-wrap" id="contact-form">
  <span class="eyebrow">Send an enquiry</span>
  <label for="contact-name">Your name</label>
  <input id="contact-name" required placeholder="Name">
  <label for="contact-email">Email address</label>
  <input id="contact-email" required type="email" placeholder="you@example.com">
  <label for="contact-topic">What can we help with?</label>
  <select id="contact-topic">
  <option>Product question</option>
  <option>Network solutions</option>
  <option>Technology service</option>
  <option>Customer support</option>
  <option>Other</option>
  </select>
  <label for="contact-message">Your message</label>
  <textarea id="contact-message" required rows="4" placeholder="Tell us a little about what you need"></textarea>
  <button class="button" type="submit">Prepare email ↗</button>
  <p class="form-note">Email delivery is not configured yet. Copy the prepared message and send it using a confirmed contact channel.</p>
  </form>
  </div>
  </section>`
}
function auth(register) {
  return `${pageHero(register?"Create an account":"Welcome back",register?"Create your Gad Tech account.":"Log in to your account.","Account access is a visual preview. Secure account services are not connected yet.")}<section class="section wrap">
  <form class="form-wrap" id="auth-form">
  <span class="eyebrow">${register?"Join Gad Tech":"Your account"}</span>
  <h2>${register?"Create account":"Log in"}</h2>${register?'<label for="auth-name">Your name</label>
  <input id="auth-name" required autocomplete="name" placeholder="Name">':''}<label for="auth-email">Email address</label>
  <input id="auth-email" required type="email" autocomplete="email" placeholder="you@example.com">
  <label for="auth-password">Password</label>
  <input id="auth-password" required type="password" autocomplete="${register?"new-password":"current-password"}" placeholder="${register?"Create a password":"Your password"}">${register?'<label for="auth-confirm">Confirm password</label>
  <input id="auth-confirm" required type="password" autocomplete="new-password" placeholder="Repeat your password">':''}<button class="button" type="submit">${register?"Create account":"Log in"} →</button>
  <p class="form-note">Prototype only. No credentials are collected or stored.</p>
  <p>${register?'Already have an account? <a class="text-link" href="#login">Log in</a>':'New to Gad Tech? <a class="text-link" href="#register">Create an account</a>'}</p>
  </form>
  </section>`
}
function productDetail(id) {
  const p=products.find(x=>x.id===id);
  return p?`${pageHero(p.category,p.name,p.description)}<section class="section wrap">
  <div class="detail-layout">
  <img src="${p.image}" alt="${p.name}">
  <div>
  <div class="breadcrumbs">
  <a href="#shop">Shop</a> / ${p.category}</div>
  <span class="eyebrow">${p.category}</span>
  <h2>${p.name}</h2>
  <p>${p.description}</p>
  <div class="detail-price">${money(p.price)}</div>
  <p class="notice">Please confirm current stock, specifications and pricing with Gad Tech Solution.</p>
  <div class="hero-buttons">
  <button class="button" data-add="${p.id}">Add to enquiry ↗</button>
  <a class="button button-line" href="#contact">Ask a question</a>
  </div>
  </div>
  </div>
  </section>`:notFound()
}
function serviceDetail(id) {
  const s=services.find(x=>x[0]===id);
  return s?`${pageHero("Gad Tech services",s[2],s[3])}<section class="section wrap">
  <div class="detail-layout">
  <div class="icon-box" style="width:68px;height:68px;font-size:1.8rem">${s[1]}</div>
  <div>
  <span class="eyebrow">Personal, practical support</span>
  <h2>${s[2]}</h2>
  <p>${s[3]} We start by understanding your goals and then discuss useful next steps with you.</p>
  <ul class="check-list">
  <li>Talk through what you need</li>
  <li>Explore suitable options and requirements</li>
  <li>Get clear information before you decide</li>
  </ul>
  <a class="button" href="#contact">Ask about this service ↗</a>
  </div>
  </div>
  </section>
  <section class="section section-soft">
  <div class="wrap">${cta("Tell us what you're working on.","Get in touch for service details and availability.")}</div>
  </section>`:notFound()
}
function notFound() {
  return `${pageHero("Page not found","We couldn't find that page.","Choose a section below to keep exploring Gad Tech Solution.")}<section class="section wrap">
  <a class="button" href="#home">Back to home</a>
  </section>`
}
function route() {
  return location.hash.replace(/^#\/?/,
  "")||"home"
}
function render() {
  const [page,
  id]=route().split("/"),
  views= {
    home,
    shop,
    services:servicesPage,
    network,
    portfolio,
    about,
    support,
    contact,
    login:()=>auth(false),
    register:()=>auth(true)
  };
  app.innerHTML=page==="product"?productDetail(id):page==="service"?serviceDetail(id):(views[page]||notFound)();
  renderEnquiryPanel();
  document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",
  a.dataset.nav===page));
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded",
  "false");
  document.title=`${({home:"Smart tech, made simple",shop:"Shop",services:"Services",network:"Network solutions",portfolio:"Portfolio",about:"About us",support:"Support",contact:"Contact",login:"Log in",register:"Create account",product:"Product details",service:"Service details"})[page]||"Gad Tech Solution"} | Gad Tech Solution`;
  document.querySelector("#year").textContent=new Date().getFullYear()
}
function toast(msg) {
  let el=document.querySelector(".toast");
  if(!el) {
    el=document.createElement("div");
    el.className="toast";
    el.setAttribute("role",
    "status");
    document.body.append(el)
  }
  el.textContent=msg;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer=setTimeout(()=>el.classList.remove("show"),
  2500)
}
document.addEventListener("click",
e=> {
  const add=e.target.closest("[data-add]");if(add) {
    const p=products.find(x=>x.id===add.dataset.add);if(p) {
      const cart=getEnquiry();
      if(!cart.some(item=>item.id===p.id)) cart.push(p);
      saveEnquiry(cart);
      renderEnquiryPanel();
      toast(`${p.name} added to your enquiry list`)
    }
  }
  const remove=e.target.closest("[data-remove-enquiry]");
  if(remove) {
    saveEnquiry(getEnquiry().filter(item=>item.id!==remove.dataset.removeEnquiry));
    renderEnquiryPanel();
  }
  if(e.target.closest("[data-clear-enquiry]")) {
    saveEnquiry([]);
    renderEnquiryPanel();
  }
  if(e.target.closest("[data-copy-enquiry]")) {
    const message=enquiryMessage();
    if(navigator.clipboard?.writeText) navigator.clipboard.writeText(message).then(()=>toast("Enquiry copied. Paste it into WhatsApp or email.")).catch(()=>toast("Copy failed. Try selecting the enquiry text."));
    else toast("Clipboard is unavailable in this browser.");
  }
  const filter=e.target.closest("[data-filter]");if(filter) {
    document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",
    b===filter));updateProducts(filter.dataset.filter,
    document.querySelector("#product-search")?.value||"")
  }
});
function getEnquiry() {
  try {
    const saved=JSON.parse(localStorage.getItem("gadtech-enquiry")||"[]");
    return Array.isArray(saved)?saved.filter(item=>item&&item.id):[];
  } catch { return []; }
}
function saveEnquiry(items) {
  try { localStorage.setItem("gadtech-enquiry",JSON.stringify(items)); }
  catch { toast("Could not save the enquiry list in this browser."); }
}
function enquiryMessage() {
  const items=getEnquiry();
  return "Hello GADTECH, I would like to enquire about:\\n"+items.map(item=>"- "+item.name+" ("+money(item.price)+")").join("\\n");
}
function renderEnquiryPanel() {
  document.querySelector("#enquiry-panel")?.remove();
  const items=getEnquiry(), panel=document.createElement("section");
  panel.id="enquiry-panel";
  panel.className="enquiry-panel wrap";
  panel.innerHTML=`<div class="enquiry-heading"><div><span class="eyebrow">Your saved items</span><h2>Enquiry list <span class="enquiry-count">(${items.length})</span></h2></div>${items.length?'<button class="button button-line button-small" type="button" data-clear-enquiry>Clear list</button>':""}</div>${items.length?`<ul class="enquiry-items">${items.map(item=>`<li><span><strong>${item.name}</strong><small>${money(item.price)}</small></span><button class="text-link" type="button" data-remove-enquiry="${item.id}" aria-label="Remove ${item.name}">Remove</button></li>`).join("")}</ul><div class="enquiry-actions"><button class="button button-dark" type="button" data-copy-enquiry>Copy enquiry details</button><p class="form-note">Copy the list, then paste it into your preferred messaging app. No order or payment is placed here.</p></div>`:'<p class="form-note">Items you add from the shop will appear here.</p>'}`;
  app.append(panel);
}
function updateProducts(category,
q) {
  const box=document.querySelector("#products");
  if(!box)return;
  const found=products.filter(p=>(category==="All"||p.category===category)&&(p.name+" "+p.category).toLowerCase().includes(q.toLowerCase()));
  box.innerHTML=found.length?found.map(productCard).join(""):'<div class="empty-state">No products match that search. Try a different name or category.</div>'
}
document.addEventListener("input",
e=> {
  if(e.target.id==="product-search")updateProducts(document.querySelector("[data-filter].active")?.dataset.filter||"All",
  e.target.value)
});
document.querySelector(".menu-toggle").addEventListener("click",
e=> {
  const nav=document.querySelector(".main-nav"),
  open=nav.classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",
  String(open))
});
document.addEventListener("submit",
e=> {
  if(e.target.id==="contact-form") {
    e.preventDefault();
    const message=document.querySelector("#contact-message");
    if(!message.value.trim()) {
      message.setCustomValidity("Please enter a message before continuing.");
      message.reportValidity();
      message.focus();
      return;
    }
    message.setCustomValidity("");
    const v=id=>document.querySelector(id).value.trim();
    const prepared=`Hello GADTECH,\n\n${v("#contact-message")}\n\nName: ${v("#contact-name")}\nEmail: ${v("#contact-email")}\nTopic: ${v("#contact-topic")}`;
    if(navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(prepared).then(()=>toast("Message copied. Send it using a confirmed GADTECH contact channel.")).catch(()=>toast("Copy failed. Please select and copy your message."));
    } else {
      toast("Clipboard unavailable. Please select and copy your message.");
    }
  }
  if(e.target.id==="auth-form") {
    e.preventDefault();toast("Account services are not connected in this preview")
  }
});
document.addEventListener("input",e=>{ if(e.target.id==="contact-message") e.target.setCustomValidity(""); });
window.addEventListener("hashchange",
render);
render();

