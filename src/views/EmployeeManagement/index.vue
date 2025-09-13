<template>
  <div>
    <v-card flat>
      <v-card-title class="d-flex align-center pe-2">
        <v-icon icon="mdi-account-group"></v-icon> &nbsp; Employee Management
        <v-spacer></v-spacer>
        <!-- Search Text Field -->
        <v-text-field
          v-model="search"
          density="compact"
          label="Search by Phone"
          prepend-inner-icon="mdi-magnify"
          variant="solo-filled"
          flat
          hide-details
          single-line
          @input="searchEmployees"
        ></v-text-field>
        <!-- Add Employee Button -->
        <v-btn color="primary" dark class="ml-4" @click="openAddDialog">
          <v-icon left>mdi-plus</v-icon>
          Add Employee
        </v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <!-- Table Component Received Data and Events -->
      <Table
        :employees="employees"
        :loading="loading"
        @edit-employee="editEmployee"
        @delete-employee="deleteEmployee"
      />
    </v-card>

    <!-- Employee Form Component -->
    <Employeeform
      v-model="dialog"
      :employee-data="editedItem"
      @save-employee="saveEmployee"
    />
  </div>
</template>

<script>
import Employeeform from "@/views/EmployeeManagement/Components/Employeeform.vue";
import Table from "@/views/EmployeeManagement/Components/Table.vue";
import Swal from "sweetalert2";
import employeeApi from "@/Api/Employee.js";

export default {
  components: {
    Table,
    Employeeform,
  },
  data() {
    return {
      dialog: false,       // control Form Dialog
      loading: false,      // control Table Loading
      search: "",          // control value Search Text Field
      editedItem: null,    // Edited Employee Data
      employees: [],       // Employees Data
    };
  },
  // Trigger when component is mounted
  mounted() {
    this.fetchEmployees();
  },
  methods: {
    // Get All Employees Data
    async fetchEmployees() {
      this.loading = true;
      try {
        const response = await employeeApi.getAllEmployees();
        this.employees = response.data.data;
      } catch (error) {
        console.error("Error fetching employees:", error);
        await Swal.fire({
          icon: 'error',
          title: 'Error!',
          text: 'Failed to fetch employee data.',
          customClass: {container: 'high-z-index-swal'}
        });
      } finally {
        this.loading = false;
      }
    },

    // New Employees Data Save and Update
    async saveEmployee(employeeData) {
      try {
        if (this.editedItem && this.editedItem.id) {
          await employeeApi.updateEmployee(this.editedItem.id, employeeData);
          await Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Employee updated successfully.',
            customClass: {container: 'high-z-index-swal'}
          });
        } else {
          await employeeApi.createEmployee(employeeData);
          await Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Employee added successfully.',
            customClass: {container: 'high-z-index-swal'}
          });
        }
        this.dialog = false;
        await this.fetchEmployees();
      } catch (error) {
        console.error("Error saving employee:", error);
        if (error.response && error.response.status === 422) {
          const errors = error.response.data.errors;
          let errorMessages = '<ul class="text-left">';
          for (const key in errors) {
            errorMessages += `<li>${errors[key][0]}</li>`;
          }
          errorMessages += '</ul>';
          await Swal.fire({
            icon: 'error',
            title: 'Validation Failed',
            html: errorMessages,
            customClass: {
              container: 'high-z-index-swal'
            }
          });
        } else {
          // others server errors handle
          await Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'An unexpected error occurred. Please try again.',
            customClass: {container: 'high-z-index-swal'}
          });
        }
      }
    },

    // Employees delete
    async deleteEmployee(employee) {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: `You are about to delete ${employee.name}. You won't be able to revert this!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
        customClass: {container: 'high-z-index-swal'}
      });

      if (result.isConfirmed) {
        try {
          await employeeApi.deleteEmployee(employee.id);
          await Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: `${employee.name} has been deleted.`,
            customClass: {container: 'high-z-index-swal'}
          });
          await this.fetchEmployees();
        } catch (error) {
          console.error("Error deleting employee:", error);
          await Swal.fire({
            icon: 'error',
            title: 'Error!',
            text: 'Failed to delete employee.',
            customClass: {container: 'high-z-index-swal'}
          });
        }
      }
    },

    // Search Employee via Phone Number
    async searchEmployees() {
      if (this.search.trim() === '') {
        await this.fetchEmployees();
        return;
      }
      try {
        const response = await employeeApi.searchEmployeesByPhone(this.search);
        this.employees = response.data;
      } catch (error) {
        console.error("Error searching employees:", error);
      }
    },

    // Add Employee Button when clicked this function trigger
    openAddDialog() {
      this.editedItem = null;
      this.dialog = true;
    },

    // Edit Button when clicked this function trigger
    editEmployee(employee) {
      this.editedItem = {...employee};
      this.dialog = true;
    },
  },
};
</script>

<style>
/* SweetAlert popup z-index */
.high-z-index-swal {
  z-index: 9999 !important;
}
</style>

