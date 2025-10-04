// marca o item ativo da sidebar
(function(){
  const file = (location.pathname.split('/').pop() || 'home.html').toLowerCase();
  document.querySelectorAll('.nav a').forEach(a=>{
    const href = (a.getAttribute('href')||'').toLowerCase();
    if (href === file) a.classList.add('active');
  });
})();

// navegação helper
function go(url){ location.href = url; }

// se vier com hash #add, faz scroll no estoque
document.addEventListener('DOMContentLoaded', ()=>{
  const targetId = location.hash.replace('#','');
  if (targetId) {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }
});

// mocks simples
function toast(msg){ alert('[Protótipo] ' + msg); }
