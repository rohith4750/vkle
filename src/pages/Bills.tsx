import React, { useState } from 'react';
import { Card, Button, Space, Table, Tag, Input, Spin, Alert, Typography, Modal, Form, InputNumber, Select, DatePicker, message } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, FileTextOutlined, PrinterOutlined } from '@ant-design/icons';
import { useBills, useCreateBill, useUpdateBill, useDeleteBill } from '../api/hooks/useBills';
import ErrorDisplay from '../components/ErrorDisplay/ErrorDisplay';
import { getErrorMessage } from '../api/utils/errorHandler';

const { Title } = Typography;
const { Search } = Input;

const Bills: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingBill, setEditingBill] = useState<any>(null);
  const [form] = Form.useForm();

  // API hooks
  const { 
    data: billsData, 
    isLoading, 
    error, 
    refetch 
  } = useBills({ search: searchQuery });
  
  const createBillMutation = useCreateBill();
  const updateBillMutation = useUpdateBill();
  const deleteBillMutation = useDeleteBill();

  // Handle form submission
  const handleSubmit = async (values: any) => {
    try {
      if (editingBill) {
        await updateBillMutation.mutateAsync({
          id: editingBill.id,
          data: values
        });
        message.success('Bill updated successfully!');
      } else {
        await createBillMutation.mutateAsync(values);
        message.success('Bill created successfully!');
      }
      setIsModalVisible(false);
      setEditingBill(null);
      form.resetFields();
      refetch();
    } catch (error) {
      console.error('Error saving bill:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Handle edit
  const handleEdit = (bill: any) => {
    setEditingBill(bill);
    form.setFieldsValue(bill);
    setIsModalVisible(true);
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    try {
      await deleteBillMutation.mutateAsync(id);
      message.success('Bill deleted successfully!');
      refetch();
    } catch (error) {
      console.error('Error deleting bill:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'green';
      case 'pending': return 'orange';
      case 'overdue': return 'red';
      default: return 'blue';
    }
  };

  const columns = [
    {
      title: 'Bill Number',
      dataIndex: 'billNumber',
      key: 'billNumber',
    },
    {
      title: 'Customer',
      dataIndex: 'customerName',
      key: 'customerName',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Amount',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount: number) => `$${amount?.toFixed(2) || '0.00'}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status?.toUpperCase() || 'PENDING'}
        </Tag>
      ),
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (date: string) => date ? new Date(date).toLocaleDateString() : '-',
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
            icon={<PrinterOutlined />}
          >
            Print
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
        message="Error loading bills"
        description="Please check your connection and try again."
        type="error"
        showIcon
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Bills</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingBill(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
        >
          Create Bill
        </Button>
      </div>

      <Card>
        <div style={{ marginBottom: 16 }}>
          <Search
            placeholder="Search bills..."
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
            dataSource={billsData?.data || []} 
            columns={columns}
            pagination={{
              current: billsData?.page || 1,
              pageSize: billsData?.limit || 10,
              total: billsData?.total || 0,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            rowKey="id"
          />
        )}
      </Card>

      {/* Bill Modal */}
      <Modal
        title={editingBill ? 'Edit Bill' : 'Create Bill'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingBill(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={createBillMutation.isPending || updateBillMutation.isPending}
        width={800}
      >
        {/* Display mutation errors */}
        <ErrorDisplay 
          error={createBillMutation.error || updateBillMutation.error}
          title=""
          style={{ marginBottom: 16 }}
        />
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="billNumber"
            label="Bill Number"
            rules={[{ required: true, message: 'Please enter bill number' }]}
          >
            <Input placeholder="Enter bill number" />
          </Form.Item>
          
          <Form.Item
            name="customerId"
            label="Customer"
            rules={[{ required: true, message: 'Please select customer' }]}
          >
            <Select placeholder="Select customer">
              {/* This would be populated from customers API */}
              <Select.Option value="1">Customer 1</Select.Option>
              <Select.Option value="2">Customer 2</Select.Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="date"
            label="Bill Date"
            rules={[{ required: true, message: 'Please select bill date' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          
          <Form.Item
            name="dueDate"
            label="Due Date"
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select placeholder="Select status">
              <Select.Option value="pending">Pending</Select.Option>
              <Select.Option value="paid">Paid</Select.Option>
              <Select.Option value="overdue">Overdue</Select.Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="totalAmount"
            label="Total Amount"
            rules={[{ required: true, message: 'Please enter total amount' }]}
          >
            <InputNumber
              placeholder="Enter total amount"
              style={{ width: '100%' }}
              min={0}
              precision={2}
              prefix="$"
            />
          </Form.Item>
          
          <Form.Item
            name="notes"
            label="Notes"
          >
            <Input.TextArea placeholder="Enter notes" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Bills;
