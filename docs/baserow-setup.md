# Baserow CRM Setup

This site is Vite on Vercel with Baserow as the no-hassle CRM. The public app never receives the Baserow token. Vercel API functions read and write Baserow from server-side environment variables.

## Vercel Environment Variables

```env
VITE_CRM_PROVIDER=baserow
BASEROW_TOKEN=your_database_token
BASEROW_API_URL=https://api.baserow.io
BASEROW_VEHICLES_TABLE_ID=123
BASEROW_BOOKINGS_TABLE_ID=124
BASEROW_INQUIRIES_TABLE_ID=125
BASEROW_SETTINGS_TABLE_ID=126
```

`BASEROW_API_URL` is optional for Baserow Cloud. Set it only if you self-host.

## Tables

Create one Baserow database with these four tables. Keep the field names exact because the API bridge uses `user_field_names=true`.

## Vehicles

Business users can update the fleet, images, prices, tags, and availability from this table.

| Field | Type | Notes |
| --- | --- | --- |
| Name | Single line text | Vehicle display name |
| Subtitle | Single line text | Short sales line |
| Type | Single line text | SUV, Adventure Bike, Scooter |
| Category | Single select | Cars, Bikes, Scooters |
| Image | URL | Main vehicle image |
| Price Per Day | Number | Daily price |
| Price Per Hour | Number | Hourly price |
| Min Hours | Number | Minimum hourly booking |
| Features | Long text | Comma-separated feature list |
| Seats | Number | Seat count |
| Fuel | Single line text | Petrol, Diesel, Electric |
| Transmission | Single select | Automatic, Manual |
| Location | Single line text | Pickup or delivery area |
| Rating | Number | Display rating |
| Reviews | Number | Display review count |
| Available | Boolean | Controls bookability |
| Tag | Single line text | Optional badge |

## Bookings

Use grid, kanban, or calendar views in Baserow to manage the booking pipeline.

| Field | Type |
| --- | --- |
| Vehicle ID | Number |
| Vehicle Name | Single line text |
| Vehicle Type | Single line text |
| Customer Name | Single line text |
| Customer Phone | Phone number |
| Customer Email | Email |
| Pickup Location | Single line text |
| Pickup Date | Date |
| Rental Type | Single select: daily, hourly |
| Duration | Number |
| Price Estimate | Number |
| Notes | Long text |
| Status | Single select: pending, approved, completed, cancelled |
| Created At | Date and time |

## Inquiries

This table stores callback/contact leads from the premium landing pages.

| Field | Type |
| --- | --- |
| Name | Single line text |
| Phone | Phone number |
| Email | Email |
| Subject | Single line text |
| Message | Long text |
| Created At | Date and time |

## Settings

Create one row. This row controls the public business content.

| Field | Type | What it controls |
| --- | --- | --- |
| Business Name | Single line text | Brand name in headers |
| WhatsApp Number | Phone number | WhatsApp buttons |
| Phone Number | Phone number | Call links |
| Email | Email | Contact email |
| Address | Long text | Address copy |
| Base Discount Percent | Number | Discount copy/calculators |
| Default Theme Style | Single line text | Default landing mockup id |
| Hero Headline | Long text | Main hero headline |
| Hero Subheadline | Long text | Main hero supporting copy |
| Hero Image | URL | Optional main hero image override |
| Promo Banner Text | Long text | Top promotional banner |
| Trust Line | Long text | Dot-separated trust proof, for example `Airport delivery · Digital KYC · Transparent fares` |

## Suggested Views

- Vehicles: Gallery view grouped by Category.
- Bookings: Kanban view grouped by Status.
- Inquiries: Grid view sorted by Created At descending.
- Settings: Grid view with only one row.

## Deploy Flow

1. Create the four tables in Baserow.
2. Generate a database token with read/create/update/delete permissions for those tables.
3. Add the Vercel environment variables.
4. Deploy.
5. Open `/admin`; it should show `Baserow CRM` in the header.

If Baserow is not configured, the app falls back to local demo data so preview deploys still work.
