// Permissions and Role-Based Access Control

export const PERMISSIONS = {
  // Dashboard
  READ_DASHBOARD: 'read_dashboard',
  
  // User Management
  CREATE_USER: 'create_user',
  READ_USER: 'read_user',
  UPDATE_USER: 'update_user',
  DELETE_USER: 'delete_user',
  
  // Customer Management
  CREATE_CUSTOMER: 'create_customer',
  READ_CUSTOMER: 'read_customer',
  UPDATE_CUSTOMER: 'update_customer',
  DELETE_CUSTOMER: 'delete_customer',
  
  // Product Management
  CREATE_PRODUCT: 'create_product',
  READ_PRODUCT: 'read_product',
  UPDATE_PRODUCT: 'update_product',
  DELETE_PRODUCT: 'delete_product',
  
  // Bill Management
  CREATE_BILL: 'create_bill',
  READ_BILL: 'read_bill',
  UPDATE_BILL: 'update_bill',
  DELETE_BILL: 'delete_bill',
  PRINT_BILL: 'print_bill',
  
  // Stock Management
  CREATE_STOCK_MOVEMENT: 'create_stock_movement',
  READ_STOCK_MOVEMENT: 'read_stock_movement',
  UPDATE_STOCK: 'update_stock',
  
  // Payment Management
  CREATE_PAYMENT: 'create_payment',
  READ_PAYMENT: 'read_payment',
  UPDATE_PAYMENT: 'update_payment',
  DELETE_PAYMENT: 'delete_payment',
  
  // Reports
  READ_REPORTS: 'read_reports',
  EXPORT_REPORTS: 'export_reports',
  
  // Settings
  READ_SETTINGS: 'read_settings',
  UPDATE_SETTINGS: 'update_settings',
} as const;

export type Permission = keyof typeof PERMISSIONS;

export const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: [
    'READ_DASHBOARD',
    'CREATE_USER',
    'READ_USER',
    'UPDATE_USER',
    'DELETE_USER',
    'CREATE_CUSTOMER',
    'READ_CUSTOMER',
    'UPDATE_CUSTOMER',
    'DELETE_CUSTOMER',
    'CREATE_PRODUCT',
    'READ_PRODUCT',
    'UPDATE_PRODUCT',
    'DELETE_PRODUCT',
    'CREATE_BILL',
    'READ_BILL',
    'UPDATE_BILL',
    'DELETE_BILL',
    'PRINT_BILL',
    'CREATE_STOCK_MOVEMENT',
    'READ_STOCK_MOVEMENT',
    'UPDATE_STOCK',
    'CREATE_PAYMENT',
    'READ_PAYMENT',
    'UPDATE_PAYMENT',
    'DELETE_PAYMENT',
    'READ_REPORTS',
    'EXPORT_REPORTS',
    'READ_SETTINGS',
    'UPDATE_SETTINGS',
  ],
  worker: [
    'READ_DASHBOARD',
    'READ_CUSTOMER',
    'CREATE_CUSTOMER',
    'UPDATE_CUSTOMER',
    'READ_PRODUCT',
    'CREATE_BILL',
    'READ_BILL',
    'UPDATE_BILL',
    'PRINT_BILL',
    'READ_STOCK_MOVEMENT',
    'UPDATE_STOCK',
    'CREATE_PAYMENT',
    'READ_PAYMENT',
    'READ_REPORTS',
  ],
};

export const hasPermission = (userPermissions: string[], permission: Permission): boolean => {
  return userPermissions.includes(permission);
};

export const hasAnyPermission = (userPermissions: string[], permissions: Permission[]): boolean => {
  return permissions.some(permission => userPermissions.includes(permission));
};

export const hasAllPermissions = (userPermissions: string[], permissions: Permission[]): boolean => {
  return permissions.every(permission => userPermissions.includes(permission));
};

export const getRolePermissions = (role: keyof typeof ROLE_PERMISSIONS): string[] => {
  return ROLE_PERMISSIONS[role] || [];
};

export const isAdmin = (userRole: string): boolean => {
  return userRole === 'admin';
};

export const isWorker = (userRole: string): boolean => {
  return userRole === 'worker';
};

export const canManageUsers = (userPermissions: string[]): boolean => {
  return hasAnyPermission(userPermissions, [
    'CREATE_USER',
    'UPDATE_USER',
    'DELETE_USER',
  ]);
};

export const canManageCustomers = (userPermissions: string[]): boolean => {
  return hasAnyPermission(userPermissions, [
    'CREATE_CUSTOMER',
    'UPDATE_CUSTOMER',
    'DELETE_CUSTOMER',
  ]);
};

export const canManageProducts = (userPermissions: string[]): boolean => {
  return hasAnyPermission(userPermissions, [
    'CREATE_PRODUCT',
    'UPDATE_PRODUCT',
    'DELETE_PRODUCT',
  ]);
};

export const canManageBills = (userPermissions: string[]): boolean => {
  return hasAnyPermission(userPermissions, [
    'CREATE_BILL',
    'UPDATE_BILL',
    'DELETE_BILL',
  ]);
};

export const canManagePayments = (userPermissions: string[]): boolean => {
  return hasAnyPermission(userPermissions, [
    'CREATE_PAYMENT',
    'UPDATE_PAYMENT',
    'DELETE_PAYMENT',
  ]);
};

export const canViewReports = (userPermissions: string[]): boolean => {
  return hasPermission(userPermissions, 'READ_REPORTS');
};

export const canExportReports = (userPermissions: string[]): boolean => {
  return hasPermission(userPermissions, 'EXPORT_REPORTS');
};
