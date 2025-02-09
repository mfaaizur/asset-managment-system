import { HighchartsReactProps } from "highcharts-react-official";
import Chart from "./Chart";

interface ColumnChartProps extends HighchartsReactProps {
  chartId?: string;
  categories?: string[];
  series?: any[]; 
  options: Highcharts.Options;
  chartRef?: any;
}

const getOptions = (
  categories?: string[], 
  series?: any[], 
  options: Highcharts.Options = {}
): Highcharts.Options => {

  const { xAxis = {}, yAxis = {}, chart: chartOpt = {}, ...rest } = options;

  return {
    chart: {
      zooming: {
        type: 'x'
      },
      ...chartOpt,
    },
    xAxis: {
      categories,
      ...xAxis,
    },
    yAxis: {
      title: {
        text: null,
      },
      gridLineDashStyle: 'Dash',
      tickAmount: 6,
      ...yAxis,
    },
    series: series?.map((item) => ({
      ...item,
      marker: {
        symbol: 'circle',
      },
    })),
    ...rest,
  };
};

const LineChart = ({ chartId, categories, series = [], options, chartRef, ...rest }: ColumnChartProps) => {
  return (
    <Chart
      chartId={chartId}
      options={getOptions(categories, series, options)}
      chartRef={chartRef}
      {...rest}
    />
  );
};

export default LineChart;
