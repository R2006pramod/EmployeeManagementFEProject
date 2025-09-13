<template>
  <!--  Import Data and Options-->
  <Bar :data="chartData" :options="chartOptions"/>
</template>

<script>
//Vue Chart Library Import
import {Bar} from 'vue-chartjs'
// Import Additional Chart.js Modules
import {Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale} from 'chart.js'
// Char.js Component register
ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default {
  name: 'BarChart',
  components: {Bar},
  props: {
    chartData: {
      type: Object,
      required: true
    },
    // Handle Char Apperance and Behavior
    chartOptions: {
      type: Object,
      default: () => ({
        responsive: true,
        maintainAspectRatio: false
      })
    }
  }
}
</script>
