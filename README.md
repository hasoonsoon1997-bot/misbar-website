# Misbar Forwarding

## Live shipping rates

The homepage shipping calculator requests UPS, DHL and FedEx rates from Shippo. Configure these server environment variables:

- `SHIPPO_API_TOKEN` — Shippo API token. Keep this server-side; do not use a `NEXT_PUBLIC_` prefix.
- `EUR_USD_RATE` — fixed USD-per-EUR conversion rate used when Shippo returns USD. Defaults to `1.08`.
- `NEXT_PUBLIC_SHIPPING_FALLBACK=true` — optional public setting to explicitly enable the fallback table (enabled by default; set to `false` to disable).

The built-in fallback is enabled by default and estimates UPS Express at €25 + €9.50/kg and Deutsche Post at €18 + €7/kg. Estimates include the calculator's service fee, margin, and destination processing fee.
