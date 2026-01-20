import React, { useState } from 'react'
import { Layout, Menu, Avatar, Badge } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BarChartOutlined,
  FileTextOutlined,
  TeamOutlined,
  UserOutlined,
  DashboardOutlined,
  BellOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  LineChartOutlined,
  DollarOutlined,
  ReadOutlined,
} from '@ant-design/icons'

const { Header, Content, Sider } = Layout

function LayoutDashboard({ children }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* SIDEBAR */}
      <Sider
        collapsible
        trigger={null}
        collapsed={collapsed}
        width={260}
        style={{
          background: '#fff',
          borderRight: '1px solid #f0f0f0',
          padding: '16px 0',
        }}
      >
        {/* LOGO */}
        <div
          style={{
            padding: '0 24px',
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
          }}
        >
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: '#000',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
              }}
            >
              i
            </div>

            {!collapsed && (
              <div>
                <div style={{ fontWeight: 700 }}>SI-TECHNO</div>
                <div style={{ fontSize: 12, color: '#888' }}>HR Platform</div>
              </div>
            )}
          </div>

          {/* Toggle */}
          <div
            onClick={() => setCollapsed(!collapsed)}
            style={{ cursor: 'pointer', fontSize: 18 }}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>
        </div>

        {/* MENU UTAMA */}
        <Menu
          mode="inline"
          defaultSelectedKeys={['1']}
          style={{ borderRight: 0 }}
          items={[
            { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
            { key: '2', icon: <UserOutlined />, label: 'Karyawan' },
            { key: '3', icon: <ClockCircleOutlined />, label: 'Kehadiran' },
            { key: '4', icon: <CalendarOutlined />, label: 'Cuti' },
            { key: '5', icon: <DollarOutlined />, label: 'Payroll' },
            { key: '6', icon: <TeamOutlined />, label: 'Rekrutmen' },
            { key: '7', icon: <LineChartOutlined />, label: 'Peforma' },
            { key: '8', icon: <ReadOutlined />, label: 'Pelatihan' },
            { key: '9', icon: <FileTextOutlined />, label: 'Dokumen' },
            { key: '10', icon: <BarChartOutlined />, label: 'Laporan' },
          ]}
        />

         {/* MENU BAWAH */}
          <div
            style={{
              position: 'absolute',
              bottom: 16,
              width: '100%',
              padding: '0 12px',
            }}
          >
            <Menu
              mode="inline"
              items={[
                {
                  key: 'pengaturan',
                  icon: <UserOutlined />,
                  label: 'Pengaturan',
                },
              ]}
            />
          </div>
      </Sider>

      {/* MAIN */}
      <Layout>
        {/* HEADER */}
        <Header
          style={{
            background: '#fff',
            padding: '0 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #f0f0f0',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              paddingTop: 4,        
              lineHeight: 1.2,      
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 600 }}>Dashboard</span>
            <span style={{ fontSize: 12, color: '#888' }}>
              Selamat datang kembali, Admin
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <Badge dot offset={[-2, 2]}>
              <BellOutlined style={{ fontSize: 20 }} />
            </Badge>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 16, background: '#f5f5f5', }}>
              <Avatar size={32} icon={<UserOutlined />} />
              <div style={{ lineHeight: 1.1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Admin User</div>
                <div style={{ fontSize: 11, color: '#777' }}>
                  Super Admin
                </div>
              </div>
            </div>
          </div>
        </Header>

        {/* CONTENT */}
        <Content
          style={{
            margin: 24,
            background: '#f9fafb',
            minHeight: 'calc(100vh - 64px)',
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

export default LayoutDashboard
