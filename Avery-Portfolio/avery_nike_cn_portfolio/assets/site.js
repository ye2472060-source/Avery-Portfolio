const b=document.querySelector('.menu'),n=document.querySelector('.links');
if(b&&n)b.addEventListener('click',()=>{const v=n.classList.toggle('open');b.setAttribute('aria-expanded',String(v));});
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());