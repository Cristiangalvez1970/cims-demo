import ReactECharts from 'echarts-for-react'
import type { WeeklyActivity } from '@/lib/api'

interface ActividadChartProps {
  data: WeeklyActivity[]
}

export function ActividadChart({ data }: ActividadChartProps) {
  const option = {
    grid: { top: 8, right: 8, bottom: 24, left: 36, containLabel: true },
    tooltip: {
      trigger: 'axis',
      formatter: (params: { seriesName: string; value: number }[]) =>
        params.map((p) => `${p.seriesName}: <b>${p.value.toLocaleString('es-CL')}</b>`).join('<br/>'),
    },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.dia),
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { fontSize: 10, color: '#6b7280' },
    },
    yAxis: {
      type: 'value',
      axisLabel: { fontSize: 10, color: '#6b7280' },
      splitLine: { lineStyle: { color: 'rgba(0,0,0,.04)' } },
    },
    series: [
      {
        name: 'Llamadas bloq.',
        type: 'bar',
        barMaxWidth: 18,
        data: data.map((d) => d.llamadas),
        itemStyle: { color: '#185FA5' },
      },
      {
        name: 'Datos bloq.',
        type: 'bar',
        barMaxWidth: 18,
        data: data.map((d) => d.datos),
        itemStyle: { color: '#d97706' },
      },
      {
        name: 'Intentos evasión',
        type: 'bar',
        barMaxWidth: 18,
        data: data.map((d) => d.evasion),
        itemStyle: { color: '#dc2626' },
      },
    ],
  }

  return <ReactECharts option={option} style={{ height: '160px' }} notMerge />
}
