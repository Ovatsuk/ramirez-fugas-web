// El número real se carga desde content/site.json al conectar el CMS.
let whatsappNumber = '529841661017';
const whatsappMessage = 'Hola, quiero solicitar información sobre una inspección para detectar una posible fuga de agua.';
function updateWhatsAppLinks() {
  document.querySelectorAll('.whatsapp-link').forEach(link => {
    if (/^\d{10,15}$/.test(whatsappNumber)) {
      link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      link.target = '_blank'; link.rel = 'noopener noreferrer';
    } else {
      link.href = '#contacto';
      link.addEventListener('click', e => { e.preventDefault(); alert('El botón de WhatsApp quedará activo cuando configuremos el número comercial.'); }, { once: true });
    }
  });
}
function setText(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === 'string' && value.trim()) el.textContent = value;
}
async function loadEditableContent() {
  try {
    const response = await fetch('/content/site.json', { cache: 'no-store' });
    if (response.ok) {
      const site = await response.json();
      setText('heroHeadline', site.headline);
      setText('heroIntro', site.intro);
      setText('aboutCopy', site.about);
      setText('contactCopy', site.contact);
      if (site.whatsapp) whatsappNumber = site.whatsapp.replace(/\D/g, '');
    }
  } catch (error) { /* El contenido de respaldo en HTML permanece visible. */ }
  try {
    const response = await fetch('/content/services.json', { cache: 'no-store' });
    if (response.ok) {
      const data = await response.json();
      const cards = [...document.querySelectorAll('.service-card')];
      (data.items || []).filter(item => item.visible !== false).slice(0, 4).forEach((item, index) => {
        if (!cards[index]) return;
        const title = cards[index].querySelector('h3');
        const description = cards[index].querySelector('p');
        const category = cards[index].querySelector('.service-number');
        if (title) title.textContent = item.title;
        if (description) description.textContent = item.description;
        if (category) category.textContent = `${String(index + 1).padStart(2, '0')} / ${(item.category || 'SERVICIO').toUpperCase()}`;
      });
    }
  } catch (error) { /* Se mantienen las tarjetas de respaldo. */ }
  updateWhatsAppLinks();
}
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
loadEditableContent();
