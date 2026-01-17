# API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-domain.com/api
```

## Authentication
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure_password123",
  "location": {
    "latitude": -17.8252,
    "longitude": 31.0335,
    "city": "Harare",
    "country": "Zimbabwe"
  }
}
```

Response (201 Created):
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "location": { ... },
    "preferences": {
      "interests": [],
      "maxDistance": 50,
      "notificationFrequency": "weekly",
      "sendEmailNotifications": true
    },
    "savedEvents": [],
    "isEmailVerified": false,
    "createdAt": "2026-01-15T10:30:00Z"
  }
}
```

---

### Login
**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "secure_password123"
}
```

Response (200 OK):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { ... }
}
```

---

### Get Current User
**GET** `/auth/me`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Response (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "location": { ... },
  "preferences": { ... },
  "savedEvents": ["event_id_1", "event_id_2"],
  "isEmailVerified": false,
  "createdAt": "2026-01-15T10:30:00Z"
}
```

---

### Update Profile
**PUT** `/auth/profile`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

Request:
```json
{
  "name": "Jane Doe",
  "location": {
    "latitude": -17.8252,
    "longitude": 31.0335,
    "city": "Harare",
    "country": "Zimbabwe"
  }
}
```

Response (200 OK):
```json
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

### Update Preferences
**PUT** `/auth/preferences`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

Request:
```json
{
  "interests": ["tech", "hackathon", "startup"],
  "maxDistance": 50,
  "notificationFrequency": "daily",
  "sendEmailNotifications": true
}
```

Response (200 OK):
```json
{
  "message": "Preferences updated successfully",
  "user": { ... }
}
```

Valid interests:
- `tech`
- `ai`
- `startup`
- `fashion`
- `design`
- `business`
- `ted`
- `hackathon`
- `networking`
- `innovation`

---

## Event Endpoints

### List Events
**GET** `/events`

Query Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `tags` | string | Comma-separated tags (e.g., "tech,startup") |
| `search` | string | Search keyword |
| `latitude` | number | User latitude (for distance filtering) |
| `longitude` | number | User longitude (for distance filtering) |
| `maxDistance` | number | Maximum distance in km (default: 50) |
| `page` | number | Page number (default: 1) |
| `limit` | number | Events per page (default: 20, max: 100) |

Example Request:
```
GET /events?tags=tech&latitude=-17.8&longitude=31.0&maxDistance=50&page=1&limit=20
```

Response (200 OK):
```json
{
  "events": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Tech Hackathon 2026",
      "description": "Annual hackathon...",
      "date": "2026-02-15T09:00:00Z",
      "time": "9:00 AM",
      "venue": "Econet Headquarters",
      "location": {
        "type": "Point",
        "coordinates": [31.0335, -17.8252]
      },
      "tags": ["tech", "hackathon", "innovation"],
      "attendees": 250,
      "imageUrl": "https://example.com/image.jpg",
      "source": "manual",
      "isActive": true,
      "isFeatured": true,
      "createdAt": "2026-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 45,
    "page": 1,
    "limit": 20,
    "pages": 3
  }
}
```

---

### Get Single Event
**GET** `/events/:id`

Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Event ID |

Response (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Tech Hackathon 2026",
  "description": "Annual hackathon...",
  "date": "2026-02-15T09:00:00Z",
  "endDate": "2026-02-16T17:00:00Z",
  "time": "9:00 AM",
  "venue": "Econet Headquarters",
  "address": "Harare, Zimbabwe",
  "location": { ... },
  "tags": ["tech", "hackathon"],
  "attendees": 250,
  "imageUrl": "https://example.com/image.jpg",
  "source": "eventbrite",
  "externalUrl": "https://eventbrite.com/e/...",
  "ticketUrl": "https://eventbrite.com/e/.../tickets",
  "price": {
    "min": 0,
    "max": 50,
    "currency": "ZWL"
  },
  "organizer": {
    "name": "Econet",
    "email": "events@econet.co.zw",
    "phone": "+263123456789"
  },
  "capacity": 500,
  "registeredAttendees": 250,
  "category": "Hackathon",
  "isActive": true,
  "createdAt": "2026-01-15T10:30:00Z"
}
```

---

### Get Recommended Events
**GET** `/events/recommended`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Query Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `latitude` | number | Override user latitude |
| `longitude` | number | Override user longitude |
| `limit` | number | Number of recommendations (default: 10) |

Response (200 OK):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "AI Workshop",
    "description": "Learn AI & ML...",
    "date": "2026-02-20T14:00:00Z",
    "venue": "Innovation Hub",
    "tags": ["ai", "tech"],
    ...
  }
]
```

---

### Save Event
**POST** `/events/:eventId/save`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `eventId` | string | Event ID to save |

Response (200 OK):
```json
{
  "message": "Event saved successfully"
}
```

---

### Unsave Event
**DELETE** `/events/:eventId/save`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `eventId` | string | Event ID to unsave |

Response (200 OK):
```json
{
  "message": "Event removed from saved"
}
```

---

### Get Saved Events
**GET** `/events/user/saved`

Headers:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Query Parameters:
| Parameter | Type | Description |
|-----------|------|-------------|
| `page` | number | Page number (default: 1) |
| `limit` | number | Events per page (default: 20) |

Response (200 OK):
```json
{
  "events": [ ... ],
  "pagination": {
    "total": 15,
    "page": 1,
    "limit": 20,
    "pages": 1
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "message": "No token provided"
}
```

### 404 Not Found
```json
{
  "message": "Event not found"
}
```

### 409 Conflict
```json
{
  "message": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error",
  "error": { ... }
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Missing/invalid token |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error |

---

## Rate Limiting

API is rate limited to **100 requests per 15 minutes per IP address**.

Response headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705320600
```

---

## Examples

### Register and Login Flow
```bash
# 1. Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'

# Response includes token, save it
TOKEN="eyJhbGciOiJIUzI1NiIs..."

# 2. Get current user
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/auth/me

# 3. Update preferences
curl -X PUT \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "interests": ["tech", "hackathon"],
    "maxDistance": 50,
    "notificationFrequency": "daily"
  }' \
  http://localhost:5000/api/auth/preferences

# 4. Get recommended events
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/events/recommended

# 5. Get all tech events
curl "http://localhost:5000/api/events?tags=tech"

# 6. Save an event
curl -X POST \
  -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/events/EVENT_ID/save

# 7. Get saved events
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/events/user/saved
```

---

## Best Practices

1. **Store token securely**
   - Use httpOnly cookies if possible
   - Or localStorage for SPAs

2. **Refresh tokens** (future feature)
   - Implement token refresh endpoint
   - Use short-lived access tokens

3. **Handle errors gracefully**
   - Check response status codes
   - Display user-friendly error messages

4. **Implement pagination**
   - Don't fetch all events at once
   - Use page parameter

5. **Cache responses**
   - Cache event list locally
   - Refresh on user action

6. **Validate input**
   - Client-side validation for UX
   - Server validates all data

7. **Use appropriate HTTP methods**
   - GET for fetching
   - POST for creating
   - PUT for updating
   - DELETE for removing

---

## Testing with Postman

1. Create collection "Event Discovery API"
2. Add requests for each endpoint
3. In Authorization tab:
   - Type: Bearer Token
   - Token: {{token}}
4. Use Tests tab for assertions
5. Share collection with team

---

## Webhook Support (Future)

Once implemented, events like "event_created" or "user_registered" will trigger webhooks to configured URLs.

---

## API Versioning (Future)

Current version: v1
Future: `/api/v2/...`

---

**API Documentation v1.0**  
Last Updated: January 2026
