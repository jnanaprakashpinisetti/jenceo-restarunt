# Quotations module

Route: `/sales/quotations`

## Data locations

- Records: `JenCeo-DataBase/Restaurant-Admin/Quotations`
- Monthly sequential counters: `JenCeo-DataBase/Restaurant-Admin/QuotationSequences/{YY-MM}`

Quotation IDs use `QT-YY-MM-NN` (the numeric suffix expands beyond two digits when needed). IDs are allocated with Realtime Database transactions and are never reused after a failed/removed record.

## Implemented workflows

- Create, list, search, filter by event-date bucket/status, sort, paginate, view, edit and soft-delete.
- Bilingual catalogue selection with single-open category accordion and multi-select chips.
- Automatic plate/price/discount calculation and centralized validation.
- Reminder metadata and manual WhatsApp contact link.
- Authenticated user audit details and activity history.
- Customer-facing HTML download and isolated print view (browser print dialog can save as PDF).

## Telugu font

The admin UI and standalone quotation HTML request Google Fonts `Noto Sans Telugu` as a font fallback. This implementation does not bundle a font binary; offline PDF/print environments should install or bundle a licensed Telugu font before relying on Telugu glyph embedding. The standalone HTML includes a Google Fonts stylesheet link and retains system fallbacks.

## Firebase

The module reuses the existing Firebase database instance and `databasePath()` helper. No Firebase config, rules or storage settings are modified. Realtime Database rules must separately permit the signed-in roles to read/write the two paths above; this source change does not deploy or modify rules.


## Live Food Menu catalogue

- The food menu is maintained at `JenCeo-DataBase/Restaurant-Admin/Food Menu/{Category}/{English-Item-Name-Key}`.
- Food images are uploaded to `Restaurant-Admin/Food-Images/{Category}/{English-Item-Name-Key}.{jpg|webp}`.
- Quotation item selection subscribes to the same live Firebase node; the old `quotationFoodItems.json` file is no longer used by the UI.
- Food images are compressed to 150 KB or less before upload.

## HTML and PDF sharing

- `Share HTML` and `Share PDF` use the native browser share sheet when the browser supports sharing files.
- If file sharing is unavailable, the corresponding file is downloaded instead and the UI displays a confirmation modal.
- `Download HTML` and `Download PDF` are available separately.
- HTML export attempts to embed resized JPEG copies of Firebase food images (up to approximately 60 KB each). If cross-origin fetching is blocked, the HTML retains the Firebase download URL so the browser can load the image directly.
- PDF generation uses the existing `html2pdf.js` dependency and creates a compressed A4 PDF.

## Firebase security notes

- The updated source uses the exact Food Menu database and Food-Images storage paths described above.
- The uploaded Realtime Database rules did not yet contain a `Food Menu` child rule. Deploy the separately supplied updated rules file so active authenticated users can read/write the catalogue.
- Firebase Storage Rules cannot read a user's role from Realtime Database. The recommended storage rules use Firebase Auth custom claims (`admin: true` or `role: SUPER_ADMIN/ADMIN`) for write access. Public GET access is limited to Food-Images so customer-shared HTML can display the images.
