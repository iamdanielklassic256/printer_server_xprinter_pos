# AutoDeco Centre Backend

This is the backend service for AutoDeco Centre, providing API endpoints for user management, authentication, and secure business logic.

## Features

### 1. Authentication & User Management (`/api/v1/users`)

The authentication module handles user registration, login, security, role management, and password management.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/auth/signup` | Register a new account. |
| **POST** | `/auth/login` | Authenticate using email and password to receive a JWT access token. |
| **POST** | `/auth/login-as-user` | **[Admin]** Impersonate another user (requires admin privileges). |
| **POST** | `/auth/resend-login-otp` | Resend the One-Time Password (OTP) for login verification. |
| **POST** | `/auth/verify-login-otp` | Verify the login OTP to complete authentication. |
| **POST** | `/auth/verify-email` | Verify email address using an OTP. |
| **POST** | `/auth/password-recovery/initiate` | Initiate password recovery by sending an OTP to the registered email. |
| **POST** | `/auth/password-recovery/verify-otp` | Verify validity of the password recovery OTP. |
| **POST** | `/auth/password-recovery/update-password` | Set a new password using a verified recovery token. |
| **POST** | `/auth/change-password` | **[Auth]** Change the password for the currently logged-in user. |

#### Key Flows

1.  **Registration**: 
    *   Admins create accounts for users.
    *   **System-Generated Password**: The system automatically generates a secure temporary password.
    *   **Email Notification**: The user accepts the temporary password via a "Login Credentials" email.
    *   **No User Password Input**: The signup API does NOT require a `password` field.
2.  **Login**: 
    *   Users log in using their email and the **temporary password** received via email.
    *   On successful login, users are authenticated.
3.  **Password Recovery**: Secure 3-step process (Initiate -> Verify OTP -> Update Password).

#### User Roles

The system supports multiple user roles for granular access control:
*   `root`: System super-admin.
*   `owner`: Business owner with full administrative powers.
*   `administrator`: Standard administrator.
*   `facilitator`: Operational staff.
*   `driver`: Vehicle operators.

### 2. Motorcycles Management (`/api/v1/motorcycles`)

The motorcycles module manages the inventory of vehicles, allowing for tracking of specifications, condition, and identification numbers.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new motorcycle record. |
| **GET** | `/` | Retrieve a paginated list of motorcycles. Supports filtering by brand, model, year, fuel type, condition, and search. |
| **GET** | `/:id` | Retrieve details of a specific motorcycle by ID. |
| **PATCH** | `/:id` | Update an existing motorcycle record. |
| **DELETE** | `/:id` | Delete a motorcycle record. |

#### Key Features

1.  **Detailed Specs**: Tracks brand, model, capacity, color, and year.
2.  **Identification**: Enforces unique constraints on Chassis Number and Engine Number.
3.  **Advanced Filtering**: Filter inventory by `fuelType` ('petrol', 'electric') or `condition` ('new', 'used').
4.  **Ownership History**: Detailed tracking of current and previous owners, conditionally stored for used motorcycles.
5.  **Pagination**: efficient data retrieval with customizable `page` and `limit`.

### 3. Spare Parts Management (`/api/v1/spare-parts`)

The spare parts module manages the inventory of components, tracking stock levels, pricing, and compatibility.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new spare part record. |
| **GET** | `/` | Retrieve a paginated list of spare parts. Supports filtering by category, low stock status, and search. |
| **GET** | `/low-stock` | Retrieve all items currently below their reorder level. |
| **GET** | `/:id` | Retrieve details of a specific spare part. |
| **PATCH** | `/:id` | Update spare part details (stock, price, etc.). |
| **DELETE** | `/:id` | Remove a spare part from the inventory. |

#### Key Features

1.  **Inventory Tracking**: Monitor `buying_price`, `selling_price`, and `quantity_in_stock`.
2.  **Compatibility**: Track `compatible_models` for each part to ensure correct fitment.
3.  **Low-Stock Alerts**: Automated detection of items falling below the `reorder_level`.
4.  **Advanced Filtering**: Filter by category or search through part names and compatibility notes.
5.  **Pagination**: Optimized listing with `page` and `limit` support.

### 4. Suppliers Management (`/api/v1/suppliers`)

The suppliers module manages the database of vendors and service providers, tracking contact information and provided components.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new supplier record. |
| **GET** | `/` | Retrieve a paginated list of suppliers. Supports search. |
| **GET** | `/:id` | Retrieve details of a specific supplier, including their associated spare parts. |
| **PATCH** | `/:id` | Update supplier contact information. |
| **DELETE** | `/:id` | Remove a supplier from the database. |

#### Key Features

1.  **Contact Management**: Track `supplier_name`, `contact_person`, `phone`, and `email`.
2.  **Relational Inventory**: Automatically links suppliers to the parts they provide in the Spare Parts module.
3.  **Search**: Quick lookup by name, contact person, or contact details.
4.  **Pagination**: Optimized listing with `page` and `limit` support.

### 5. Mechanics Management (`/api/v1/mechanics`)

The mechanics module manages the database of technical staff, tracking their skills, employment status, and job assignments.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new mechanic record. |
| **GET** | `/` | Retrieve a paginated list of mechanics. Supports search. |
| **GET** | `/:id` | Retrieve details of a specific mechanic, including their service history. |
| **PATCH** | `/:id` | Update mechanic profile or status. |
| **DELETE** | `/:id` | Remove a mechanic from the system. |

#### Key Features

1.  **Skill Tracking**: Manage `specializations` and `experienceYears`.
2.  **Employment Status**: Track `employmentType` and `status` (Active, Inactive, etc.).
3.  **Commission System**: Support for `commissionType` (Percentage/Fixed) and values.
4.  **User Linkage**: Optional linkage to a system `User` for portal access.

### 6. Service Jobs Management (`/api/v1/service-jobs`)

The service jobs module is the core operational module for managing repairs and maintenance tasks.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new service job. |
| **GET** | `/` | Retrieve a paginated list of service jobs. Supports filtering by status and search. |
| **GET** | `/:id` | Retrieve full details of a job, including assigned mechanic, parts used, and payments. |
| **PATCH** | `/:id` | Update job status, costs, or assignments. |
| **DELETE** | `/:id` | Remove a service job record. |

#### Key Features

1.  **Job Tracking**: Manage lifecycle from `PENDING` to `COMPLETED`.
2.  **Cost Management**: Track `laborCost`, `partsCost`, and applying `discount`.
3.  **Mileage tracking**: Monitor `currentMileage` and schedule `nextServiceDate`.
4.  **Resource Allocation**: Assign specific `Mechanic` and `Motorcycle` (or plate number) to jobs.
5.  **Relational Integration**: Connects to Customers, Mechanics, Motorcycles, Spare Parts, and Payments.

### 7. Customers Management (`/api/v1/customers`)

The customers module stores and manages information about motorcycle owners and service clients.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Register a new customer. |
| **GET** | `/` | Retrieve a paginated list of customers. Supports search by name, phone, or email. |
| **GET** | `/:id` | Retrieve customer profile and their full service history. |
| **PATCH** | `/:id` | Update customer contact details. |
| **DELETE** | `/:id` | Remove a customer record. |

#### Key Features

1.  **Service History**: Linkage to all `ServiceJobs` associated with the customer.
2.  **Contact Management**: Track names, unique phones, and unique emails.
3.  **Search**: optimized for finding customers by any contact detail.

### 8. Sales Management (`/api/v1/sales`)

The sales module manages all motorcycle and spare part sales transactions, including automatic customer creation and financial tracking.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/` | Create a new sale. Automatically generates sale number and updates account balance. |
| **GET** | `/` | Retrieve a paginated list of sales. Supports search by sale number, customer, or item. |
| **GET** | `/:id` | Retrieve full details of a sale, including customer, item, and payment info. |
| **PATCH** | `/:id` | Update sale details (payment status, amount, etc.). |
| **DELETE** | `/:id` | Remove a sale record. |

#### Key Features

1.  **Auto-Generated Sale Numbers**: Format `SALE-YYYY-MM-###` (e.g., `SALE-2025-12-001`).
2.  **Flexible Item Sales**: Sell either motorcycles or spare parts (or both).
3.  **Smart Customer Handling**: 
    *   Accepts existing customer ID.
    *   Creates new customer on-the-fly if details provided.
    *   Automatically links to existing customer if phone/email matches.
4.  **Payment Tracking**: Supports `PAID`, `UNPAID`, and `PARTIAL` payment statuses.
5.  **Salesperson Attribution**: Links each sale to the user who processed it.
6.  **Financial Integration**: Automatically updates the main account balance on successful sale.
7.  **Validation**: Ensures all referenced entities (motorcycle, spare part, customer, salesperson) exist before creating sale.

#### Sale Creation Flow

1.  **Validate Items**: Check if motorcycle/spare part IDs are valid.
2.  **Validate Salesperson**: Ensure the `soldById` user exists.
3.  **Handle Customer**:
    *   If `customerId` provided → use it.
    *   If customer details provided → check if phone/email exists.
    *   If exists → use existing customer.
    *   If not → create new customer.
4.  **Generate Sale Number**: Auto-increment based on current month.
5.  **Create Sale**: Save transaction with all validated data.
6.  **Update Account**: Add sale amount to company income and balance.

### 9. Accounts Management (`/api/v1/accounts`)

The accounts module tracks the company's financial status, including total income, expenses, and current balance.

#### Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | Retrieve all account records. |
| **GET** | `/main` | Get the main company account with full financial summary. |
| **GET** | `/balance` | Get the current account balance. |

#### Key Features

1.  **Centralized Financial Tracking**: Single source of truth for company finances.
2.  **Auto-Initialization**: Main account is automatically created if it doesn't exist.
3.  **Income Tracking**: Automatically updated when sales are created.
4.  **Expense Tracking**: Ready for integration with purchase/expense modules.
5.  **Real-Time Balance**: Current balance = Total Income - Total Expenses.

#### Account Structure

```typescript
{
  id: string;
  name: string;              // "Main Company Account"
  balance: number;           // Current balance
  totalIncome: number;       // Cumulative income from all sales
  totalExpenses: number;     // Cumulative expenses
  createdAt: Date;
  updatedAt: Date;
}
```

#### Integration with Sales

When a sale is successfully created:
1.  The sale amount is added to `totalIncome`.
2.  The account `balance` is increased by the sale amount.
3.  All changes are logged and timestamped.

