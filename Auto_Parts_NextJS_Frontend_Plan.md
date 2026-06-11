# Auto Parts Platform - Next.js Frontend Plan

## 1. Frontend Role in the System

The Next.js frontend is the user interface layer for the Intelligent Auto Parts Pricing & Compatibility Platform. It should not contain heavy business logic, pricing rules, AI logic, VIN API keys, or direct database access.

The frontend should communicate only with the Laravel backend API.

```txt
Next.js Frontend
    ↓ REST API / JSON
Laravel Backend API
    ↓
Database, Redis, AI Service, Third-party APIs
```

Frontend responsibilities:

- Display customer and seller screens.
- Submit forms to Laravel APIs.
- Show loading, success, error, and validation states.
- Upload part images to Laravel.
- Display quote status, compatibility result, vehicle information, and seller pricing results.
- Keep customer pricing data hidden.

Frontend should not do:

- AI processing.
- Pricing calculations.
- VIN/Rego API direct calls.
- Marketplace pricing direct calls.
- Secret API key handling.
- Database queries.
- Role/security decisions without backend verification.

---

## 2. Recommended Technology Stack

| Area | Tool |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui or custom components |
| Forms | React Hook Form |
| Validation | Zod |
| API Client | Axios or Fetch wrapper |
| Server State | TanStack Query |
| Client State | Zustand only where needed |
| Auth Storage | HTTP-only cookies preferred |
| Icons | Lucide React |
| Tables | TanStack Table |
| Charts | Recharts |
| File Upload | Multipart form upload to Laravel |

Recommended for this project:

```txt
Next.js + TypeScript + Tailwind + shadcn/ui + TanStack Query + React Hook Form + Zod
```

---

## 3. Main Frontend Areas

The frontend should be separated into three main UI areas:

```txt
1. Public / Customer Portal
2. Seller Dashboard
3. Admin Dashboard
```

### 3.1 Customer Portal

Customer-facing pages:

- Home / landing page.
- VIN/Rego lookup page.
- Vehicle information result page.
- Part compatibility checker.
- Part search page.
- Upload part image page.
- Request quote page.
- My quotes / quote status page.

Customer should see:

- Vehicle details.
- Compatibility result: compatible, not compatible, unknown.
- Quote request status.
- Uploaded image status.

Customer should not see:

- Fast sale price.
- Market average price.
- Recommended seller price.
- Premium price.
- Supplier cost.
- Margin rules.
- Internal pricing history.

### 3.2 Seller Dashboard

Seller-facing pages:

- Seller dashboard overview.
- Manual price lookup.
- Quote CRM.
- Quote detail page.
- Pricing result view.
- Pricing history.
- Customer requests.
- Part image review.
- Reports and analytics.

Seller should see:

- Pending quote requests.
- Vehicle details.
- Part request details.
- AI pricing recommendations.
- Pricing tiers.
- Margin rules if allowed.
- Quote lifecycle.

### 3.3 Admin Dashboard

Admin-facing pages:

- Staff management.
- Role and permission overview.
- Pricing rule management.
- API integration settings.
- Audit logs.
- System settings.

---

## 4. Recommended Folder Structure

```txt
src/
  app/
    (public)/
      page.tsx
      vin-lookup/
        page.tsx
      compatibility/
        page.tsx
      request-quote/
        page.tsx
      quotes/
        page.tsx
        [id]/
          page.tsx

    (auth)/
      login/
        page.tsx
      register/
        page.tsx
      forgot-password/
        page.tsx

    (seller)/
      seller/
        dashboard/
          page.tsx
        price-lookup/
          page.tsx
        quotes/
          page.tsx
          [id]/
            page.tsx
        image-requests/
          page.tsx
        reports/
          page.tsx

    (admin)/
      admin/
        dashboard/
          page.tsx
        staff/
          page.tsx
        pricing-rules/
          page.tsx
        audit-logs/
          page.tsx
        settings/
          page.tsx

  components/
    ui/
    layout/
      PublicHeader.tsx
      DashboardSidebar.tsx
      DashboardTopbar.tsx
    forms/
      VinLookupForm.tsx
      CompatibilityForm.tsx
      QuoteRequestForm.tsx
      PriceLookupForm.tsx
    cards/
      VehicleInfoCard.tsx
      PricingTierCard.tsx
      QuoteStatusCard.tsx
    tables/
      QuotesTable.tsx
      StaffTable.tsx
      PricingHistoryTable.tsx
    upload/
      PartImageUploader.tsx

  features/
    auth/
    vehicles/
    compatibility/
    quotes/
    pricing/
    parts/
    staff/
    reports/

  lib/
    api.ts
    auth.ts
    constants.ts
    routes.ts
    utils.ts

  hooks/
    useAuth.ts
    useUserRole.ts
    useToast.ts

  schemas/
    auth.schema.ts
    vin.schema.ts
    quote.schema.ts
    pricing.schema.ts

  types/
    auth.ts
    vehicle.ts
    quote.ts
    pricing.ts
    part.ts
    api.ts
```

---

## 5. Page-by-Page Plan

### 5.1 Public Home Page

Purpose:

- Explain what the platform does.
- Give customer entry points.

Sections:

- Hero section.
- VIN lookup CTA.
- Compatibility checker CTA.
- Request quote CTA.
- Benefits: reduce wrong-part sales, faster quote, better compatibility.

### 5.2 VIN/Rego Lookup Page

Form fields:

- VIN number.
- Rego number.
- Country/region.

Frontend flow:

```txt
User enters VIN/Rego
Frontend validates input
Frontend sends request to Laravel
Laravel calls third-party provider
Frontend displays vehicle information
```

API call:

```ts
POST /api/customer/vin-lookup
```

Response display:

- Make.
- Model.
- Year.
- Engine.
- Transmission.
- Body type.
- Variant.

### 5.3 Compatibility Checker Page

Form fields:

- VIN or selected vehicle.
- Part number.
- Part description.

Frontend flow:

```txt
User enters vehicle + part
Frontend sends request to Laravel
Laravel checks compatibility
Frontend shows result
```

Result states:

- Compatible.
- Not compatible.
- Unknown / needs seller review.

### 5.4 Part Image Upload Page

Form fields:

- Image upload.
- Optional vehicle info.
- Optional part description.

Frontend flow:

```txt
Customer uploads image
Frontend sends image to Laravel
Laravel stores image
Laravel queues AI recognition job
Frontend shows pending status
Frontend polls result or refreshes status
```

Important:

- Frontend does not send image directly to Python AI.
- Frontend sends image only to Laravel.

### 5.5 Request Quote Page

Form fields:

- Customer name.
- Email.
- Phone.
- VIN/Rego.
- Part description.
- Part number.
- Quantity.
- Image upload.
- Message.

Frontend flow:

```txt
Customer submits quote request
Laravel creates quote
Seller receives quote in dashboard
Customer can track status
```

### 5.6 Customer Quote Status Page

Display:

- Quote number.
- Status.
- Vehicle info.
- Requested parts.
- Seller response.
- Quote expiry.

Do not display internal pricing details.

---

## 6. Seller Dashboard Plan

### 6.1 Dashboard Overview

Cards:

- Pending quotes.
- Quotes in review.
- Quotes sent.
- Accepted quotes.
- Failed compatibility checks.
- AI requests pending.

### 6.2 Manual Price Lookup Page

Form fields:

- Part name.
- OEM number.
- Part number.
- VIN.
- Vehicle make/model/year.
- Condition.

Frontend flow:

```txt
Seller enters part details
Frontend sends request to Laravel
Laravel collects market data
Laravel calls AI service if enabled
Laravel returns pricing tiers
Frontend displays pricing cards
```

Pricing cards:

- Fast Sale Price.
- Market Average.
- Recommended Sell Price.
- Premium Price.
- Confidence score.

### 6.3 Quote CRM Page

Features:

- Quote list.
- Search by quote number, customer, VIN, part.
- Filter by status.
- Assign seller staff.
- Open quote detail.

Quote statuses:

- Pending.
- In review.
- Priced.
- Sent.
- Accepted.
- Rejected.
- Expired.

### 6.4 Quote Detail Page

Sections:

- Customer details.
- Vehicle details.
- Requested parts.
- Uploaded images.
- Compatibility result.
- Internal pricing result.
- Seller notes.
- Send quote action.

### 6.5 Reports Page

Charts:

- Quotes by status.
- Quote conversion rate.
- Average quote response time.
- Most requested parts.
- Pricing confidence distribution.

---

## 7. API Client Structure

Create a central API client.

```ts
// src/lib/api.ts
export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    throw new Error('API request failed');
  }

  return response.json();
}
```

For file upload, do not set JSON content type manually.

```ts
export async function uploadPartImage(file: File) {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customer/part-image`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Image upload failed');
  }

  return response.json();
}
```

---

## 8. TanStack Query Usage

Use TanStack Query for API data.

Recommended query keys:

```txt
['vehicle', vin]
['compatibility', vin, partNumber]
['quotes']
['quote', quoteId]
['seller-quotes', filters]
['pricing-result', quoteItemId]
['dashboard-stats']
```

Example:

```ts
const { data, isLoading, error } = useQuery({
  queryKey: ['quote', quoteId],
  queryFn: () => getQuote(quoteId),
});
```

Use mutations for:

- VIN lookup submission.
- Compatibility check.
- Quote creation.
- Price lookup.
- Quote status update.
- Image upload.

---

## 9. Forms and Validation

Use React Hook Form + Zod.

Example VIN schema:

```ts
import { z } from 'zod';

export const vinLookupSchema = z.object({
  vin: z.string().min(8, 'VIN is required'),
  rego_number: z.string().optional(),
  country: z.string().default('AU'),
});
```

Example quote schema:

```ts
export const quoteRequestSchema = z.object({
  customer_name: z.string().min(2),
  customer_email: z.string().email(),
  customer_phone: z.string().min(6),
  part_description: z.string().min(2),
  quantity: z.number().min(1),
  message: z.string().optional(),
});
```

---

## 10. Auth and Role Protection

Recommended auth approach:

- Laravel Sanctum.
- HTTP-only cookies.
- CSRF protection.
- Backend verifies role and permissions.
- Frontend only hides/shows UI based on role.

Route protection:

```txt
/customer/*  -> customer or public flow
/seller/*    -> seller_staff, admin, super_admin
/admin/*     -> admin, super_admin
```

Frontend should never be the real security layer. Laravel must block unauthorized requests.

---

## 11. UI Components Needed

Core components:

```txt
Button
Input
Textarea
Select
Checkbox
Dialog
Toast
Table
Badge
Card
Tabs
Pagination
Skeleton Loader
File Uploader
Status Badge
Price Card
Vehicle Info Card
Quote Timeline
```

Project-specific components:

```txt
VinLookupForm
VehicleInfoCard
CompatibilityResultCard
QuoteRequestForm
PartImageUploader
PricingTierCard
QuoteStatusBadge
SellerQuoteTable
QuoteTimeline
StaffPermissionBadge
DashboardMetricCard
```

---

## 12. Frontend Data Types

### Vehicle

```ts
export type Vehicle = {
  id: number;
  vin?: string;
  rego_number?: string;
  make: string;
  model: string;
  year: number;
  engine?: string;
  transmission?: string;
  body_type?: string;
  variant?: string;
};
```

### Quote

```ts
export type Quote = {
  id: number;
  quote_number: string;
  status: 'pending' | 'in_review' | 'priced' | 'sent' | 'accepted' | 'rejected' | 'expired';
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  vehicle?: Vehicle;
  items: QuoteItem[];
  created_at: string;
};
```

### Pricing Result

```ts
export type PricingResult = {
  fast_sale_price: number;
  market_average_price: number;
  recommended_price: number;
  premium_price: number;
  confidence_score?: number;
  calculation_method: 'rule_based' | 'ai' | 'manual';
};
```

---

## 13. API Endpoints Frontend Will Consume

### Customer APIs

```txt
POST /customer/vin-lookup
POST /customer/compatibility-check
POST /customer/quotes
GET  /customer/quotes/:id
POST /customer/part-image
GET  /customer/part-image/:id/status
```

### Auth APIs

```txt
POST /auth/login
POST /auth/register
POST /auth/logout
GET  /auth/me
```

### Seller APIs

```txt
GET  /seller/dashboard
POST /seller/price-lookup
GET  /seller/quotes
GET  /seller/quotes/:id
PATCH /seller/quotes/:id
POST /seller/quotes/:id/send
GET  /seller/pricing-history
GET  /seller/reports
```

### Admin APIs

```txt
GET    /admin/staff
POST   /admin/staff
PATCH  /admin/staff/:id
DELETE /admin/staff/:id
GET    /admin/pricing-rules
POST   /admin/pricing-rules
PATCH  /admin/pricing-rules/:id
GET    /admin/audit-logs
```

---

## 14. Loading, Error, and Empty States

Every important page should handle:

```txt
Loading state
Validation error
API error
Empty result
Permission denied
Success confirmation
Retry option
```

Examples:

- VIN not found.
- Compatibility unknown.
- Quote not found.
- AI result pending.
- Image upload failed.
- Seller has no quotes yet.

---

## 15. MVP Scope for $600

For a $600 total project, do not build the full enterprise frontend.

Recommended frontend MVP:

```txt
1. Login page
2. Customer VIN lookup form
3. Compatibility checker form
4. Quote request form
5. Customer quote status page
6. Seller dashboard overview
7. Seller quote list
8. Seller quote detail page
9. Manual price lookup page
10. Basic pricing tier cards
```

Avoid in MVP:

```txt
Advanced analytics
Complex charts
Full staff permission UI
Advanced admin settings
Real-time notifications
Complex image AI result UI
Vector search UI
Payment screens
```

---

## 16. Development Phases

### Phase 1 - Foundation

- Next.js setup.
- TypeScript setup.
- Tailwind setup.
- shadcn/ui setup.
- Basic layout.
- API client.
- Auth pages.
- Route grouping.

### Phase 2 - Customer Portal

- VIN lookup page.
- Compatibility checker.
- Quote request page.
- Image upload component.
- Quote status page.

### Phase 3 - Seller Dashboard

- Seller dashboard layout.
- Dashboard metrics.
- Quote list.
- Quote detail.
- Manual price lookup.
- Pricing result cards.

### Phase 4 - Admin Features

- Staff management.
- Pricing rule management.
- Audit log page.
- Settings page.

### Phase 5 - Polishing

- Loading skeletons.
- Toast notifications.
- Mobile responsiveness.
- Better empty states.
- Error boundaries.
- Basic charts.

---

## 17. Final Frontend Rule

```txt
Frontend = screens, forms, dashboards, validation, upload, display
Laravel = business logic, database, security, pricing rules, API gateway
Python AI = image recognition, pricing prediction, vector similarity
```

The best approach is to keep the frontend simple and clean. Let Laravel make all serious decisions, and let the frontend only display what Laravel returns.
