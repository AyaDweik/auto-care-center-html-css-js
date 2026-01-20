## Auto Care Center - H.S Car Systems

### Project overview

This repository contains the marketing and product website for **H.S. Car Systems**, an **auto care center** based in Jerusalem.  
It’s built as a **Firebase‑hosted static site** with multilingual content (Hebrew and Arabic) and a small admin area for managing products.

Key capabilities:
- **Public marketing site**: landing page, services, testimonials, gallery, contact form.
- **Services & offers catalog**: items and promotions pulled from **Firebase Firestore** and **Storage**.
- **Admin “Add Product” page** (`register.html`): allows adding products with localized descriptions and images.

### Tech stack

- **Frontend**: HTML5, CSS3, vanilla JavaScript, jQuery, Slick sliders, some theme/vendor scripts.
- **Styling**: Custom CSS on top of a template/theme (responsive, RTL support).
- **Backend services**:
  - **Firebase Hosting** (static site hosting)
  - **Firebase Firestore** (product data)
  - **Firebase Storage** (product images)
  - **Firebase Analytics**
- **Email contact**: simple `mail.php` script for contact form submissions (classic `mail()`).
