import Chart from "./Chart";

interface PieChartProps {
  chartId: string,
  data?: Highcharts.PointOptionsObject[];
  options: Highcharts.Options;
}

const getOptions = (
  data?: Highcharts.PointOptionsObject[], 
  options: Highcharts.Options = {}
): Highcharts.Options => {

  const { colors, plotOptions = {}, ...rest } = options;

  return {
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        ...(plotOptions.pie || {}),
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: % {point.percentage:.1f}',
          ...(plotOptions.pie?.dataLabels || {})
        }
      }
    },
    series: [{
      type: "pie",
      name: '',
      data,
      colors: colors || [
        '#b9e192',
        '#cfebb6',
        '#b3c7f7',
        '#f8b8d0',
        '#f194b8',
        '#faaf90',
        '#fcc9b5',
        '#d9e4ff',
        '#b3c7f7',
        '#8babf1',
      ]
    }],
    ...rest
  }
}

const ColumnChart = ({ data, chartId, options }: PieChartProps) => {
  return <Chart 
    chartId={chartId} 
    options={getOptions(data, options)} 
  />
}

export default ColumnChart;