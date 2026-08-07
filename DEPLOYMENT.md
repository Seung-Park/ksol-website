# 🚀 KSOL.INFO Deployment Checklist

## Pre-Deployment

- [ ] Review all content for accuracy
- [ ] Test bilingual toggle (Korean/English)
- [ ] Check all links work correctly
- [ ] Test on mobile device
- [ ] Add your actual logo image
- [ ] Populate articles.json with real articles
- [ ] Update contact form email notifications

## Netlify Deployment Steps

### 1. Upload Files to Netlify

**Option A: Drag & Drop (Quickest)**
1. Go to https://app.netlify.com/
2. Click "Add new site" → "Deploy manually"
3. Drag the `ksol-redesign` folder into the upload area
4. Wait for deployment to complete
5. Your site will be live at: `[random-name].netlify.app`

**Option B: GitHub (Best for updates)**
1. Create a GitHub repository
2. Upload all files to the repository
3. Go to Netlify → "Add new site" → "Import an existing project"
4. Connect your GitHub repo
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `/`
6. Click "Deploy site"

### 2. Configure Custom Domain (ksol.info)

1. In Netlify Dashboard, go to: **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter: `ksol.info`
4. Click **"Verify"** and **"Add domain"**
5. Netlify will show DNS records you need to add

### 3. Update DNS Settings

**If your domain is registered elsewhere (e.g., GoDaddy, Namecheap):**

Add these records in your domain registrar's DNS settings:

```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: [your-site-name].netlify.app
```

**OR use Netlify DNS (simpler):**
1. In Netlify, click "Set up Netlify DNS"
2. Copy the nameservers Netlify provides
3. Update nameservers at your domain registrar
4. Wait 24-48 hours for DNS propagation

### 4. Enable HTTPS

1. After domain is connected, go to: **Site settings** → **Domain management** → **HTTPS**
2. Click **"Verify DNS configuration"**
3. Click **"Provision certificate"**
4. HTTPS will be enabled automatically (takes a few minutes)

### 5. Configure Contact Form

1. Go to **Netlify Dashboard** → **Forms**
2. You should see "contact" form listed
3. Click **"Settings"** → **"Form notifications"**
4. Add notification to: `realtor425@gmail.com`
5. Test the form after deployment

## Post-Deployment

- [ ] Test all pages load correctly
- [ ] Submit form to test Netlify Forms
- [ ] Check mobile responsiveness
- [ ] Test language toggle functionality
- [ ] Verify all links work
- [ ] Check contact form email arrives
- [ ] Test on different browsers
- [ ] Set up Google Analytics (optional)
- [ ] Submit to Google Search Console

## Adding New Content

### To Add a New Article/Column:

1. Open `articles/articles.json`
2. Add new article object at the top of the array:

```json
{
  "id": "unique-slug",
  "title_ko": "한국어 제목",
  "title_en": "English Title",
  "category_ko": "부동산",
  "category_en": "Real Estate",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "한국어 요약...",
  "excerpt_en": "English excerpt...",
  "external_url": "https://link-to-full-article.com"
}
```

3. Save the file
4. If using Git:
   ```bash
   git add articles/articles.json
   git commit -m "Add new article"
   git push
   ```
   Netlify will auto-deploy!

5. If using manual deploy:
   - Re-upload the `articles` folder to Netlify
   - Or drag-drop entire folder again

## Maintenance Tasks

### Weekly
- [ ] Check for new contact form submissions
- [ ] Review site analytics

### Monthly
- [ ] Add new columns/articles
- [ ] Update content as needed
- [ ] Check for broken links

### As Needed
- [ ] Update service pages
- [ ] Add new features
- [ ] Optimize images

## Troubleshooting

**Site not loading?**
- Check Netlify deployment logs
- Verify DNS settings are correct
- Clear browser cache

**Contact form not working?**
- Verify form has `name="contact"` attribute
- Check `data-netlify="true"` is present
- Look in Netlify Forms dashboard

**Language toggle not working?**
- Check browser console for JavaScript errors
- Verify main.js is loading correctly

**Mobile menu not opening?**
- Check JavaScript is enabled
- Verify mobile-menu-toggle button exists

## Support Contacts

**Netlify Support**: https://www.netlify.com/support/
**Email**: realtor425@gmail.com
**Phone**: 425-800-7796

---

## Quick Reference: Netlify Commands

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod

# Check status
netlify status

# Open site in browser
netlify open
```

## DNS Propagation Check

After updating DNS, check propagation status:
- https://www.whatsmydns.net/
- Enter: ksol.info
- Should show Netlify's IP: 75.2.60.5
