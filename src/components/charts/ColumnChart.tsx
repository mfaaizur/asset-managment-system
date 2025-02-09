import Chart from "./Chart";

interface ColumnChartOptions extends Highcharts.Options {
  name?: string;
};

interface ColumnChartProps {
  chartId: string,
  categories?: string[];
  data?: number[] | Highcharts.XrangePointOptionsObject[];
  options: Highcharts.Options;
}

const getOptions = (
  categories?: string[], 
  data?: number[] | Highcharts.XrangePointOptionsObject[], 
  options: ColumnChartOptions = {}
): Highcharts.Options => {

  const { name, xAxis = {}, yAxis = {}, plotOptions = {}, chart = {}, ...rest } = options;

  return {
    chart: {
      type: 'column',
      zooming: {
        type: 'x' as Highcharts.OptionsChartZoomingTypeValue
      },
      ...chart
    },
    xAxis: {
      categories,
      title: {
        text: null
      },
      ...xAxis
    },
    yAxis: {
      title: {
        text: null
      },
      gridLineDashStyle: 'Dash',
      tickAmount: 6,
      ...yAxis
    },
    plotOptions: {
      ...plotOptions,
      column: {
        minPointLength: 1,
        colorByPoint: !!rest.colors,
        ...(plotOptions.column || {})
      },
    },
    series: [{
      type: "column",
      name,
      showInLegend: false,
      data,
    }],
    ...rest
  }
}

const ColumnChart = ({ categories, data, chartId, options }: ColumnChartProps) => {
  return <Chart 
    chartId={chartId} 
    options={getOptions(categories, data, options)} 
  />
}

export default ColumnChart;