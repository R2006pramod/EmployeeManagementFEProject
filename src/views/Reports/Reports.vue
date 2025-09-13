<template>
  <v-container fluid>
    <!-- PDF export Icon -->
    <v-row align="center" class="mb-4">
      <v-col>
        <h2 class="text-h5">
          <v-icon icon="mdi-file-chart-outline"></v-icon>
          Employee Performance Report
        </h2>
      </v-col>
      <v-col class="text-right">
        <v-btn color="primary" @click="exportPDF" :disabled="loading">
          <v-icon left>mdi-download</v-icon>
          Export to PDF
        </v-btn>
      </v-col>
    </v-row>

    <!-- Summary Sliders-->
    <v-row>
      <v-col cols="12" sm="6" md="3">
        <v-card color="#1976D2" theme="dark" class="pa-2">
          <div class="d-flex align-center">
            <v-icon size="x-large">mdi-account-group</v-icon>
            <div class="ml-4">
              <div class="text-h4 font-weight-bold">{{ totalEmployees }}</div>
              <div class="text-subtitle-1">Total Employees</div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card color="#26A69A" theme="dark" class="pa-2">
          <div class="d-flex align-center">
            <v-icon size="x-large">mdi-cash-multiple</v-icon>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">LKR. {{ totalMonthlySalary.toLocaleString() }}</div>
              <div class="text-subtitle-1">Total Monthly Salary</div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card color="#D32F2F" theme="dark" class="pa-2">
          <div class="d-flex align-center">
            <v-icon size="x-large">mdi-file-percent</v-icon>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">LKR. {{ totalMonthlyTax.toLocaleString() }}</div>
              <div class="text-subtitle-1">Total Monthly Tax</div>
            </div>
          </div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-card color="#F57C00" theme="dark" class="pa-2">
          <div class="d-flex align-center">
            <v-icon size="x-large">mdi-scale-balance</v-icon>
            <div class="ml-4">
              <div class="text-h5 font-weight-bold">LKR. {{ averageSalary.toLocaleString() }}</div>
              <div class="text-subtitle-1">Average Salary</div>
            </div>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- table Data filters -->
    <v-card flat class="mt-6">
      <v-card-title class="d-flex align-center pe-2">
        Report Data
        <v-spacer></v-spacer>
        <v-select
          v-model="selectedDesignations"
          :items="designations"
          label="Filter by Designation"
          multiple
          chips
          clearable
          density="compact"
          style="max-width: 400px;"
        ></v-select>
      </v-card-title>
      <v-divider></v-divider>
      <v-data-table
        :headers="headers"
        :items="filteredEmployees"
        :items-per-page="-1"
        :loading="loading"
        class="elevation-0"
        hide-default-footer
      >
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script>
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';
import employeeApi from "@/Api/Employee.js";
import Swal from "sweetalert2";

export default {
  data() {
    return {
      loading: false,
      selectedDesignations: [],
      designations: ['Intern', 'Associate', 'Senior', 'Manager'],
      headers: [
        { title: 'Name', key: 'name' },
        { title: 'Email', key: 'email' },
        { title: 'Phone', key: 'phone' },
        { title: 'Designation', key: 'designation' },
        { title: 'Monthly Salary (LKR)', key: 'monthly_salary_package', align: 'end' },
        { title: 'Monthly Tax (LKR)', key: 'monthly_tax_value', align: 'end' },
        { title: 'Yearly Bonus (LKR)', key: 'yearly_increasing_bonus', align: 'end' },
        { title: 'Monthly Net (LKR)', key: 'monthly_net_salary', align: 'end' },
        { title: 'Yearly Net (LKR)', key: 'yearly_net_salary', align: 'end' },
      ],
      employees: [],
    };
  },
  computed: {
    filteredEmployees() {
      if (!this.selectedDesignations || this.selectedDesignations.length === 0) {
        return this.employees;
      }
      return this.employees.filter(emp =>
        this.selectedDesignations.includes(emp.designation)
      );
    },
    totalEmployees() {
      return this.filteredEmployees.length;
    },
    totalMonthlySalary() {
      return this.filteredEmployees.reduce((sum, emp) => sum + Number(emp.monthly_salary_package), 0);
    },
    totalMonthlyTax() {
      return this.filteredEmployees.reduce((sum, emp) => sum + Number(emp.monthly_tax_value), 0);
    },
    averageSalary() {
      if (this.filteredEmployees.length === 0) return 0;
      return this.totalMonthlySalary / this.filteredEmployees.length;
    }
  },
  mounted() {
    this.fetchAllEmployeesForReport();
  },
  methods: {
    async fetchAllEmployeesForReport() {
      this.loading = true;
      try {
        const response = await employeeApi.getAllEmployees();
        this.employees = response.data.data || response.data;
      } catch (error) {
        console.error("Error fetching employees for report:", error);
        await Swal.fire("Error!", "Failed to fetch employee data for the report.", "error");
      } finally {
        this.loading = false;
      }
    },
    exportPDF() {
      const doc = new jsPDF();
      const today = new Date().toLocaleDateString('en-CA');

      doc.setFontSize(18);
      doc.text("Employee Financial Report", 14, 22);
      doc.setFontSize(11);
      doc.setTextColor(100);
      doc.text(`Report generated on: ${today}`, 14, 30);

      const tableHead = [[
        'Name', 'Email', 'Phone', 'Designation',
        'Monthly Salary', 'Monthly Tax', 'Yearly Bonus',
        'Monthly Net', 'Yearly Net'
      ]];

      const tableBody = this.filteredEmployees.map(emp => [
        emp.name,
        emp.email,
        emp.phone,
        emp.designation,
        Number(emp.monthly_salary_package).toLocaleString(),
        Number(emp.monthly_tax_value).toLocaleString(),
        Number(emp.yearly_increasing_bonus).toLocaleString(),
        Number(emp.monthly_net_salary).toLocaleString(),
        Number(emp.yearly_net_salary).toLocaleString()
      ]);

      autoTable(doc, {
        head: tableHead,
        body: tableBody,
        startY: 35,
        headStyles: { fillColor: [25, 118, 210] },
        theme: 'grid',
        styles: { fontSize: 8 },
      });

      doc.save(`Employee_Report_${today}.pdf`);
    }
  }
};
</script>

<style scoped>
.v-card {
  border-radius: 8px;
}
</style>

