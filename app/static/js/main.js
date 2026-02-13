// Global UI interactions
(function(){
  document.addEventListener('DOMContentLoaded', function () {
    // Navbar toggler open/close animation using Bootstrap collapse events
    try {
      const collapseEl = document.getElementById('navbarNavDropdown');
      const toggler = document.querySelector('.navbar-toggler');
  
      if (collapseEl && toggler && typeof bootstrap !== 'undefined') {
        collapseEl.addEventListener('show.bs.collapse', function () {
          toggler.classList.add('open');
        });
        collapseEl.addEventListener('shown.bs.collapse', function () {
          toggler.setAttribute('aria-expanded', 'true');
        });
        collapseEl.addEventListener('hide.bs.collapse', function () {
          toggler.classList.remove('open');
        });
        collapseEl.addEventListener('hidden.bs.collapse', function () {
          toggler.setAttribute('aria-expanded', 'false');
        });
  
        // Close menu when a nav-link is clicked (mobile)
        collapseEl.addEventListener('click', function (e) {
          const link = e.target.closest('.nav-link');
          if (link && window.getComputedStyle(toggler).display !== 'none') {
            const bsCollapse = bootstrap.Collapse.getInstance(collapseEl) || new bootstrap.Collapse(collapseEl);
            bsCollapse.hide();
          }
        });
      }
    } catch (err) {
      // fail silently
      console.warn('Navbar JS init failed:', err);
    }

    // --- Search & dynamic counts ---
    const searchInput = document.getElementById('searchInput');
    const visibleCountEl = document.getElementById('visibleCount');
    const totalCountEl = document.getElementById('totalCount');
    const noResults = document.getElementById('noResults');

    function getTableRows() {
      return Array.from(document.querySelectorAll('table tbody tr')).filter(r => r.id !== 'noResults');
    }

    function updateCounts() {
      const rows = getTableRows();
      const visible = rows.filter(r => r.style.display !== 'none');
      const count = visible.length;
      if (visibleCountEl) {
        visibleCountEl.textContent = count;
        visibleCountEl.classList.add('count-bounce');
        setTimeout(()=> visibleCountEl.classList.remove('count-bounce'), 480);
      }
      if (totalCountEl) totalCountEl.textContent = rows.length;
      if (noResults) noResults.classList.toggle('d-none', count !== 0);
    }

    window.updateCountsAfterChange = function(){ updateCounts(); };

    if (searchInput) {
      searchInput.addEventListener('input', function(e){
        const q = (e.target.value || '').trim().toLowerCase();
        const rows = getTableRows();
        rows.forEach(r => {
          const text = (r.textContent || '').toLowerCase();
          if (q === '' || text.indexOf(q) !== -1) {
            r.style.display = '';
          } else {
            r.style.display = 'none';
          }
        });
        updateCounts();
      });
    }

    // initial count
    updateCounts();

    // --- Toasts ---
    function showToast(message, type='success'){
      const wrap = document.getElementById('toastContainer');
      if (!wrap) return;
      const t = document.createElement('div');
      t.className = 'toast ' + (type === 'danger' ? 'danger' : '');
      t.textContent = message;
      wrap.appendChild(t);
      // show
      requestAnimationFrame(()=> t.classList.add('show'));
      // auto remove
      setTimeout(()=>{ t.classList.remove('show'); setTimeout(()=> t.remove(),300); }, 2600);
    }

    // Initialize Bootstrap tooltips for elements with data-bs-toggle
    try {
      const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
      tooltipTriggerList.forEach(function (el) { new bootstrap.Tooltip(el); });
    } catch (err) { /* ignore if bootstrap not present */ }

    // micro-interaction: pulse title on mount
    const titleEl = document.querySelector('h1.text-center');
    if (titleEl) {
      titleEl.classList.add('pulse');
      setTimeout(()=> titleEl.classList.remove('pulse'), 1200);
    }

    // expose showToast globally for inline scripts
    window.showToast = showToast;

  });
})();