# 🚀 Quick Start Testing Guide

## ✅ Step 1: Ensure Server is Running

Check if the development server is running in your terminal. You should see:

```
[Nest] Starting Nest application...
[Nest] Nest application successfully started
```

If not running, start it:
```bash
npm run start:dev
```

---

## ✅ Step 2: Access Swagger UI

1. Open your browser
2. Go to: **http://localhost:3000/api**
3. You should see the Swagger documentation with all endpoints

---

## ✅ Step 3: Quick Test Sequence

### Test 1: Create a Vehicle (Fleet Module)

**In Swagger UI:**
1. Find `POST /api/v1/fleet`
2. Click "Try it out"
3. Use this JSON:
```json
{
  "name": "Toyota Coaster",
  "plate_number": "UAH-001X",
  "seats": 14,
  "gasoline_type": "Diesel",
  "available": true
}
```
4. Click "Execute"
5. **Save the `id` from the response!**

**Expected:** Status 201, vehicle created

---

### Test 2: Get All Vehicles

**In Swagger UI:**
1. Find `GET /api/v1/fleet`
2. Click "Try it out"
3. Click "Execute"

**Expected:** Status 200, list with your vehicle

---

### Test 3: Create a Driver

**In Swagger UI:**
1. Find `POST /api/v1/drivers`
2. Click "Try it out"
3. Use this JSON:
```json
{
  "name": "John Doe",
  "phone": "+256700123456",
  "email": "john.doe@example.com",
  "date_joined": "2025-12-11"
}
```
4. Click "Execute"
5. **Save the `id` from the response!**

**Expected:** Status 201, driver created

---

### Test 4: Assign Vehicle to Driver

**In Swagger UI:**
1. Find `PATCH /api/v1/drivers/{id}/assign-vehicle/{vehicleId}`
2. Click "Try it out"
3. Enter:
   - `id`: Driver ID from Test 3
   - `vehicleId`: Vehicle ID from Test 1
4. Click "Execute"

**Expected:** Status 200, driver with vehicle details

---

### Test 5: Create a Service

**In Swagger UI:**
1. Find `POST /api/v1/services`
2. Click "Try it out"
3. Use this JSON:
```json
{
  "name": "Airport Transfer Service",
  "description": "Professional airport pickup and drop-off",
  "activities": [
    "Pick-up from location",
    "Safe transport",
    "Drop-off at destination",
    "Luggage handling"
  ]
}
```
4. Click "Execute"

**Expected:** Status 201, service created

---

### Test 6: Get All Services

**In Swagger UI:**
1. Find `GET /api/v1/services`
2. Click "Try it out"
3. Click "Execute"

**Expected:** Status 200, list with your service

---

## ✅ Step 4: Test Error Handling

### Test Duplicate Plate Number

**In Swagger UI:**
1. Try creating another vehicle with plate number "UAH-001X"
2. **Expected:** Status 406, error message about duplicate

### Test Missing Required Fields

**In Swagger UI:**
1. Try creating a vehicle with only `name` field
2. **Expected:** Status 400, validation errors

---

## ✅ Step 5: Test Relationships

### Get Driver with Vehicle Details

**In Swagger UI:**
1. Find `GET /api/v1/drivers/{id}`
2. Enter the driver ID from Test 3
3. Click "Execute"

**Expected:** Driver object with `vehicle` property containing full vehicle details

---

## 🎯 Alternative: Using cURL

If you prefer command line:

### Create Vehicle
```bash
curl -X POST http://localhost:3000/api/v1/fleet \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Toyota Coaster",
    "plate_number": "UAH-001X",
    "seats": 14,
    "gasoline_type": "Diesel",
    "available": true
  }'
```

### Get All Vehicles
```bash
curl http://localhost:3000/api/v1/fleet
```

### Create Driver
```bash
curl -X POST http://localhost:3000/api/v1/drivers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "phone": "+256700123456",
    "email": "john.doe@example.com",
    "date_joined": "2025-12-11"
  }'
```

---

## 🔍 Troubleshooting

### "Cannot connect to server"
- Check if server is running: `npm run start:dev`
- Check the port: Should be 3000

### "Database connection error"
- Ensure database is running
- Check `.env` file for correct DB_URL

### "404 Not Found"
- Verify URL: `http://localhost:3000/api/v1/...`
- Check module is imported in `app.module.ts`

### "Validation errors"
- Check all required fields are provided
- Verify data types match expectations
- Ensure arrays are not empty where required

---

## ✅ Success Checklist

After completing all tests, you should have:

- [x] Created at least one vehicle
- [x] Created at least one driver
- [x] Assigned a vehicle to a driver
- [x] Created at least one service
- [x] Verified relationships work
- [x] Tested error handling
- [x] Accessed Swagger documentation

---

## 📚 Next Steps

1. **Read full testing guide:** `TESTING_GUIDE.md`
2. **Use REST Client file:** `tests/api-tests.rest`
3. **Check module documentation:**
   - `src/modules/fleet/README.md`
   - `src/modules/driversdetails/README.md`
   - `src/modules/serviceoffered/README.md`

---

**Happy Testing! 🎉**
