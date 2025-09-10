import React from 'react';
import { Layout, Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, UserOutlined, FileOutlined } from '@ant-design/icons';

const { Content } = Layout;

const AppContent: React.FC = () => {
  const dataSource = [
    {
      key: '1',
      name: 'John Doe',
      age: 32,
      address: 'New York',
      status: 'Active',
    },
    {
      key: '2',
      name: 'Jane Smith',
      age: 28,
      address: 'Los Angeles',
      status: 'Inactive',
    },
    {
      key: '3',
      name: 'Bob Johnson',
      age: 35,
      address: 'Chicago',
      status: 'Active',
    },
  ];

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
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
  ];

  return (
    <Content
      style={{
        margin: '24px 16px',
        padding: 24,
        minHeight: 280,
        background: '#f0f2f5',
        borderRadius: 8,
      }}
    >
      <h1 style={{ marginBottom: 24 }}>Dashboard</h1>
      
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Total Users"
              value={1128}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#3f8600' }}
              suffix={<ArrowUpOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Documents"
              value={93}
              prefix={<FileOutlined />}
              valueStyle={{ color: '#cf1322' }}
              suffix={<ArrowDownOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Active Projects"
              value={45}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Completion Rate"
              value={85.5}
              suffix="%"
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="Project Progress" size="small">
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Project Alpha</div>
              <Progress percent={75} status="active" />
            </div>
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>Project Beta</div>
              <Progress percent={50} />
            </div>
            <div>
              <div style={{ marginBottom: 8 }}>Project Gamma</div>
              <Progress percent={90} status="success" />
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Recent Activity" size="small">
            <div style={{ marginBottom: 12 }}>
              <div>User John Doe logged in</div>
              <div style={{ color: '#8c8c8c', fontSize: '12px' }}>2 minutes ago</div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <div>New document uploaded</div>
              <div style={{ color: '#8c8c8c', fontSize: '12px' }}>5 minutes ago</div>
            </div>
            <div>
              <div>Project Alpha updated</div>
              <div style={{ color: '#8c8c8c', fontSize: '12px' }}>10 minutes ago</div>
            </div>
          </Card>
        </Col>
      </Row>

      <Card title="User Management">
        <Table dataSource={dataSource} columns={columns} pagination={false} />
      </Card>
    </Content>
  );
};

export default AppContent;
