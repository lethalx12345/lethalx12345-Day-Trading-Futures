function show(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  event.currentTarget.classList.add('active');
}

// Animate reliability bars on section show
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.getAttribute('data-width');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.rel-fill').forEach(bar => {
  const currentWidth = bar.style.width;
  bar.setAttribute('data-width', currentWidth);
  bar.style.width = '0%';
  observer.observe(bar);
});

// Trigger initial bars
setTimeout(() => {
  document.querySelectorAll('.section.active .rel-fill').forEach(bar => {
    bar.style.width = bar.getAttribute('data-width');
  });
}, 200);
