# OMS Oven & Sweet website

## Before publishing
1. Replace `YOUR-USERNAME` in all .html files, sitemap.xml and robots.txt.
2. In `js/script.js`, add weights, prices, availability, ingredients and shelf life.
3. Edit service areas (search "EDIT service areas" in index, hampers and contact).
4. Add your Google review link in index.html (`data-review`) and change the button text.
5. Photos: put JPGs in `assets/images/`, then change `.svg` to `.jpg` (in the HTML files and in script.js).
6. Remove any product you do not sell.

## Publish on GitHub Pages
1. Sign in at github.com and create a **public** repository named `oms-bakery`.
2. Choose "uploading an existing file". Drag in the **contents** of this folder (index.html must be at the top level). Commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a few minutes visit https://YOUR-USERNAME.github.io/oms-bakery/

## Limits
Forms only prepare a WhatsApp message; the customer must press send. No payments, database or order tracking.
Under a project URL, search engines ignore this robots.txt; submit the sitemap in Google Search Console.
