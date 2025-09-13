<template>
  <!--  Data Table eka -->
  <v-data-table
    :headers="headers"
    :items="employees"
    :search="search"
    :loading="loading"
    class="elevation-1"
    loading-text="Loading... Please wait"
  >
    <!--    Action Colums Costomization Slots-->
    <template #[`item.actions`]="{ item }">
      <v-icon
        small
        class="me-2"
        @click="$emit('edit-employee', item)"
        color="blue"
      >
        mdi-pencil
      </v-icon>
      <v-icon
        small
        @click="$emit('delete-employee', item)"
        color="red"
      >
        mdi-delete
      </v-icon>
    </template>
  </v-data-table>
</template>

<script>
export default {
  // parent Componet Received Data
  props: {
    // Employees Data
    employees: {
      type: Array,
      required: true,
    },
    // Search Value
    search: {
      type: String,
      default: '',
    },
    // loading Indicator Handle
    loading: {
      type: Boolean,
      default: false,
    }
  },
  data() {
    return {
      // table Colums
      headers: [
        {title: 'Name', key: 'name'},
        {title: 'Email', key: 'email'},
        {title: 'Phone', key: 'phone'},
        {title: 'Designation', key: 'designation'},
        {title: 'Monthly Salary', key: 'monthly_salary_package'},
        {title: 'Monthly Tax', key: 'monthly_tax_value'},
        {title: 'Yearly Bonus', key: 'yearly_increasing_bonus'},
        {title: 'Net Salary', key: 'monthly_net_salary'},
        {title: 'Yearly Net', key: 'yearly_net_salary'},
        {title: 'Actions', key: 'actions', sortable: false},
      ],
    };
  },
};
</script>
