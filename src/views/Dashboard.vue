<template>
  <v-container fluid>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>Welcome to the Dashboard!</v-card-title>
          <v-card-text>Here is a summary of your employee data.</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="8">
        <v-card>
          <v-card-title>Employees by Designation</v-card-title>
          <v-card-text>
            <BarChart v-if="loaded" :chartData="chartData" style="height: 400px"/>
            <div v-else class="text-center pa-4">Loading Chart Data...</div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card>
          <v-card-title>Quick Stats</v-card-title>
          <v-skeleton-loader v-if="!loaded" type="list-item-two-line@4"></v-skeleton-loader>
          <v-list v-else>
            <v-list-item>
              <v-list-item-title>Total Employees</v-list-item-title>
              <v-list-item-subtitle>{{ employees.length }}</v-list-item-subtitle>
            </v-list-item>
            <v-divider></v-divider>
            <v-list-item
              v-for="(count, designation) in employeeCounts"
              :key="designation"
            >
              <v-list-item-title>{{ designation }}s</v-list-item-title>
              <v-list-item-subtitle>{{ count }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import BarChart from '@/components/BarChart.vue';
import employeeApi from "@/Api/Employee.js";
import Swal from "sweetalert2";

export default {
  name: 'DashboardView',
  components: {
    BarChart
  },
  data() {
    return {
      loaded: false,
      employees: [],
    };
  },
  computed: {
    // Calculates the number of employees for each designation.
    employeeCounts() {
      // Initialize a counter object with all expected designations set to 0.
      const counts = {
        Manager: 0,
        Senior: 0,
        Associate: 0,
        Intern: 0,
      };
      // Loop through the 'employees' array.
      this.employees.forEach(emp => {
        if (Object.prototype.hasOwnProperty.call(counts, emp.designation)) {
          counts[emp.designation]++;
        }
      });
      return counts;
    },
    // Formats the employee data into the structure required by the BarChart component.
    chartData() {
      const counts = this.employeeCounts;
      return {
        labels: Object.keys(counts),
        datasets: [
          {
            label: 'Number of Employees',
            backgroundColor: '#1976D2',
            data: Object.values(counts)
          }
        ]
      };
    }
  },
  async mounted() {
    try {
      const response = await employeeApi.getAllEmployees();
      this.employees = response.data.data;
    } catch (error) {
      console.error("Error fetching employees for dashboard:", error);
      await Swal.fire("Error!", "Failed to fetch employee data for the dashboard.", "error");
    } finally {
      this.loaded = true;
    }
  }
};
</script>
