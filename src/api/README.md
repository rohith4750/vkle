# API Documentation

This folder contains all the API-related code for the Electrical Shop Management System frontend.

## 📁 Structure

```
src/api/
├── api.tsx                    # Base API configuration with axios
├── apiUrl.tsx                 # API endpoints configuration
├── types.ts                   # TypeScript interfaces and types
├── permissions.ts             # Role-based access control
├── index.ts                   # Main exports
├── services/                  # API service functions
│   ├── authService.ts
│   ├── dashboardService.tsx
│   ├── customerService.ts
│   ├── stockService.ts
│   ├── billService.ts
│   ├── paymentService.ts
│   └── reportsService.ts
├── hooks/                     # React Query hooks
│   ├── useApi.ts
│   ├── useAuth.ts
│   ├── useDashboard.ts
│   ├── useCustomers.ts
│   ├── useStock.ts
│   ├── useBills.ts
│   ├── usePayments.ts
│   └── useReports.ts
├── utils/                     # Utility functions
│   └── errorHandler.ts
└── providers/                 # React providers
    └── QueryProvider.tsx
```

## 🚀 Features

### ✅ Complete API Implementation
- **Authentication**: Login, logout, profile management
- **Dashboard**: Summary, performance metrics, analytics
- **Customers**: CRUD operations, search, statistics
- **Stock/Products**: Inventory management, categories, movements
- **Bills**: Quick bills, normal bills, printing, email
- **Payments**: Payment processing, refunds, methods
- **Reports**: Sales, customer, inventory, payment reports

### ✅ TypeScript Support
- Full type safety with comprehensive interfaces
- Request/response type definitions
- Error handling with typed errors

### ✅ React Query Integration
- Optimized caching and background updates
- Automatic retry logic
- Loading and error states
- Pagination support
- Infinite queries for large datasets

### ✅ Error Handling
- Global error interceptors
- Network error handling
- Authentication error handling
- Retry mechanisms
- User-friendly error messages

### ✅ Role-Based Access Control
- Permission-based component rendering
- Role-based API access
- Security utilities

## 🔧 Usage Examples

### Basic API Call
```typescript
import { useCustomers } from './api/hooks/useCustomers';

const CustomersPage = () => {
  const { data, isLoading, error } = useCustomers({
    page: 1,
    limit: 10,
    search: 'john'
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data?.customers.map(customer => (
        <div key={customer.id}>{customer.name}</div>
      ))}
    </div>
  );
};
```

### Mutation with Optimistic Updates
```typescript
import { useCreateCustomer } from './api/hooks/useCustomers';

const CreateCustomerForm = () => {
  const createCustomer = useCreateCustomer();

  const handleSubmit = (data) => {
    createCustomer.mutate(data, {
      onSuccess: () => {
        // Handle success
        message.success('Customer created successfully');
      },
      onError: (error) => {
        // Handle error
        message.error(error.message);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  );
};
```

### Permission-Based Rendering
```typescript
import { PermissionGate, PERMISSIONS } from './api';

const CustomerActions = () => {
  return (
    <div>
      <PermissionGate permission={PERMISSIONS.CREATE_CUSTOMER}>
        <Button>Add Customer</Button>
      </PermissionGate>
      
      <PermissionGate permission={PERMISSIONS.DELETE_CUSTOMER}>
        <Button danger>Delete</Button>
      </PermissionGate>
    </div>
  );
};
```

## 🔐 Authentication

The API automatically handles authentication tokens:
- Tokens are stored in localStorage
- Automatic token refresh
- Automatic logout on token expiration
- Request/response interceptors

## 📊 Caching Strategy

- **Dashboard data**: 5 minutes
- **User data**: 5 minutes
- **Static data**: 30 minutes
- **Search results**: 5 minutes
- **Reports**: 10-15 minutes

## 🛠️ Configuration

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:3000/api
```

### Query Client Configuration
- Retry failed requests (except 4xx errors)
- Exponential backoff for retries
- Background refetching
- Window focus refetching disabled

## 📝 API Endpoints

All endpoints are configured in `apiUrl.tsx`:
- Authentication: `/auth/*`
- Dashboard: `/dashboard/*`
- Customers: `/customers/*`
- Stock: `/stock/*`
- Bills: `/bills/*`
- Payments: `/payments/*`
- Reports: `/reports/*`

## 🎯 Best Practices

1. **Use hooks for data fetching** - Don't call services directly in components
2. **Handle loading and error states** - Always provide user feedback
3. **Use optimistic updates** - For better UX
4. **Implement proper error boundaries** - Catch and handle errors gracefully
5. **Use permissions** - Secure your components and API calls
6. **Cache appropriately** - Balance between fresh data and performance

## 🔄 Data Flow

1. Component calls hook
2. Hook calls service function
3. Service makes API request
4. Response is cached by React Query
5. Component re-renders with new data
6. Background updates keep data fresh

This API structure provides a solid foundation for building a robust, scalable, and maintainable frontend application!
