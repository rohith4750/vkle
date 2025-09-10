// API Types and Interfaces

// Base Response Interface
export interface ApiResponse<T = any> {
  message: string;
  data?: T;
  success: boolean;
}

// Pagination Interface
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

// User Interface
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'worker';
  permissions: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Authentication Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

// Dashboard Types
export interface DashboardSummary {
  today: {
    sales: number;
    count: number;
  };
  month: {
    sales: number;
    count: number;
  };
  year: {
    sales: number;
    count: number;
  };
  pendingPayments: {
    amount: number;
    count: number;
  };
  lowStockProducts: number;
  totalProducts: number;
  totalCustomers: number;
}

export interface PerformanceMetrics {
  revenueGrowth: {
    percentage: number;
    currentMonth: number;
    previousMonth: number;
    period: string;
  };
  inventoryTurnover: {
    days: number;
    inventoryValue: number;
    costOfGoodsSold30Days: number;
    dailyCOGS: number;
  };
}

export interface DashboardSummaryResponse {
  summary: DashboardSummary;
}

export interface PerformanceMetricsResponse {
  performance: PerformanceMetrics;
}

export interface ComprehensiveDashboardResponse {
  summary: DashboardSummary;
  performance: PerformanceMetrics;
}

// Customer Types
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  gstin?: string;
  type: 'cash' | 'credit';
  currentBalance: number;
  totalPurchases: number;
  lastPurchaseDate?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: 'cash' | 'credit';
  sortBy?: 'name' | 'createdAt' | 'lastPurchase';
  sortOrder?: 'asc' | 'desc';
}

export interface CustomersResponse {
  customers: Customer[];
  pagination: Pagination;
}

export interface CreateCustomerRequest {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  gstin?: string;
  type: 'cash' | 'credit';
}

export interface CreateCustomerResponse {
  message: string;
  customer: Customer;
}

export interface UpdateCustomerRequest {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  gstin?: string;
  type?: 'cash' | 'credit';
}

export interface UpdateCustomerResponse {
  message: string;
  customer: Customer;
}

// Stock/Product Types
export interface StockItem {
  id: string;
  name: string;
  description?: string;
  sku: string;
  categoryId: string;
  costPrice: number;
  sellingPrice: number;
  mrp: number;
  unit: string;
  brand?: string;
  model?: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  isGstApplicable: boolean;
  gstRate: number;
  hsnCode?: string;
  cessRate?: number;
  isActive: boolean;
  category: {
    id: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface StockQueryParams {
  page?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  lowStock?: boolean;
}

export interface StockResponse {
  stockItems: StockItem[];
  pagination: Pagination;
}

export interface CreateStockItemRequest {
  name: string;
  description?: string;
  sku: string;
  categoryId: string;
  costPrice: number;
  sellingPrice: number;
  mrp: number;
  unit: string;
  brand?: string;
  model?: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  isGstApplicable: boolean;
  gstRate: number;
  hsnCode?: string;
  cessRate?: number;
}

export interface CreateStockItemResponse {
  message: string;
  stockItem: StockItem;
}

export interface UpdateStockItemRequest {
  name?: string;
  description?: string;
  sku?: string;
  categoryId?: string;
  costPrice?: number;
  sellingPrice?: number;
  mrp?: number;
  unit?: string;
  brand?: string;
  model?: string;
  currentStock?: number;
  minimumStock?: number;
  maximumStock?: number;
  isGstApplicable?: boolean;
  gstRate?: number;
  hsnCode?: string;
  cessRate?: number;
  isActive?: boolean;
}

export interface UpdateStockItemResponse {
  message: string;
  stockItem: StockItem;
}

// Bill Types
export interface BillItem {
  id: string;
  stockItemId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  stockItem: StockItem;
}

export interface Bill {
  id: string;
  billNumber: string;
  customerId: string;
  type: 'quick_bill' | 'normal_bill';
  totalAmount: number;
  paidAmount: number;
  balanceAmount: number;
  status: string;
  paymentStatus: string;
  paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'credit';
  billDate: string;
  dueDate?: string;
  notes?: string;
  terms?: string;
  discountPercentage?: number;
  customer: Customer;
  items: BillItem[];
  createdAt: string;
  updatedAt: string;
}

export interface BillQueryParams {
  page?: number;
  limit?: number;
  customerId?: string;
  status?: string;
  paymentMode?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
}

export interface BillsResponse {
  bills: Bill[];
  pagination: Pagination;
}

export interface QuickBillItem {
  stockItemId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateQuickBillRequest {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress?: string;
  items: QuickBillItem[];
  paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'credit';
  discountPercentage?: number;
  dueDate?: string;
  notes?: string;
}

export interface CreateQuickBillResponse {
  message: string;
  bill: Bill;
}

export interface NormalBillItem {
  stockItemId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateNormalBillRequest {
  customerId: string;
  items: NormalBillItem[];
  paymentMode: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'credit';
  discountPercentage?: number;
  dueDate?: string;
  notes?: string;
  terms?: string;
}

export interface CreateNormalBillResponse {
  message: string;
  bill: Bill;
}

export interface UpdateBillRequest {
  customerId?: string;
  items?: NormalBillItem[];
  paymentMode?: 'cash' | 'card' | 'upi' | 'bank_transfer' | 'credit';
  discountPercentage?: number;
  dueDate?: string;
  notes?: string;
  terms?: string;
  status?: string;
}

export interface UpdateBillResponse {
  message: string;
  bill: Bill;
}

// Payment Types
export interface Payment {
  id: string;
  paymentNumber: string;
  customerId: string;
  billId?: string;
  amount: number;
  creditAmount: number;
  status: string;
  type: string;
  paymentDate: string;
  creditDueDate?: string;
  notes?: string;
  customer: Customer;
  bill?: Bill;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentQueryParams {
  page?: number;
  limit?: number;
  customerId?: string;
  status?: string;
  type?: string;
  startDate?: string;
  endDate?: string;
}

export interface PaymentsResponse {
  payments: Payment[];
  pagination: Pagination;
}

export interface CreatePaymentRequest {
  customerId: string;
  billId?: string;
  amount: number;
  creditAmount: number;
  type: string;
  creditDueDate?: string;
  notes?: string;
}

export interface CreatePaymentResponse {
  message: string;
  payment: Payment;
}

export interface UpdatePaymentRequest {
  amount?: number;
  creditAmount?: number;
  type?: string;
  creditDueDate?: string;
  notes?: string;
  status?: string;
}

export interface UpdatePaymentResponse {
  message: string;
  payment: Payment;
}

// Reports Types
export interface SalesReportParams {
  startDate: string;
  endDate: string;
  groupBy?: 'day' | 'week' | 'month';
  customerId?: string;
}

export interface SalesReportResponse {
  summary: {
    totalSales: number;
    totalBills: number;
    averageBillValue: number;
    topProducts: Array<{
      productName: string;
      quantitySold: number;
      totalSales: number;
    }>;
  };
  data: Array<{
    date: string;
    sales: number;
    bills: number;
  }>;
}

export interface CustomerReportParams {
  startDate: string;
  endDate: string;
  customerId?: string;
}

export interface CustomerReportResponse {
  summary: {
    totalCustomers: number;
    newCustomers: number;
    activeCustomers: number;
    topCustomers: Array<{
      customerName: string;
      totalPurchases: number;
      totalAmount: number;
    }>;
  };
  data: Array<{
    date: string;
    customers: number;
    sales: number;
  }>;
}

export interface InventoryReportParams {
  startDate: string;
  endDate: string;
  categoryId?: string;
}

export interface InventoryReportResponse {
  summary: {
    totalProducts: number;
    lowStockProducts: number;
    outOfStockProducts: number;
    totalValue: number;
  };
  data: Array<{
    productName: string;
    currentStock: number;
    minimumStock: number;
    value: number;
    status: 'in_stock' | 'low_stock' | 'out_of_stock';
  }>;
}

export interface PaymentReportParams {
  startDate: string;
  endDate: string;
  customerId?: string;
  type?: string;
}

export interface PaymentReportResponse {
  summary: {
    totalPayments: number;
    totalAmount: number;
    pendingAmount: number;
    averagePayment: number;
  };
  data: Array<{
    date: string;
    payments: number;
    amount: number;
  }>;
}
