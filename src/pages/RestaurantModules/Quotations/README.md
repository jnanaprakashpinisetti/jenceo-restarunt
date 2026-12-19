# Quotations module

Route: `/sales/quotations`

## Data locations

- Records: `JenCeo-DataBase/Restaurant-Admin/Quotations`
- Monthly sequential counters: `JenCeo-DataBase/Restaurant-Admin/QuotationSequences/{YY-MM}`

Quotation IDs use `QT-MM-YY-NN` (the numeric suffix expands beyond two digits when needed). IDs are allocated with Realtime Database transactions and are never reused after a failed/removed record.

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
