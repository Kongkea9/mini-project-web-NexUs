// Shared navbar HTML
const NAVBAR_HTML = `
<nav class="navbar">
  <a href="index.html" class="nav-logo">NEXUS<span style="color:var(--color-accent-2)">.</span></a>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>
    <li><a href="shop.html">Shop</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html">Contact</a></li>
  </ul>
  <div class="nav-actions">
    <button class="btn-icon search-btn" title="Search (Ctrl+K)">⌕</button>
    <button class="btn-icon" onclick="toggleTheme()">
      <span class="sun" style="font-size:0.9rem">☀</span>
    </button>
    <a href="cart.html" class="btn-icon cart-badge">
      🛒
      <span class="badge cart-count" style="display:none">0</span>
    </a>
    <a href="login.html" class="btn-primary">Sign In</a>
    <button class="btn-icon nav-hamburger" style="width:auto;background:none;border:none;padding:0.3rem">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<div class="mobile-menu">
  <a href="index.html">Home</a>
  <a href="shop.html">Shop</a>
  <a href="about.html">About</a>
  <a href="contact.html">Contact</a>
  <a href="login.html">Sign In</a>
  <a href="register.html">Create Account</a>
</div>

<div class="search-overlay">
  <div>
    <div class="search-box">
      <span style="font-size:1.2rem;color:var(--color-muted)">⌕</span>
      <input type="text" placeholder="Search products, categories..." />
      <span class="search-close" style="cursor:pointer;color:var(--color-muted);font-size:1.1rem">✕</span>
    </div>
    <p style="text-align:center;margin-top:1rem;font-size:0.8rem;color:var(--color-muted)">Press <kbd style="background:var(--color-dark-4);padding:2px 6px;border-radius:4px">Esc</kbd> to close</p>
  </div>
</div>
`;

const FOOTER_HTML = `
<footer>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="nav-logo" style="font-size:1.4rem;margin-bottom:1rem">NEXUS<span style="color:var(--color-accent-2)">.</span></div>
        <p>The future of tech retail. Premium gadgets, smart devices, and accessories for the modern lifestyle.</p>
        <div class="footer-social">
          <a href="#" class="social-btn">𝕏</a>
          <a href="#" class="social-btn">in</a>
          <a href="#" class="social-btn">f</a>
          <a href="#" class="social-btn">▶</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Shop</h4>
        <ul>
          <li><a href="shop.html">All Products</a></li>
          <li><a href="shop.html?cat=smartphones">Smartphones</a></li>
          <li><a href="shop.html?cat=smartwatches">Smartwatches</a></li>
          <li><a href="shop.html?cat=headphones">Headphones</a></li>
          <li><a href="shop.html?cat=accessories">Accessories</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Press</a></li>
          <li><a href="#">Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Support</h4>
        <ul>
          <li><a href="#">Help Center</a></li>
          <li><a href="#">Shipping Info</a></li>
          <li><a href="#">Returns</a></li>
          <li><a href="#">Warranty</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Nexus Store. All rights reserved.</p>
      <p>Made with ♥ for tech lovers</p>
    </div>
  </div>
</footer>
`;

// Inject navbar and footer on page load
document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('navbar-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAVBAR_HTML;
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;
});
