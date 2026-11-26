# Low-Stock Inventory Dashboard

A static dashboard for identifying inventory items that need reordering. Built with HTML, CSS, Bootstrap 5, and vanilla JavaScript.

## Features

- Search 12 fictional inventory items by name, SKU, or category.
- Filter items at or below their reorder threshold, including out-of-stock items.
- See separate totals for low-stock and out-of-stock items across the whole inventory.

## Run locally

Open `index.html` in a browser. Bootstrap styling loads from a CDN. Edit `inventory.js` to change the demo data.

## Publish on GitHub Pages

1. Create a public repository named `low-stock-dashboard`.
2. Upload the extracted files directly to the repository root and commit to `main`.
3. Open **Settings → Pages** and choose **Deploy from a branch**.
4. Select **main** and **/ (root)**, then save.

## Try it

The initial view shows 12 items, 4 low-stock items, and 2 out-of-stock items. The reorder filter shows six rows. With that filter enabled, searching for `electrical` shows two rows.
