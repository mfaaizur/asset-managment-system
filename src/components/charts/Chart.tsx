'use client'
import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact, { HighchartsReactProps } from 'highcharts-react-official';


const getOptions = (options: Highcharts.Options): Highcharts.Options => {

  const { chart = {}, exporting, plotOptions = {}, ...rest } = options;

  return {
    chart: {
      backgroundColor: "transparent",
      style: {
        fontFamily: 'sst-ar'
      },
      ...chart
    },
    accessibility: {
      enabled: false
    },
    title: undefined,
    credits: {
      enabled: false
    },
    exporting: {
      enabled: false
    },
    plotOptions: {
      ...plotOptions,
      series: {
        ...(plotOptions.series || {}),
      }
    },
    ...rest,
  }
}

export interface ChartProps extends HighchartsReactProps {
  chartId?: string,
  options: Highcharts.Options;
  chartRef?: any;
}

const Chart = ({ chartId, options, chartRef, ...rest }: ChartProps) => {


  return (
    <HighchartsReact
      containerProps={{ style: { width: "100%", height: "100%" } }}
      highcharts={Highcharts}
      options={getOptions(options)}
      ref={chartRef}
      {...rest}
    />
  );
}

export default Chart;