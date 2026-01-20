import { Avatar } from 'antd'

function ActivityItem({ icon, title, description, time }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        marginBottom: 20,
      }}
    >
      <Avatar
        style={{
          background: '#f5f5f5',
          color: '#000',
        }}
        icon={icon}
      />

      <div>
        <div style={{ fontWeight: 600 }}>
          {title}
        </div>
        <div style={{ fontSize: 13, color: '#555' }}>
          {description}
        </div>
        <div style={{ fontSize: 12, color: '#999' }}>
          {time}
        </div>
      </div>
    </div>
  )
}

export default ActivityItem
