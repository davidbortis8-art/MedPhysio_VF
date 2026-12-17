// MedphysioPlus – gemeinsame Navigation, Fusszeile und Effekte für alle Seiten
(function(){
  const page = document.body.dataset.page || '';
  const links = [
    ['therapien','therapien.html','Therapien'],
    ['rolfing','rolfing.html','Rolfing®'],
    ['team','team.html','Team'],
    ['praxen','praxen.html','Praxen & Kontakt'],
    ['ernaehrung','ernaehrung.html','Ernährungsberatung'],
  ];
  const navLinks = links.map(([k,h,t])=>`<a href="${h}"${k===page?' class="active" aria-current="page"':''}>${t}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
  <nav class="nav" aria-label="Hauptnavigation">
    <div class="container">
      <a href="index.html" class="brand">medphysio<span>+</span></a>
      <div class="nav-links">${navLinks}</div>
      <div class="nav-right">
        <a href="tel:+41417609771" class="nav-cta">Termin</a>
        <button class="menu-btn" aria-label="Menü öffnen" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div>
  </nav>
  <div class="menu" id="menu"><a href="index.html">Startseite</a>${links.map(([k,h,t])=>`<a href="${h}">${t}</a>`).join('')}</div>`);

  document.body.insertAdjacentHTML('beforeend', `
  <footer>
    <div class="container">
      <p class="f-note">Die Physiotherapie ist eine Pflichtleistung der Grundversicherung. Für Behandlungen über die Krankenkasse benötigen Sie eine ärztliche Verordnung. Wir sind von KVG, UVG und IV anerkannt.</p>
      <div class="f-cols">
        <div><h5>Therapien</h5><ul>
          <li><a href="therapien.html#manuelle">Manuelle Therapie</a></li>
          <li><a href="therapien.html#mtt">Trainingstherapie</a></li>
          <li><a href="therapien.html#lymph">Lymphdrainage</a></li>
          <li><a href="therapien.html#stosswelle">Stosswellentherapie</a></li>
          <li><a href="therapien.html#laser">Lasertherapie</a></li>
          <li><a href="rolfing.html">Rolfing®</a></li></ul></div>
        <div><h5>MedphysioPlus</h5><ul>
          <li><a href="team.html">Team</a></li>
          <li><a href="praxen.html">Praxen & Kontakt</a></li>
          <li><a href="ernaehrung.html">Ernährungsberatung</a></li></ul></div>
        <div><h5>Praxis Marktgasse</h5><ul>
          <li>Marktgasse 7, 6340 Baar</li>
          <li><a href="tel:+41417609771">041 760 97 71</a></li>
          <li><a href="mailto:marktgasse@medphysioplus.ch">marktgasse@medphysioplus.ch</a></li></ul></div>
        <div><h5>Praxis Inwil</h5><ul>
          <li>Arbachstrasse 2c, 6340 Baar</li>
          <li><a href="tel:+41417609772">041 760 97 72</a></li>
          <li><a href="mailto:inwil@medphysioplus.ch">inwil@medphysioplus.ch</a></li></ul></div>
      </div>
      <div class="f-bottom"><span>Copyright © 2026 MedphysioPlus GmbH. Alle Rechte vorbehalten.</span><span>Impressum | Datenschutz</span></div>
    </div>
  </footer>
  <span class="draft-tag">Entwurf</span>`);

  // Mobile menu
  const btn = document.querySelector('.menu-btn');
  btn.addEventListener('click', ()=>{
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));

  // Reveal on scroll
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));

  // Hero image grows while scrolling
  const heroImg = document.querySelector('[data-grow]');
  if(heroImg && !reduce){
    const grow=()=>{const r=heroImg.getBoundingClientRect();const p=Math.min(1,Math.max(0,1-(r.top-60)/(innerHeight*.7)));heroImg.style.transform=`scale(${.86+p*.14})`;};
    addEventListener('scroll',grow,{passive:true}); grow();
  }

  // Carousel arrows
  document.querySelectorAll('.car-nav').forEach(nav=>{
    const car = document.getElementById(nav.dataset.for);
    nav.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>car.scrollBy({left:+b.dataset.dir*392,behavior:'smooth'})));
  });

  // Contact form: opens the mail program with the message filled in
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const f = new FormData(form);
      const to = f.get('praxis');
      const body = `Name: ${f.get('name')}\nTelefon: ${f.get('tel')}\nE-Mail: ${f.get('email')}\n\n${f.get('msg')}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent('Anfrage über die Webseite')}&body=${encodeURIComponent(body)}`;
    });
  }
})();
