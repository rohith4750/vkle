import React from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag, Spin, Alert, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, FileOutlined, DollarOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { 
  useDashboardSummary, 
  useDashboardOverview,
  usePerformanceMetrics, 
  useSalesData,
  useStockData,
  useCustomersData,
  useDashboardLowStockItems
} from '../api/hooks/useDashboard';

const { Title } = Typography;

const Dashboard: React.FC = () => {
  // API hooks
  const { data: summary, isLoading: summaryLoading, error: summaryError } = useDashboardSummary();
  const { data: overview, isLoading: overviewLoading } = useDashboardOverview();
  const { data: performance, isLoading: performanceLoading } = usePerformanceMetrics();
  const { data: sales, isLoading: salesLoading } = useSalesData();
  const { data: stock, isLoading: stockLoading } = useStockData();
  const { data: customers, isLoading: customersLoading } = useCustomersData();
  const { data: lowStock, isLoading: lowStockLoading } = useDashboardLowStockItems();

  // Loading state
  if (summaryLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  // Error state
  if (summaryError) {
    return (
      <Alert
        message="Error loading dashboard data"
        description="Please check your connection and try again."
        type="error"
        showIcon
      />
    );
  }

  // Top products table columns
  const topProductsColumns = [
    {
      title: 'Product Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Sales',
      dataIndex: 'sales',
      key: 'sales',
      render: (sales: number) => `$${sales?.toLocaleString() || '0'}`,
    },
  ];

  // Low stock items table columns
  const lowStockColumns = [
    {
      title: 'Product Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Current Stock',
      dataIndex: 'stock',
      key: 'stock',
      render: (stock: number) => (
        <Tag color={stock === 0 ? 'red' : 'orange'}>
          {stock}
        </Tag>
      ),
    },
  ];

  // New customers table columns
  const newCustomersColumns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Joined',
      dataIndex: 'joined',
      key: 'joined',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
  ];

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>Dashboard</Title>
      
      {/* Summary Statistics */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Today's Sales"
              value={summary?.today?.sales || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#3f8600' }}
              precision={0}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="This Month Sales"
              value={summary?.month?.sales || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#1890ff' }}
              precision={0}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Customers"
              value={summary?.totalCustomers || 0}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Low Stock Items"
              value={summary?.lowStockProducts || 0}
              prefix={<ShoppingCartOutlined />}
              valueStyle={{ color: '#cf1322' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Revenue Overview */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Today's Revenue"
              value={overview?.revenue?.today || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#52c41a' }}
              precision={0}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="This Week"
              value={overview?.revenue?.thisWeek || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#1890ff' }}
              precision={0}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="This Month"
              value={overview?.revenue?.thisMonth || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#722ed1' }}
              precision={0}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="This Year"
              value={overview?.revenue?.thisYear || 0}
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#fa8c16' }}
              precision={0}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        {/* Performance Metrics */}
        <Col span={8}>
          <Card title="Performance Metrics" size="small">
            {performanceLoading ? (
              <Spin />
            ) : (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ marginBottom: 8 }}>Revenue Growth: {performance?.revenueGrowth?.percentage || 0}%</div>
                  <Progress 
                    percent={Math.abs(performance?.revenueGrowth?.percentage || 0)} 
                    status={performance?.revenueGrowth?.percentage && performance.revenueGrowth.percentage > 0 ? "active" : "normal"} 
                  />
                </div>
                <div>
                  <div style={{ marginBottom: 8 }}>Inventory Turnover: {performance?.inventoryTurnover?.days || 0} days</div>
                  <Progress 
                    percent={100 - (performance?.inventoryTurnover?.days || 0)} 
                    status={performance?.inventoryTurnover?.days && performance.inventoryTurnover.days < 30 ? "success" : "normal"} 
                  />
                </div>
              </div>
            )}
          </Card>
        </Col>

        {/* Top Products */}
        <Col span={8}>
          <Card title="Top Products" size="small">
            {salesLoading ? (
              <Spin />
            ) : (
              <Table 
                dataSource={sales?.topProducts || []} 
                columns={topProductsColumns} 
                pagination={false}
                size="small"
              />
            )}
          </Card>
        </Col>

        {/* New Customers */}
        <Col span={8}>
          <Card title="New Customers" size="small">
            {customersLoading ? (
              <Spin />
            ) : (
              <Table 
                dataSource={customers?.new || []} 
                columns={newCustomersColumns} 
                pagination={false}
                size="small"
              />
            )}
          </Card>
        </Col>
      </Row>

      {/* Orders and Inventory Overview */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="Orders Overview">
            {overviewLoading ? (
              <Spin />
            ) : (
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="Pending"
                    value={overview?.orders?.pending || 0}
                    valueStyle={{ color: '#fa8c16' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Completed"
                    value={overview?.orders?.completed || 0}
                    valueStyle={{ color: '#52c41a' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Cancelled"
                    value={overview?.orders?.cancelled || 0}
                    valueStyle={{ color: '#ff4d4f' }}
                  />
                </Col>
              </Row>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Inventory Overview">
            {overviewLoading ? (
              <Spin />
            ) : (
              <Row gutter={16}>
                <Col span={8}>
                  <Statistic
                    title="Total Items"
                    value={overview?.inventory?.totalItems || 0}
                    valueStyle={{ color: '#1890ff' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Low Stock"
                    value={overview?.inventory?.lowStock || 0}
                    valueStyle={{ color: '#fa8c16' }}
                  />
                </Col>
                <Col span={8}>
                  <Statistic
                    title="Out of Stock"
                    value={overview?.inventory?.outOfStock || 0}
                    valueStyle={{ color: '#ff4d4f' }}
                  />
                </Col>
              </Row>
            )}
          </Card>
        </Col>
      </Row>

      {/* Low Stock Alerts */}
      <Card title="Low Stock Alerts">
        {lowStockLoading ? (
          <Spin />
        ) : (
          <Table 
            dataSource={lowStock?.items || []} 
            columns={lowStockColumns} 
            pagination={false}
            size="small"
          />
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
