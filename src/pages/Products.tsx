import React, { useState } from 'react';
import { Card, Button, Space, Table, Tag, Input, Badge, Spin, Alert, Typography, Modal, Form, InputNumber, Select, Upload, Row, Col, message } from 'antd';
import { PlusOutlined, SearchOutlined, EditOutlined, DeleteOutlined, InboxOutlined, UploadOutlined } from '@ant-design/icons';
import { useStockItems, useCreateStockItem, useUpdateStockItem, useDeleteStockItem } from '../api/hooks/useStock';
import { useAllCategories } from '../api/hooks/useCategories';
import ErrorDisplay from '../components/ErrorDisplay/ErrorDisplay';
import { getErrorMessage } from '../api/utils/errorHandler';

const { Title } = Typography;
const { Search } = Input;

const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [form] = Form.useForm();

  // API hooks
  const { 
    data: stockData, 
    isLoading, 
    error, 
    refetch 
  } = useStockItems({ search: searchQuery });

  // Debug logging
  React.useEffect(() => {
    console.log('Stock data received:', stockData);
    console.log('Stock items:', stockData?.stockItems || stockData?.data);
    if (stockData?.stockItems || stockData?.data) {
      const items = stockData?.stockItems || stockData?.data || [];
      if (items.length > 0) {
        console.log('First item data types:', {
          costPrice: typeof items[0].costPrice,
          sellingPrice: typeof items[0].sellingPrice,
          currentStock: typeof items[0].currentStock,
          minimumStock: typeof items[0].minimumStock
        });
      }
    }
  }, [stockData]);
  
  const createStockMutation = useCreateStockItem();
  const updateStockMutation = useUpdateStockItem();
  const deleteStockMutation = useDeleteStockItem();
  
  // Get categories for the form
  const { data: categoriesData } = useAllCategories();

  // Get category name from ID
  const getCategoryName = (categoryId: string) => {
    const categories = categoriesData?.categories || categoriesData || [];
    const category = categories.find((cat: any) => cat.id === categoryId);
    return category?.name || 'Unknown';
  };

  // Handle form submission
  const handleSubmit = async (values: any) => {
    try {
      // Map form values to API expected format
      const apiData = {
        ...values,
        categoryId: values.categoryId, // Keep as string (UUID)
        costPrice: parseFloat(values.costPrice),
        sellingPrice: parseFloat(values.sellingPrice),
        currentStock: parseInt(values.currentStock),
        minimumStock: parseInt(values.minimumStock)
      };

      console.log('Form values:', values);
      console.log('API data being sent:', apiData);
      console.log('CategoryId type:', typeof apiData.categoryId);
      console.log('CategoryId value:', apiData.categoryId);

      if (editingProduct) {
        await updateStockMutation.mutateAsync({
          id: editingProduct.id,
          data: apiData
        });
        message.success('Product updated successfully!');
      } else {
        await createStockMutation.mutateAsync(apiData);
        message.success('Product created successfully!');
      }
      setIsModalVisible(false);
      setEditingProduct(null);
      form.resetFields();
      refetch();
    } catch (error) {
      console.error('Error saving product:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Handle edit
  const handleEdit = (product: any) => {
    setEditingProduct(product);
    // Map API data to form format
    const formData = {
      ...product,
      categoryId: product.categoryId?.toString(),
      costPrice: product.costPrice,
      sellingPrice: product.sellingPrice,
      currentStock: product.currentStock,
      minimumStock: product.minimumStock
    };
    form.setFieldsValue(formData);
    setIsModalVisible(true);
  };

  // Handle delete
  const handleDelete = async (id: string) => {
    try {
      await deleteStockMutation.mutateAsync(id);
      message.success('Product deleted successfully!');
      refetch();
    } catch (error) {
      console.error('Error deleting product:', error);
      const errorMessage = getErrorMessage(error);
      message.error(errorMessage);
    }
  };

  // Get stock status
  const getStockStatus = (currentStock: number, minStock: number) => {
    if (currentStock === 0) return { status: 'Out of Stock', color: 'red' };
    if (currentStock <= minStock) return { status: 'Low Stock', color: 'orange' };
    return { status: 'In Stock', color: 'green' };
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'SKU',
      dataIndex: 'sku',
      key: 'sku',
    },
    {
      title: 'Category',
      dataIndex: 'categoryName',
      key: 'categoryName',
      render: (categoryName: string) => <Tag color="blue">{categoryName}</Tag>,
    },
    {
      title: 'Cost Price',
      dataIndex: 'costPrice',
      key: 'costPrice',
      render: (price: string | number) => `$${parseFloat(price?.toString() || '0').toFixed(2)}`,
    },
    {
      title: 'Selling Price',
      dataIndex: 'sellingPrice',
      key: 'sellingPrice',
      render: (price: string | number) => `$${parseFloat(price?.toString() || '0').toFixed(2)}`,
    },
    {
      title: 'Stock',
      dataIndex: 'currentStock',
      key: 'currentStock',
      render: (currentStock: number, record: any) => {
        const stockInfo = getStockStatus(currentStock, record.minimumStock);
        return (
          <Badge 
            count={currentStock} 
            style={{ backgroundColor: stockInfo.color }}
            showZero
          />
        );
      },
    },
    {
      title: 'Min Stock',
      dataIndex: 'minimumStock',
      key: 'minimumStock',
    },
    {
      title: 'Status',
      key: 'status',
      render: (record: any) => {
        const stockInfo = getStockStatus(record.currentStock, record.minimumStock);
        return <Tag color={stockInfo.color}>{stockInfo.status}</Tag>;
      },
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
        message="Error loading products"
        description="Please check your connection and try again."
        type="error"
        showIcon
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2}>Products</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingProduct(null);
            form.resetFields();
            setIsModalVisible(true);
          }}
        >
          Add Product
        </Button>
      </div>

      <Card>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Search
            placeholder="Search products..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onSearch={setSearchQuery}
          />
          <span style={{ color: '#666' }}>
            {(stockData?.stockItems || stockData?.data || []).length} products found
          </span>
        </div>
        
        {isLoading ? (
          <Spin />
        ) : (
          <Table 
            dataSource={(stockData?.stockItems || stockData?.data || []).map((item: any) => ({
              ...item,
              categoryName: getCategoryName(item.categoryId?.toString())
            }))} 
            columns={columns}
            pagination={{
              current: stockData?.page || 1,
              pageSize: stockData?.limit || 10,
              total: stockData?.total || (stockData?.stockItems || stockData?.data || []).length,
              showSizeChanger: true,
              showQuickJumper: true,
            }}
            rowKey="id"
          />
        )}
      </Card>

      {/* Product Modal */}
      <Modal
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingProduct(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
        confirmLoading={createStockMutation.isPending || updateStockMutation.isPending}
        width={800}
      >
        {/* Display mutation errors */}
        <ErrorDisplay 
          error={createStockMutation.error || updateStockMutation.error}
          title=""
          style={{ marginBottom: 16 }}
        />
        
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          {/* First Row - Product Name and SKU */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="name"
                label="Product Name"
                rules={[{ required: true, message: 'Please enter product name' }]}
              >
                <Input placeholder="Enter product name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="sku"
                label="SKU"
                rules={[{ required: true, message: 'Please enter SKU' }]}
              >
                <Input placeholder="Enter SKU" />
              </Form.Item>
            </Col>
          </Row>

          {/* Second Row - Category and Document */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="categoryId"
                label="Category"
                rules={[{ required: true, message: 'Please select category' }]}
              >
                <Select placeholder="Select category">
                  {(categoriesData?.categories || categoriesData || []).map((category: any) => (
                    <Select.Option key={category.id} value={category.id}>
                      {category.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="document"
                label="Product Document"
              >
                <Upload
                  name="document"
                  listType="text"
                  beforeUpload={() => false} // Prevent auto upload
                  onChange={(info) => {
                    if (info.file) {
                      form.setFieldValue('document', info.file);
                    }
                  }}
                >
                  <Button icon={<UploadOutlined />}>Upload Document</Button>
                </Upload>
              </Form.Item>
            </Col>
          </Row>

          {/* Third Row - Cost Price and Selling Price */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="costPrice"
                label="Cost Price"
                rules={[{ required: true, message: 'Please enter cost price' }]}
              >
                <InputNumber
                  placeholder="Enter cost price"
                  style={{ width: '100%' }}
                  min={0}
                  precision={2}
                  prefix="$"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="sellingPrice"
                label="Selling Price"
                rules={[{ required: true, message: 'Please enter selling price' }]}
              >
                <InputNumber
                  placeholder="Enter selling price"
                  style={{ width: '100%' }}
                  min={0}
                  precision={2}
                  prefix="$"
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Fourth Row - Current Stock and Minimum Stock */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="currentStock"
                label="Current Stock"
                rules={[{ required: true, message: 'Please enter current stock' }]}
              >
                <InputNumber
                  placeholder="Enter current stock"
                  style={{ width: '100%' }}
                  min={0}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="minimumStock"
                label="Minimum Stock"
                rules={[{ required: true, message: 'Please enter minimum stock' }]}
              >
                <InputNumber
                  placeholder="Enter minimum stock"
                  style={{ width: '100%' }}
                  min={0}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Description - Full Width */}
          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea placeholder="Enter product description" rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Products;