import React, { useState } from 'react';
import { Card, Button, Space, Table, Tag, Input, Spin, Alert, Typography, Modal, Form, Input as AntInput, Select, message } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useCustomers, useCreateCustomer, useUpdateCustomer, useDeleteCustomer } from '../api/hooks/useCustomers';
import ErrorDisplay from '../components/ErrorDisplay/ErrorDisplay';
import { getErrorMessage } from '../api/utils/errorHandler';
import { getCustomerErrorMessage } from '../utils/errorMessages';

const { Title } = Typography;
const { Search } = Input;

const Customers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<any>(null);
  const [form] = Form.useForm();

  // API hooks
  const { 
    data: customersData, 
    isLoading, 
    error, 
    refetch 
  } = useCustomers({ search: searchQuery });
  
  const createCustomerMutation = useCreateCustomer();
  const updateCustomerMutation = useUpdateCustomer();
  const deleteCustomerMutation = useDeleteCustomer();

  // Handle form submission
  const handleSubmit = async (values: any) => {
    try {
      // Map form values to API expected format
      const apiData = {
        ...values,
        type: values.type?.toLowerCase() || 'cash'
      };

      if (editingCustomer) {
        await updateCustomerMutation.mutateAsync({
          id: editingCustomer.id,
          data: apiData
        });
        message.success('Customer updated successfully!');
      } else {
        await createCustomerMutation.mutateAsync(apiData);
        message.success('Customer created successfully!');
      }
      setIsModalVisible(false);
      setEditingCustomer(null);
      form.resetFields();
      refetch();
    } catch (error) {
      console.error('Error saving customer:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Handle edit
  const handleEdit = (customer: any) => {
    setEditingCustomer(customer);
    form.setFieldsValue(customer);
    setIsModalVisible(true);
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    try {
      await deleteCustomerMutation.mutateAsync(id);
      message.success('Customer deleted successfully!');
      refetch();
    } catch (error) {
      console.error('Error deleting customer:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={type === 'credit' ? 'blue' : 'green'}>
          {type?.charAt(0).toUpperCase() + type?.slice(1) || 'Cash'}
        </Tag>
      ),
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
      render: (balance: number) => `$${balance?.toFixed(2) || '0.00'}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (record: any) => (
        <Space>
          <Button 
            size="small" 
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Button 
            size="small" 
            danger 
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  if (error) {
    return (
      <Alert
        message="Error loading customers"
        description="Please check your connection and try again."
        type="error"
        showIcon
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Customers</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingCustomer(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
        >
          Add Customer
        </Button>
      </div>

      <Card>
        <div style={{ marginBottom: 16 }}>
          <Search
            placeholder="Search customers..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onSearch={setSearchQuery}
          />
        </div>
        
        {isLoading ? (
          <Spin />
        ) : (
          <Table 
            dataSource={customersData?.data || []} 
            columns={columns}
            pagination={{
              current: customersData?.page || 1,
              pageSize: customersData?.limit || 10,
              total: customersData?.total || 0,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            rowKey="id"
          />
        )}
      </Card>

      {/* Customer Modal */}
      <Modal
        title={editingCustomer ? 'Edit Customer' : 'Add Customer'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingCustomer(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={createCustomerMutation.isPending || updateCustomerMutation.isPending}
      >
        {/* Display mutation errors */}
        <ErrorDisplay 
          error={createCustomerMutation.error || updateCustomerMutation.error}
          title=""
          style={{ marginBottom: 16 }}
        />
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter customer name' }]}
          >
            <AntInput placeholder="Enter customer name" />
          </Form.Item>
          
          <Form.Item
            name="phone"
            label="Phone"
            rules={[{ required: true, message: 'Please enter phone number' }]}
          >
            <AntInput placeholder="Enter phone number" />
          </Form.Item>
          
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter email' },
              { type: 'email', message: 'Please enter valid email' }
            ]}
          >
            <AntInput placeholder="Enter email address" />
          </Form.Item>
          
          <Form.Item
            name="type"
            label="Customer Type"
            rules={[{ required: true, message: 'Please select customer type' }]}
          >
            <Select placeholder="Select customer type">
              <Select.Option value="cash">Cash</Select.Option>
              <Select.Option value="credit">Credit</Select.Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="address"
            label="Address"
          >
            <AntInput.TextArea placeholder="Enter address" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Customers;
