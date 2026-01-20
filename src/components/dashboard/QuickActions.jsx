import { Card, Row, Col } from 'antd'
import {
  UserAddOutlined,
  CalendarOutlined,
  DollarOutlined,
  FileAddOutlined,
} from '@ant-design/icons'

import QuickActionCard from './QuickActionCard'

function QuickActions() {
  return (
    <Card
      bordered={false}
      style={{ borderRadius: 12 }}
    >
      <div style={{ fontWeight: 600, marginBottom: 16 }}>
        Quick Actions
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12} lg={6}>
          <QuickActionCard
            icon={<UserAddOutlined />}
            title="Tambah Karyawan"
          />
        </Col>

        <Col xs={24} md={12} lg={6}>
          <QuickActionCard
            icon={<CalendarOutlined />}
            title="Kelola Cuti"
          />
        </Col>

        <Col xs={24} md={12} lg={6}>
          <QuickActionCard
            icon={<DollarOutlined />}
            title="Proses Payroll"
          />
        </Col>

        <Col xs={24} md={12} lg={6}>
          <QuickActionCard
            icon={<FileAddOutlined />}
            title="Upload Dokumen"
          />
        </Col>
      </Row>
    </Card>
  )
}

export default QuickActions
