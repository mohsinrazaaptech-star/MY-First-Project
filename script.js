/**
 * Liberty Electronics - Main script
 * Footer injection and shared behavior
 */

(function () {
  var footerEl = document.getElementById("footer2");
  if (footerEl) {
    footerEl.innerHTML = [
      '<div class="container-fluid mt-4">',
      '  <div class="row">',
      '    <div class="col-md-4">',
      '      <h1>Liberty Electronics</h1>',
      '      <p class="p-1">Your trusted destination for quality electronics. We offer multiple brands including Samsung, Dell, Haier, and more—all with reliable service and support.</p>',
      '      <ul>',
      '        <li><a href="about.html"><button class="btn btn-light btn-sm">Read More</button></a></li>',
      '      </ul>',
      '    </div>',
      '    <div class="col-md-4">',
      '      <h1>Quick Links</h1>',
      '      <ul>',
      '        <li><a href="Home.html">Home</a></li>',
      '        <li><a href="product.html">Products</a></li>',
      '        <li><a href="brands.html">Brands</a></li>',
      '        <li><a href="compare.html">Compare</a></li>',
      '        <li><a href="about.html">About</a></li>',
      '        <li><a href="contact.html">Contact Us</a></li>',
      '      </ul>',
      '    </div>',
      '    <div class="col-md-4">',
      '      <h1>Contact Us</h1>',
      '      <p class="mt-2"><i class="fas fa-envelope-open"></i> <a href="mailto:contact@libertyelectronics.com">contact@libertyelectronics.com</a></p>',
      '      <p class="mt-2"><i class="fas fa-phone-square"></i> +92 317 2539923</p>',
      '      <p class="mt-2"><i class="fas fa-map-marker-alt"></i> Aptech Metro Star Gate Center, Karachi</p>',
      '    </div>',
      '  </div>',
      '  <hr class="mt-3">',
      '  <p class="text-center">© 2026 Liberty Electronics. All rights reserved.</p>',
      '  <br>',
      '</div>'
    ].join('');
  }
})();

/**
 * Product filter by brand (used on product.html)
 * Call with optional brand from URL ?brand=Samsung
 */
function initBrandFilter() {
  var brandButtons = document.querySelectorAll('.brand-filters .btn');
  var cards = document.querySelectorAll('.product-card[data-brand]');
  var hash = (window.location.search.match(/[?&]brand=([^&]+)/) || [])[1];
  var initialBrand = hash ? decodeURIComponent(hash) : '';

  function filterByBrand(brand) {
    cards.forEach(function (card) {
      var cardBrand = (card.getAttribute('data-brand') || '').toLowerCase();
      var match = !brand || cardBrand === brand.toLowerCase();
      card.style.display = match ? '' : 'none';
    });
    brandButtons.forEach(function (btn) {
      var active = (btn.getAttribute('data-brand') || '') === brand;
      btn.classList.toggle('active', active);
      btn.classList.toggle('btn-outline-secondary', !active);
    });
  }

  brandButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var brand = btn.getAttribute('data-brand') || '';
      if (brand) {
        window.history.replaceState({}, '', 'product.html?brand=' + encodeURIComponent(brand));
      } else {
        window.history.replaceState({}, '', 'product.html');
      }
      filterByBrand(brand);
    });
  });

  if (initialBrand) {
    filterByBrand(initialBrand);
  }
}

/**
 * Compare: add to compare (store in localStorage)
 */
function addToCompare(productId) {
  var key = 'liberty_compare';
  var ids = JSON.parse(localStorage.getItem(key) || '[]');
  if (ids.indexOf(productId) === -1) {
    ids.push(productId);
    if (ids.length > 4) ids = ids.slice(-4);
    localStorage.setItem(key, JSON.stringify(ids));
  }
}

function getCompareIds() {
  return JSON.parse(localStorage.getItem('liberty_compare') || '[]');
}

function clearCompare() {
  localStorage.removeItem('liberty_compare');
}
