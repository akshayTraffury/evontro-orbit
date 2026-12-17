# Evontro Collectibles

A responsive dark storefront built with React, Vinext, a Cloudflare Worker and D1. See Framework.md for setup and runtime details. Requires Node 22.13 or later.

## Development

Run `npm ci`, then `npm run build`. Apply the schema locally with `npx wrangler d1 migrations apply DB --local --config dist/server/wrangler.json --persist-to .wrangler/state` and run `npm start`. For hosted builds preserve the DB binding, use the committed migration and the hosting workflow. Never trust user-supplied identity headers on a standalone deployment. The hosted gateway supplies authenticated identity and handles sign-in.

## Catalogue

The source snapshot contains 164 listings, 206 variant records and 863 images from Evontro Fancy Things, collected on 16 December 2026. Each entry in catalog.json has its source URL. Validate the snapshot against the merchant system before launch. Prices and starting inventory are snapshots. Orders decrement stock in this store only. Existing inventory rows take precedence over starting quantities. All 863 images have a 1280 × 1280 white canvas. 49 covers were recreated with AI from product references. The remaining files use original photography with background removal or white framing to preserve diagrams and details. Most original photographs were 600 pixels wide. Inspect cutouts and generated details against the merchandise before accepting live orders. Generated packaging and artwork may differ from the actual products. Review the labels and model details against the source before publishing. The Orbit homepage uses separate mobile and desktop campaign artwork. The mascot and purple car are promotional artwork. The product cards use AI interpretations of catalog items. WhatsApp alerts open a signup request for the merchant to manage.

## Operations

- The bag and saved items are device-local. Order history at /account uses hosted identity or a guest cookie. A guest must keep the same browser and cookie to access orders.
- /checkout records cash-on-delivery orders in D1. Shipping is free for this collection based on the product flags. PIN checks validate format only.
- /manage requires a private ADMIN_TOKEN environment secret of at least 24 characters. Use a high-entropy value. Never commit it. Managers can load the latest 500 orders, set dispatch status and tracking reference, and cancel an order to restore stock. Use a dedicated staff-only system for wider access.
- No customer communication, carrier dispatch, payment gateway, warehouse sync or refunds run automatically. Contact links launch the visitor's own apps. Verify merchant terms, privacy notice, tax and fulfilment procedures, test with the intended D1 instance, reconcile inventory, configure the secret and clear test orders before opening sales. The store is private by default.

## Orbit storefront

Use Node 22.13+ or Node 24. Install dependencies with npm ci and run npm run dev. Apply the inventory and orders schema in drizzle/0000_parched_king_cobra.sql to the local D1 binding DB before testing orders. Local development uses a separate database. Run npm run build for the server and client bundles.

The set builder adds two separate variants at their listed prices. Cart limits and order totals are checked by the server. Drop alerts open a WhatsApp message for the shopper to send. No automated subscription or marketing message is created.
