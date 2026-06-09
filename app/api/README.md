# API Routes — Future Phases

Bu dizin ilerleyen aşamalarda eklenecek API route'ları için ayrılmıştır.

## Planned Routes

### Phase 2 — Analytics
- `POST /api/track` — Sayfa görüntüleme ve kullanıcı kaynak takibi
  - Body: `{ path, referrer, country }`
  - DB: `PageView` model (schema.prisma'da yorum satırında mevcut)

### Phase 2 — Newsletter
- `POST /api/subscribe` — Bülten aboneliği
  - Body: `{ email }`
  - DB: `Subscriber` model (schema.prisma'da yorum satırında mevcut)
  - Email provider: Resend / SendGrid / AWS SES

### Phase 3 — Admin
- `POST /api/auth/[...nextauth]` — NextAuth.js authentication
- `GET/POST /api/admin/portfolio` — Portfolyo içerik yönetimi
- `GET/POST /api/admin/events` — Etkinlik yönetimi
- `GET/POST /api/admin/press` — Basın yönetimi
