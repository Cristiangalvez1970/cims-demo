import ReactECharts from 'echarts-for-react'

interface DistribucionDonutProps {
  bloqueados: number
  gris: number
  blanca: number
  sinClasificar: number
}

export function DistribucionDonut({ bloqueados, gris, blanca, sinClasificar }: DistribucionDonutProps) {
  const option = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: {
      orient: 'horizontal',
      bottom: 0,
      itemWidth: 10,
      itemHeight: 10,
      textStyle: { fontSize: 10, color: '#6b7280' },
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '78%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: false,
        label: { show: false },
        emphasis: { label: { show: false } },
        data: [
          { value: bloqueados, name: 'Lista negra', itemStyle: { color: '#dc2626' } },
          { value: gris,       name: 'Lista gris',  itemStyle: { color: '#d97706' } },
          { value: blanca,     name: 'Lista blanca', itemStyle: { color: '#16a34a' } },
          { value: sinClasificar, name: 'Sin clasificar', itemStyle: { color: '#9ca3af' } },
        ],
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '160px' }} notMerge />
}
