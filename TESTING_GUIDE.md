# 🧪 Complete Testing Guide

## Prerequisites

Before testing, ensure:
1. ✅ Database is running and accessible
2. ✅ Environment variables are configured in `.env`
3. ✅ Database migrations have been run
4. ✅ Development server is running

---

## Step 1: Start the Development Server

```bash
# In the project root directory
npm run start:dev
```

**Expected Output:**
```
[Nest] Starting Nest application...
[Nest] AppModule dependencies initialized
[Nest] Nest application successfully started
[Nest] Application is running on: http://localhost:3000
```

**Common Issues:**
- **Database connection error**: Check your `.env` file for correct DB_URL
- **Port already in use**: Stop other services on port 3000 or change the port
- **Module import errors**: Run `npm run build` first to check for compilation errors

---

## Step 2: Access Swagger Documentation

Once the server is running:

1. Open your browser
2. Navigate to: **`http://localhost:3000/api`**
3. You should see the Swagger UI with all API endpoints

**What to look for:**
- ✅ `api/v1/fleet` - Fleet endpoints
- ✅ `api/v1/drivers` - Drivers endpoints
- ✅ `api/v1/services` - Services endpoints

---

## Step 3: Test Each Module

### 🚗 **Testing Fleet Module**

#### Test 1: Create a Vehicle
**Endpoint:** `POST /api/v1/fleet`

**Request Body:**
```json
{
  "name": "Toyota Coaster",
  "plate_number": "UAH-001X",
  "seats": 14,
  "gasoline_type": "Diesel",
  "available": true
}
```

**Expected Response:** `201 Created`
```json
{
  "id": "uuid-here",
  "name": "Toyota Coaster",
  "plate_number": "UAH-001X",
  "seats": 14,
  "gasoline_type": "Diesel",
  "available": true,
  "createdAt": "2025-12-11T14:00:00.000Z",
  "updatedAt": "2025-12-11T14:00:00.000Z"
}
```

**Save the `id` for next tests!**

#### Test 2: Get All Vehicles
**Endpoint:** `GET /api/v1/fleet`

**Expected Response:** `200 OK`
```json
{
  "data": [
    {
      "id": "uuid-here",
      "name": "Toyota Coaster",
      "plate_number": "UAH-001X",
      ...
    }
  ],
  "meta": {
    "count": 1,
    "offset": 0,
    "limit": 1000
  }
}
```

#### Test 3: Get Single Vehicle
**Endpoint:** `GET /api/v1/fleet/{id}`

Replace `{id}` with the ID from Test 1

**Expected Response:** `200 OK` with vehicle details

#### Test 4: Update Vehicle
**Endpoint:** `PATCH /api/v1/fleet/{id}`

**Request Body:**
```json
{
  "available": false
}
```

**Expected Response:** `200 OK` with updated vehicle

#### Test 5: Search Vehicles
**Endpoint:** `GET /api/v1/fleet?searchQuery=Toyota`

**Expected Response:** `200 OK` with matching vehicles

#### Test 6: Filter by Availability
**Endpoint:** `GET /api/v1/fleet?available=true`

**Expected Response:** `200 OK` with available vehicles only

---

### 👨‍✈️ **Testing Drivers Module**

#### Test 1: Create a Driver
**Endpoint:** `POST /api/v1/drivers`

**Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+256700123456",
  "email": "john.doe@example.com",
  "date_joined": "2025-12-11"
}
```

**Expected Response:** `201 Created`
```json
{
  "id": "driver-uuid-here",
  "name": "John Doe",
  "phone": "+256700123456",
  "email": "john.doe@example.com",
  "vehicleId": null,
  "vehicle": null,
  "trips": [],
  "date_joined": "2025-12-11",
  "createdAt": "2025-12-11T14:00:00.000Z",
  "updatedAt": "2025-12-11T14:00:00.000Z"
}
```

**Save the driver `id`!**

#### Test 2: Assign Vehicle to Driver
**Endpoint:** `PATCH /api/v1/drivers/{driver-id}/assign-vehicle/{vehicle-id}`

Use the driver ID from Test 1 and vehicle ID from Fleet Test 1

**Expected Response:** `200 OK`
```json
{
  "id": "driver-uuid-here",
  "name": "John Doe",
  "vehicleId": "vehicle-uuid-here",
  "vehicle": {
    "id": "vehicle-uuid-here",
    "name": "Toyota Coaster",
    "plate_number": "UAH-001X",
    ...
  },
  ...
}
```

#### Test 3: Add Trip to Driver
**Endpoint:** `POST /api/v1/drivers/{driver-id}/trips`

**Request Body:**
```json
{
  "tripId": "trip-001",
  "date": "2025-12-11T08:00:00Z",
  "route": "Kampala to Entebbe",
  "distance": 35,
  "passengers": 12,
  "status": "completed"
}
```

**Expected Response:** `200 OK` with trip added to trips array

#### Test 4: Get All Drivers
**Endpoint:** `GET /api/v1/drivers`

**Expected Response:** `200 OK` with list of drivers and their vehicles

#### Test 5: Filter Drivers by Vehicle
**Endpoint:** `GET /api/v1/drivers?vehicleId={vehicle-id}`

**Expected Response:** `200 OK` with drivers assigned to that vehicle

#### Test 6: Unassign Vehicle
**Endpoint:** `PATCH /api/v1/drivers/{driver-id}/unassign-vehicle`

**Expected Response:** `200 OK` with vehicleId set to null

---

### 🎯 **Testing Services Module**

#### Test 1: Create a Service
**Endpoint:** `POST /api/v1/services`

**Request Body:**
```json
{
  "name": "Airport Transfer Service",
  "description": "Professional airport pickup and drop-off service",
  "activities": [
    "Pick-up from location",
    "Safe transport",
    "Drop-off at destination",
    "Luggage handling"
  ]
}
```

**Expected Response:** `201 Created`
```json
{
  "id": "service-uuid-here",
  "name": "Airport Transfer Service",
  "description": "Professional airport pickup and drop-off service",
  "activities": [
    "Pick-up from location",
    "Safe transport",
    "Drop-off at destination",
    "Luggage handling"
  ],
  "createdAt": "2025-12-11T14:00:00.000Z",
  "updatedAt": "2025-12-11T14:00:00.000Z"
}
```

**Save the service `id`!**

#### Test 2: Get All Services
**Endpoint:** `GET /api/v1/services`

**Expected Response:** `200 OK` with list of services

#### Test 3: Add Activity to Service
**Endpoint:** `POST /api/v1/services/{service-id}/activities`

**Request Body:**
```json
{
  "activity": "Real-time GPS tracking"
}
```

**Expected Response:** `200 OK` with new activity added

#### Test 4: Search Services
**Endpoint:** `GET /api/v1/services?searchQuery=airport`

**Expected Response:** `200 OK` with matching services

#### Test 5: Update Service
**Endpoint:** `PATCH /api/v1/services/{service-id}`

**Request Body:**
```json
{
  "description": "Premium airport transfer with luxury vehicles"
}
```

**Expected Response:** `200 OK` with updated service

#### Test 6: Remove Activity
**Endpoint:** `DELETE /api/v1/services/{service-id}/activities/Real-time%20GPS%20tracking`

**Expected Response:** `200 OK` with activity removed

---

## Step 4: Test Error Handling

### Test Duplicate Entries

#### Duplicate Vehicle Plate Number
**Endpoint:** `POST /api/v1/fleet`

Try creating a vehicle with the same plate number as Test 1

**Expected Response:** `406 Not Acceptable`
```json
{
  "statusCode": 406,
  "message": "Fleet vehicle with plate number UAH-001X already exists"
}
```

#### Duplicate Driver Email
**Endpoint:** `POST /api/v1/drivers`

Try creating a driver with the same email

**Expected Response:** `406 Not Acceptable`

#### Duplicate Service Name
**Endpoint:** `POST /api/v1/services`

Try creating a service with the same name

**Expected Response:** `406 Not Acceptable`

### Test Invalid Data

#### Invalid Vehicle ID Assignment
**Endpoint:** `PATCH /api/v1/drivers/{driver-id}/assign-vehicle/invalid-uuid`

**Expected Response:** `400 Bad Request`

#### Missing Required Fields
**Endpoint:** `POST /api/v1/fleet`

**Request Body:**
```json
{
  "name": "Test Vehicle"
}
```

**Expected Response:** `400 Bad Request` with validation errors

---

## Step 5: Test Relationships

### Test Driver-Vehicle Relationship

1. **Create a vehicle** (if not already created)
2. **Create a driver** (if not already created)
3. **Assign vehicle to driver**
4. **Get driver details** - should include vehicle information
5. **Get all drivers with vehicles** - verify relationship is loaded

**Endpoint:** `GET /api/v1/drivers/{driver-id}`

**Expected Response:**
```json
{
  "id": "driver-uuid",
  "name": "John Doe",
  "vehicleId": "vehicle-uuid",
  "vehicle": {
    "id": "vehicle-uuid",
    "name": "Toyota Coaster",
    "plate_number": "UAH-001X",
    "seats": 14,
    "gasoline_type": "Diesel",
    "available": true
  },
  ...
}
```

---

## Step 6: Performance Testing

### Test Pagination

**Endpoint:** `GET /api/v1/fleet?offset=0&limit=5`

Create multiple vehicles and test pagination

### Test Sorting

**Endpoint:** `GET /api/v1/services?sortField=name&sortOrder=asc`

Verify services are sorted alphabetically

---

## Using Postman/Thunder Client

### Import Collection

Create a new collection with these requests:

1. **Fleet - Create**
2. **Fleet - Get All**
3. **Fleet - Get One**
4. **Fleet - Update**
5. **Fleet - Delete**
6. **Drivers - Create**
7. **Drivers - Assign Vehicle**
8. **Drivers - Add Trip**
9. **Services - Create**
10. **Services - Add Activity**

### Environment Variables

Set these variables:
- `baseUrl`: `http://localhost:3000`
- `vehicleId`: (save from create response)
- `driverId`: (save from create response)
- `serviceId`: (save from create response)

---

## Troubleshooting

### Server Won't Start

**Check:**
1. Database is running
2. `.env` file has correct DB_URL
3. No compilation errors: `npm run build`
4. Port 3000 is available

### Database Errors

**Solution:**
```bash
# Run migrations
npm run migration:run

# If migrations don't exist, generate them
npm run migration:generate -- -n CreateAllTables
```

### 404 Not Found

**Check:**
1. Server is running
2. Using correct URL: `http://localhost:3000/api/v1/...`
3. Module is imported in `app.module.ts`

### Validation Errors

**Check:**
1. All required fields are provided
2. Data types match (string, number, boolean)
3. Email format is valid
4. Arrays are not empty where required

---

## Success Criteria

✅ All endpoints return expected status codes  
✅ Data is persisted in database  
✅ Relationships work correctly  
✅ Validation errors are handled properly  
✅ Search and filtering work  
✅ Pagination works  
✅ Swagger documentation is accessible  

---

## Next Steps After Testing

1. ✅ Add authentication/authorization
2. ✅ Set up production database
3. ✅ Configure CORS for frontend
4. ✅ Add rate limiting
5. ✅ Set up logging
6. ✅ Deploy to production

---

**Happy Testing! 🧪**
