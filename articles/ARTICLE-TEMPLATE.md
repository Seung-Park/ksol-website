# 📝 Article Template Guide

## How to Add New Articles

Adding new articles to your KSOL website is easy! Just edit the `articles/articles.json` file.

## Article Template

Copy this template and fill in your content:

```json
{
  "id": "article-slug-here",
  "title_ko": "한국어 제목을 여기에 입력",
  "title_en": "English Title Here",
  "category_ko": "카테고리 선택 (아래 참조)",
  "category_en": "Category (see below)",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "한국어 요약 (2-3 문장). 독자가 클릭하고 싶게 만드는 내용을 작성하세요.",
  "excerpt_en": "English excerpt (2-3 sentences). Write something that makes readers want to click.",
  "content_ko": "<p>여기에 전체 한국어 본문을 HTML 형식으로 작성하세요.</p><p>여러 단락을 추가할 수 있습니다.</p>",
  "content_en": "<p>Write your full English content here in HTML format.</p><p>You can add multiple paragraphs.</p>",
  "external_url": "https://optional-external-link.com"
}
```

## Field Descriptions

| Field | Required | Description |
|-------|----------|-------------|
| `id` | ✅ Yes | Unique identifier (use lowercase, hyphens, no spaces) |
| `title_ko` | ✅ Yes | Korean title |
| `title_en` | ✅ Yes | English title |
| `category_ko` | ✅ Yes | Korean category (see options below) |
| `category_en` | ✅ Yes | English category (see options below) |
| `date` | ✅ Yes | Publication date (YYYY-MM-DD format) |
| `author` | ✅ Yes | Author name |
| `excerpt_ko` | ✅ Yes | Korean excerpt/summary |
| `excerpt_en` | ✅ Yes | English excerpt/summary |
| `content_ko` | ⚪ Optional | Full Korean content (HTML) |
| `content_en` | ⚪ Optional | Full English content (HTML) |
| `external_url` | ⚪ Optional | Link to external article (KSeattle, etc.) |

## Category Options

Choose from these categories:

| Korean | English |
|--------|---------|
| 부동산 | Real Estate |
| 세무 | Tax |
| 사업체 | Business |
| 신규사업 | New Business |

## Two Ways to Add Content

### Option 1: Link to External Article

If you already have the article published elsewhere (like KSeattle):

```json
{
  "id": "my-kseattle-article",
  "title_ko": "제목",
  "title_en": "Title",
  "category_ko": "부동산",
  "category_en": "Real Estate",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "요약...",
  "excerpt_en": "Excerpt...",
  "external_url": "https://www.kseattle.com/your-article-link"
}
```

✅ When clicked, opens in new tab to external article
✅ No need to add content_ko/content_en

### Option 2: Full Content on KSOL Site

If you want the full article on your website:

```json
{
  "id": "my-full-article",
  "title_ko": "제목",
  "title_en": "Title",
  "category_ko": "세무",
  "category_en": "Tax",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "요약...",
  "excerpt_en": "Excerpt...",
  "content_ko": "<h2>소제목</h2><p>본문 내용...</p>",
  "content_en": "<h2>Subheading</h2><p>Content...</p>"
}
```

✅ Full article hosted on your site
✅ Better for SEO
✅ Complete control over formatting

## HTML Formatting Guide

Use these HTML tags in your `content_ko` and `content_en` fields:

```html
<!-- Paragraphs -->
<p>This is a paragraph.</p>

<!-- Headings -->
<h2>Main Section</h2>
<h3>Subsection</h3>

<!-- Bold & Italic -->
<strong>Bold text</strong>
<em>Italic text</em>

<!-- Lists -->
<ul>
  <li>Bullet point 1</li>
  <li>Bullet point 2</li>
</ul>

<ol>
  <li>Numbered item 1</li>
  <li>Numbered item 2</li>
</ol>

<!-- Links -->
<a href="https://example.com">Link text</a>

<!-- Quotes -->
<blockquote>
  <p>This is a quote or important callout.</p>
</blockquote>
```

## Example: Complete Article

Here's a complete example:

```json
{
  "id": "1031-exchange-foreign-investors-2025",
  "title_ko": "외국인 투자자를 위한 1031 교환 가이드 (2025)",
  "title_en": "1031 Exchange Guide for Foreign Investors (2025)",
  "category_ko": "세무",
  "category_en": "Tax",
  "date": "2025-04-20",
  "author": "Seung",
  "excerpt_ko": "미국 시민권이나 영주권이 없어도 1031 교환을 활용할 수 있을까요? 외국인 투자자가 알아야 할 1031 교환의 모든 것을 정리했습니다.",
  "excerpt_en": "Can you use a 1031 exchange without US citizenship or green card? Everything foreign investors need to know about 1031 exchanges.",
  "content_ko": "<h2>1031 교환이란?</h2><p>1031 교환은 투자용 부동산을 매각하고 동종 부동산으로 재투자할 때 양도소득세를 이연할 수 있는 IRS 조항입니다.</p><h2>외국인도 가능한가?</h2><p>네, 가능합니다. 다만 몇 가지 추가 고려사항이 있습니다...</p>",
  "content_en": "<h2>What is a 1031 Exchange?</h2><p>A 1031 exchange is an IRS provision that allows deferring capital gains tax when selling investment property and reinvesting in like-kind property.</p><h2>Can Foreign Investors Use It?</h2><p>Yes, but there are additional considerations...</p>"
}
```

## Step-by-Step: Adding Your First Article

1. **Open** `articles/articles.json` in a text editor

2. **Copy** the template from above

3. **Fill in** all the fields:
   - Use a unique `id` (no spaces, lowercase)
   - Write compelling titles and excerpts
   - Choose the right category
   - Add today's date

4. **Add** your new article to the **beginning** of the array:

```json
[
  {
    "id": "your-new-article",
    "title_ko": "새 기사",
    ...
  },
  {
    "id": "existing-article-1",
    ...
  },
  ...
]
```

5. **Save** the file

6. **Upload** to Netlify:
   - If using Git: commit and push
   - If manual: re-upload the articles folder

7. **Check** your website - the new article should appear!

## Tips for Great Articles

✅ **Write compelling excerpts** - This is what gets people to click
✅ **Use clear titles** - Describe exactly what the article is about
✅ **Pick the right category** - Helps readers find related content
✅ **Update regularly** - Fresh content keeps readers coming back
✅ **Include practical examples** - Real-world scenarios are most helpful
✅ **Link to external sources** - Build credibility with references

## Common Mistakes to Avoid

❌ **Missing commas** in JSON (between objects)
❌ **Duplicate IDs** (each must be unique)
❌ **Broken HTML tags** (always close tags: `<p></p>`)
❌ **Wrong date format** (use YYYY-MM-DD)
❌ **Unescaped quotes** in content (use `\"` if needed)

## Need Help?

If you're stuck or have questions:
- Email: realtor425@gmail.com
- Phone: 425-800-7796

## JSON Validation

Before uploading, validate your JSON:
- https://jsonlint.com/
- Copy/paste your articles.json content
- Click "Validate JSON"
- Fix any errors shown
