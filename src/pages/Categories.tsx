import React, { useState } from 'react';
import { Card, Button, Space, Table, Tag, Input, Spin, Alert, Typography, Modal, Form, InputNumber, Switch, Row, Col, message } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, AppstoreOutlined } from '@ant-design/icons';
import { useAllCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from '../api/hooks/useCategories';
import ErrorDisplay from '../components/ErrorDisplay/ErrorDisplay';
import { getErrorMessage } from '../api/utils/errorHandler';

const { Title } = Typography;
const { Search } = Input;

const Categories: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [form] = Form.useForm();

  // API hooks
  const { 
    data: categoriesData, 
    isLoading, 
    error, 
    refetch 
  } = useAllCategories();
  
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();
  const deleteCategoryMutation = useDeleteCategory();

  // Filter categories based on search query
  const filteredCategories = React.useMemo(() => {
    if (!categoriesData?.categories && !categoriesData) return [];
    
    const categories = categoriesData?.categories || categoriesData || [];
    if (!searchQuery) return categories;
    
    return categories.filter((category: any) =>
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [categoriesData, searchQuery]);

  // Test API connection on component mount
  React.useEffect(() => {
    const testConnection = async () => {
      try {
        const { categoryService } = await import('../api/services/categoryService');
        await categoryService.testConnection();
      } catch (error) {
        console.error('API connection test failed:', error);
      }
    };
    testConnection();
  }, []);

  // Handle form submission
  const handleSubmit = async (values: any) => {
    try {
      // Map form values to API expected format
      const apiData = {
        ...values,
        sortOrder: parseInt(values.sortOrder) || 1,
        isActive: values.isActive !== undefined ? values.isActive : true
      };

      if (editingCategory) {
        await updateCategoryMutation.mutateAsync({
          id: editingCategory.id,
          data: apiData
        });
        message.success('Category updated successfully!');
      } else {
        await createCategoryMutation.mutateAsync(apiData);
        message.success('Category created successfully!');
      }
      setIsModalVisible(false);
      setEditingCategory(null);
      form.resetFields();
      refetch();
    } catch (error) {
      console.error('Error saving category:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Handle edit
  const handleEdit = (category: any) => {
    setEditingCategory(category);
    // Map API data to form format
    const formData = {
      ...category,
      sortOrder: category.sortOrder?.toString(),
      isActive: category.isActive
    };
    form.setFieldsValue(formData);
    setIsModalVisible(true);
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    try {
      await deleteCategoryMutation.mutateAsync(id);
      message.success('Category deleted successfully!');
      refetch();
    } catch (error) {
      console.error('Error deleting category:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Toggle active status
  const handleToggleStatus = async (id: string, currentStatus: boolean) => {
    try {
      await updateCategoryMutation.mutateAsync({
        id,
        data: { isActive: !currentStatus }
      });
      message.success('Category status updated successfully!');
      refetch();
    } catch (error) {
      console.error('Error toggling category status:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      sorter: true,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Sort Order',
      dataIndex: 'sortOrder',
      key: 'sortOrder',
      sorter: true,
      render: (order: number) => <Tag color="blue">{order}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean, record: any) => (
        <Switch
          checked={isActive}
          onChange={() => handleToggleStatus(record.id, isActive)}
          checkedChildren="Active"
          unCheckedChildren="Inactive"
        />
      ),
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString(),
      sorter: true,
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
        message="Error loading categories"
        description="Please check your connection and try again."
        type="error"
        showIcon
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Categories</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingCategory(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
        >
          Add Category
        </Button>
      </div>

      <Card>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Search
            placeholder="Search categories..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onSearch={setSearchQuery}
          />
          <span style={{ color: '#666' }}>
            {filteredCategories.length} categories found
          </span>
        </div>
        
        {isLoading ? (
          <Spin />
        ) : (
          <Table 
            dataSource={filteredCategories} 
            columns={columns}
            pagination={false}
            rowKey="id"
          />
        )}
      </Card>

      {/* Category Modal */}
      <Modal
        title={editingCategory ? 'Edit Category' : 'Add Category'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingCategory(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={createCategoryMutation.isPending || updateCategoryMutation.isPending}
        width={600}
      >
        {/* Display mutation errors */}
        <ErrorDisplay 
          error={createCategoryMutation.error || updateCategoryMutation.error}
          title=""
          style={{ marginBottom: 16 }}
        />
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          {/* First Row - Name and Sort Order */}
          <Row gutter={16}>
            <Col span={16}>
              <Form.Item
                name="name"
                label="Category Name"
                rules={[{ required: true, message: 'Please enter category name' }]}
              >
                <Input placeholder="Enter category name" />
              </Form.Item>
            </Col>
            {/* <Col span={8}>
              <Form.Item
                name="sortOrder"
                label="Sort Order"
                rules={[{ required: true, message: 'Please enter sort order' }]}
              >
                <InputNumber
                  placeholder="Order"
                  style={{ width: '100%' }}
                  min={1}
                />
              </Form.Item>
            </Col> */}
          </Row>

          {/* Description - Full Width */}
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea 
              placeholder="Enter category description" 
              rows={3} 
            />
          </Form.Item>

          {/* Status Switch */}
          <Form.Item
            name="isActive"
            label="Status"
            valuePropName="checked"
          >
            <Switch
              checkedChildren="Active"
              unCheckedChildren="Inactive"
              defaultChecked={true}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Categories;
