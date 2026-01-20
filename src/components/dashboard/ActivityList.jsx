import { Card } from 'antd'
import {
  UserAddOutlined,
  CalendarOutlined,
  FileTextOutlined,
  DollarOutlined,
} from '@ant-design/icons'

import ActivityItem from './ActivityItem'

function ActivityList() {
  return (
    <Card bordered={false} style={{ borderRadius: 12 }}>
      {/* HEADER */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <div style={{ fontWeight: 600 }}>
          Aktivitas Terbaru
        </div>
        <div style={{ fontSize: 13, color: '#000', cursor: 'pointer' }}>
          Lihat Semua
        </div>
      </div>

      <ActivityItem
        icon={<UserAddOutlined />}
        title="Karyawan Baru Bergabung"
        description="Sarah Johnson bergabung sebagai Senior Developer"
        time="2 jam yang lalu"
      />

      <ActivityItem
        icon={<CalendarOutlined />}
        title="Pengajuan Cuti Disetujui"
        description="Cuti tahunan Ahmad Rizki telah disetujui"
        time="4 jam yang lalu"
      />

      <ActivityItem
        icon={<FileTextOutlined />}
        title="Dokumen Baru Diunggah"
        description="Kebijakan WFH 2025 telah ditambahkan"
        time="5 jam yang lalu"
      />

      <ActivityItem
        icon={<DollarOutlined />}
        title="Payroll Diproses"
        description="Payroll bulan Januari telah selesai diproses"
        time="1 hari yang lalu"
      />
    </Card>
  )
}

export default ActivityList
