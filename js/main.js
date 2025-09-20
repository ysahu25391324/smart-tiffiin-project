
// main.js - load components, render dummy data, simple interactivity
(function(){
  const script = document.currentScript || (function(){return document.scripts[document.scripts.length-1]})();
  const base = script && script.dataset && script.dataset.base ? script.dataset.base : '.';

  // Helper to fetch and insert component (with BASE token replacement)
  async function includeComponent(selector, url){
    try{
      const res = await fetch(url);
      let html = await res.text();
      html = html.replace(/{{BASE}}/g, base);
      document.querySelector(selector).innerHTML = html;
    }catch(err){
      console.error('Error loading', url, err);
    }
  }

  // Load header/footer
  document.addEventListener('DOMContentLoaded', ()=>{
    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');
    if(headerEl) includeComponent('#site-header', base + '/components/header.html');
    if(footerEl) includeComponent('#site-footer', base + '/components/footer.html');

    // render menu if element present
    const menuList = document.getElementById('menu-list');
    if(menuList){
      fetch(base + '/data/menu.json').then(r=>r.json()).then(data=>{
        renderWeeklyMenu(menuList, data);
      });
    }

    // Plans rendering
    const plansEl = document.getElementById('plans-list');
    if(plansEl){
      fetch(base + '/data/plans.json').then(r=>r.json()).then(data=>{
        renderPlans(plansEl, data);
      });
    }

    // Testimonials
    const testimonialsEl = document.getElementById('testimonials-list');
    if(testimonialsEl){
      fetch(base + '/data/testimonials.json').then(r=>r.json()).then(data=>{
        renderTestimonials(testimonialsEl, data);
      });
    }

    // contact form
    const contactForm = document.getElementById('contactForm');
    if(contactForm){
      contactForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const fd = new FormData(contactForm);
        // save to localStorage as dummy behavior
        const storage = JSON.parse(localStorage.getItem('st_contacts') || '[]');
        storage.push(Object.fromEntries(fd.entries()));
        localStorage.setItem('st_contacts', JSON.stringify(storage));
        alert('Thanks! We received your message (demo).');
        contactForm.reset();
      });
    }

    // subscription buttons
    document.body.addEventListener('click', (e)=>{
      if(e.target && e.target.matches('.subscribe-btn')){
        const plan = e.target.dataset.plan || 'plan';
        const subs = JSON.parse(localStorage.getItem('st_subs') || '[]');
        subs.push({plan, date:new Date().toISOString()});
        localStorage.setItem('st_subs', JSON.stringify(subs));
        alert('Subscribed to ' + plan + ' (demo).');
      }
    });

  });

  // Rendering helpers
  function renderWeeklyMenu(el, data){
    // data: { week: [ {day, items: []}, ... ] }
    el.innerHTML = '';
    data.week.forEach(day=>{
      const dayCard = document.createElement('div');
      dayCard.className = 'card';
      dayCard.innerHTML = `<h4>${day.day}</h4><ul>${day.items.map(i=>'<li>'+i+'</li>').join('')}</ul>`;
      el.appendChild(dayCard);
    });
  }

  function renderPlans(el, data){
    el.innerHTML = '';
    data.plans.forEach(p=>{
      const d = document.createElement('div');
      d.className = 'plan card';
      d.innerHTML = `<h4>${p.name}</h4><div class="price">Rs ${p.price}</div><p>${p.desc}</p><button class="cta subscribe-btn" data-plan="${p.name}">Subscribe Now</button>`;
      el.appendChild(d);
    });
  }

  function renderTestimonials(el, data){
    el.innerHTML = '';
    data.forEach(t=>{
      const d = document.createElement('div');
      d.className = 'testimonial card';
      d.innerHTML = `<strong>${t.name} ${t.emoji}</strong><br/><small>Rate: ${t.rate}</small><p>${t.text}</p>`;
      el.appendChild(d);
    });
  }

})();
