// Specific error message mappings for better user experience

export const getCustomerErrorMessage = (error: any): string => {
  const message = error?.response?.data?.message || error?.message || '';
  
  // Map specific backend error messages to user-friendly messages
  if (message.includes('phone') && message.includes('already exists')) {
    return 'A customer with this phone number already exists. Please use a different phone number.';
  }
  
  if (message.includes('email') && message.includes('already exists')) {
    return 'A customer with this email address already exists. Please use a different email address.';
  }
  
  if (message.includes('phone/email') && message.includes('already exists')) {
    return 'A customer with this phone number or email address already exists. Please use different contact information.';
  }
  
  if (message.includes('duplicate') || message.includes('already exists')) {
    return 'This customer already exists. Please check the phone number and email address.';
  }
  
  // Return the original message if no specific mapping found
  return message || 'An error occurred while saving the customer.';
};

export const getCategoryErrorMessage = (error: any): string => {
  const message = error?.response?.data?.message || error?.message || '';
  
  if (message.includes('name') && message.includes('already exists')) {
    return 'A category with this name already exists. Please use a different name.';
  }
  
  if (message.includes('duplicate') || message.includes('already exists')) {
    return 'This category already exists. Please use a different name.';
  }
  
  return message || 'An error occurred while saving the category.';
};

export const getProductErrorMessage = (error: any): string => {
  const message = error?.response?.data?.message || error?.message || '';
  
  if (message.includes('SKU') && message.includes('already exists')) {
    return 'A product with this SKU already exists. Please use a different SKU.';
  }
  
  if (message.includes('name') && message.includes('already exists')) {
    return 'A product with this name already exists. Please use a different name.';
  }
  
  if (message.includes('duplicate') || message.includes('already exists')) {
    return 'This product already exists. Please check the name and SKU.';
  }
  
  return message || 'An error occurred while saving the product.';
};

export const getBillErrorMessage = (error: any): string => {
  const message = error?.response?.data?.message || error?.message || '';
  
  if (message.includes('bill number') && message.includes('already exists')) {
    return 'A bill with this number already exists. Please use a different bill number.';
  }
  
  if (message.includes('duplicate') || message.includes('already exists')) {
    return 'This bill already exists. Please use a different bill number.';
  }
  
  return message || 'An error occurred while saving the bill.';
};
