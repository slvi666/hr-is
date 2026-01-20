import { Card } from 'antd'

function QuickActionCard({ icon, title, onClick }) {
  return (
    <Card
      hoverable
      onClick={onClick}
      bordered={false}
      style={{
        height: 110,
        borderRadius: 12,
        background: '#000',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      bodyStyle={{
        padding: 0,
        width: '100%',
      }}
    >
      <div
        style={{
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 22, marginBottom: 8 }}>
          {icon}
        </div>
        <div style={{ fontSize: 14 }}>
          {title}
        </div>
      </div>
    </Card>
  )
}

export default QuickActionCard
