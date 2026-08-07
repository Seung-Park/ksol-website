# K-SOL Website Redesign

Modern, professional, bilingual (Korean/English) website for KSOL.INFO - Real Estate, Tax, and Business Advisory Services.

## 🌟 Features

- **Bilingual Support**: Full Korean/English language toggle
- **Modern Design**: Professional Korean-American business aesthetic
- **Mobile Responsive**: Optimized for all devices
- **Fast Loading**: Optimized for Netlify CDN
- **Easy Content Management**: JSON-based article system
- **Netlify Forms**: Built-in contact form integration
- **SEO Optimized**: Proper meta tags and semantic HTML

## 📁 Project Structure

```
ksol-redesign/
├── index.html              # Homepage
├── columns.html            # Articles/columns listing
├── contact.html            # Contact form (Netlify Forms)
├── new-business.html       # New business services (to be created)
├── real-estate.html        # Real estate services (to be created)
├── tax-accounting.html     # Tax & accounting services (to be created)
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── main.js            # Main JavaScript (language toggle, navigation)
│   └── columns.js         # Columns page functionality
└── articles/
    └── articles.json      # Article content (easy to update)
```

## 🚀 Deployment to Netlify

### Method 1: Netlify Web UI (Easiest)

1. **Prepare the files**:
   - Zip the entire `ksol-redesign` folder
   - Or upload via drag-and-drop to Netlify

2. **Go to Netlify**:
   - Log in to your Netlify account
   - Click "Add new site" → "Deploy manually"
   - Drag and drop your folder

3. **Configure domain**:
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter: `ksol.info`
   - Follow DNS configuration instructions

### Method 2: Git Deployment (Recommended for updates)

1. **Initialize Git repository**:
```bash
cd ksol-redesign
git init
git add .
git commit -m "Initial website redesign"
```

2. **Push to GitHub**:
```bash
# Create new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/ksol-website.git
git branch -M main
git push -u origin main
```

3. **Connect to Netlify**:
   - Go to Netlify Dashboard
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `/`
   - Click "Deploy site"

4. **Configure domain**: Same as Method 1, step 3

### Method 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy (from ksol-redesign directory)
cd ksol-redesign
netlify deploy --prod

# Follow prompts and select your site
```

## 📝 Content Management

### Adding New Articles/Columns

Edit `articles/articles.json`:

```json
{
  "id": "unique-id",
  "title_ko": "한국어 제목",
  "title_en": "English Title",
  "category_ko": "카테고리",
  "category_en": "Category",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "한국어 요약...",
  "excerpt_en": "English excerpt...",
  "content_ko": "<p>한국어 본문...</p>",
  "content_en": "<p>English content...</p>",
  "external_url": "https://optional-external-link.com" // Optional
}
```

**Categories**:
- 부동산 / Real Estate
- 세무 / Tax
- 사업체 / Business
- 신규사업 / New Business

### Linking to External Articles

If you have existing articles (like on KSeattle), add the `external_url` field:

```json
{
  "id": "article-id",
  "title_ko": "제목",
  "title_en": "Title",
  "external_url": "https://www.kseattle.com/your-article",
  ...
}
```

The card will link directly to the external URL and open in a new tab.

## 🎨 Customization

### Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-dark: #1a2332;
    --primary-blue: #2563eb;
    --primary-gold: #d4a574;
    /* ... etc */
}
```

### Content

Update text directly in HTML files. Each element with bilingual support has:
```html
<element data-ko="한국어" data-en="English">한국어</element>
```

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern layouts (Grid, Flexbox), custom properties
- **Vanilla JavaScript**: No frameworks required
- **Netlify Forms**: Built-in form handling
- **Google Fonts**: Noto Sans KR + Playfair Display

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance
- Optimized images (use WebP where possible)
- Minified CSS in production
- Lazy loading for images
- CDN delivery via Netlify

## 📱 Mobile Responsive

The site is mobile-first and responsive:
- Desktop: 1200px+ (full navigation)
- Tablet: 768px-1199px (responsive grid)
- Mobile: < 768px (hamburger menu, stacked layout)

## 🔐 Contact Form (Netlify Forms)

The contact form automatically works with Netlify:
- No backend code required
- Spam protection built-in
- Notifications to your email
- Form submissions viewable in Netlify dashboard

To customize form notifications:
1. Go to Netlify Dashboard → Forms
2. Click on "contact" form
3. Set up email notifications

## 📊 Analytics (Optional)

To add Google Analytics:

```html
<!-- Add to <head> in all HTML files -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🆘 Support

For issues or questions:
- Email: realtor425@gmail.com
- Phone: 425-800-7796

## 📄 License

© 2026 American Dream Ventures, Inc. All rights reserved.

---

## Next Steps (To Complete)

1. **Create remaining service pages**:
   - `new-business.html`
   - `real-estate.html`
   - `tax-accounting.html`

2. **Add actual images**:
   - Company logo
   - Service images
   - Team photos

3. **Populate articles.json** with real content

4. **Test contact form** after deployment

5. **Set up custom domain** (ksol.info)

6. **Enable HTTPS** (automatic with Netlify)

7. **Add Google Analytics** (optional)

8. **Submit to search engines** for SEO
