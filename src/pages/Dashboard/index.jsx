import { Row, Col } from 'antd'
import {
  TeamOutlined,
  UserAddOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons'

import StatCard from '../../components/dashboard/StatCard'
import QuickActions from '../../components/dashboard/QuickActions'
import ActivityList from '../../components/dashboard/ActivityList'
import DepartmentDistribution from '../../components/dashboard/DepartmentDistribution'

function DashboardPage() {
  return (
     <>
    <Row gutter={[16, 16]}>
      <Col xs={24} md={12} lg={6}>
        <StatCard
          icon={<TeamOutlined />}
          title="Total Karyawan"
          value="1,247"
          percent="+12%"
          positive
        />
      </Col>

      <Col xs={24} md={12} lg={6}>
        <StatCard
          icon={<UserAddOutlined />}
          title="Karyawan Baru"
          value="48"
          percent="+8%"
          positive
        />
      </Col>

      <Col xs={24} md={12} lg={6}>
        <StatCard
          icon={<CalendarOutlined />}
          title="Hadir Hari Ini"
          value="1,189"
          percent="95.3%"
          positive
        />
      </Col>

      <Col xs={24} md={12} lg={6}>
        <StatCard
          icon={<ClockCircleOutlined />}
          title="Cuti Pending"
          value="23"
          percent="-5%"
          positive={false}
        />
      </Col>
    </Row>

    {/* QUICK ACTIONS */}
      <div style={{ marginTop: 24 }}>
        <QuickActions />
      </div>

      {/* AKTIVITAS + DISTRIBUSI */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', gap: 16 }}>
            <div style={{ flex: 2 }}>
                <ActivityList />
            </div>
            <div style={{ flex: 1 }}>
                <DepartmentDistribution />
            </div>
        </div>
    </div>
    </>
      
  )
}

export default DashboardPage
