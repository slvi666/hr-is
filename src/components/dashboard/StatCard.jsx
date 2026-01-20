import { Card, Tag } from 'antd'

function StatCard({ icon, title, value, percent, positive }) {
  return (
    <Card
      bordered={false}
      style={{ borderRadius: 12 }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            background: '#f5f5f5',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
          }}
        >
          {icon}
        </div>

        <Tag color={positive ? 'green' : 'red'}>
          {percent}
        </Tag>
      </div>

      <div style={{ fontSize: 24, fontWeight: 700 }}>
        {value}
      </div>
      <div style={{ fontSize: 13, color: '#888' }}>
        {title}
      </div>
    </Card>
  )
}

export default StatCard
