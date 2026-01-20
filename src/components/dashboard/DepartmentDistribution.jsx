import { Card, Progress } from 'antd'

const data = [
  { name: 'Engineering', value: 487 },
  { name: 'Product', value: 156 },
  { name: 'Design', value: 98 },
  { name: 'Marketing', value: 234 },
  { name: 'Sales', value: 178 },
  { name: 'Others', value: 94 },
]

const total = data.reduce((sum, item) => sum + item.value, 0)

function DepartmentDistribution() {
  return (
    <Card bordered={false} style={{ borderRadius: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 16 }}>
        Distribusi Departemen
      </div>

      {data.map((item) => (
        <div key={item.name} style={{ marginBottom: 16 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 13,
              marginBottom: 4,
            }}
          >
            <span>{item.name}</span>
            <span>{item.value}</span>
          </div>

          <Progress
            percent={Math.round((item.value / total) * 100)}
            showInfo={false}
            strokeColor="#000"
          />
        </div>
      ))}
    </Card>
  )
}

export default DepartmentDistribution
