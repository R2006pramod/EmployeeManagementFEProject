<template>
  <v-dialog v-model="show" persistent max-width="800px">
    <v-card>
      <v-card-title>
        <span class="text-h5">{{ formTitle }}</span>
      </v-card-title>

      <v-card-text>
        <v-container>
          <v-row>
            <!--  Form Left Side Icon And Description-->
            <v-col
              cols="12"
              sm="5"
              class="d-flex flex-column align-center justify-center"
            >
              <Vue3Lottie
                :animationData="animationData"
                :height="300"
                :width="300"
                :loop="true"
                :autoPlay="true"
              />
            </v-col>

            <!-- Form Right Side Input Fields-->
            <v-col cols="12" sm="7">
              <v-row>
                <!--  Nmae Text Field-->
                <v-col cols="12">
                  <v-text-field label="Name*" v-model="form.name" required variant="outlined" density="compact" :disabled="formTitle === 'Edit Employee'">
                  </v-text-field>
                </v-col>
                <!-- Email Text Field-->
                <v-col cols="12">
                  <v-text-field label="Email*" v-model="form.email" required variant="outlined" density="compact" :disabled="formTitle === 'Edit Employee'">
                  </v-text-field>
                </v-col>
                <!-- Phone Text Field-->
                <v-col cols="12">
                  <v-text-field label="Phone*" v-model="form.phone" required variant="outlined" density="compact" >
                  </v-text-field>
                </v-col>
                <!--  Selection-->
                <v-col cols="12" sm="6">
                  <v-select
                    :items="['Intern', 'Associate', 'Senior', 'Manager']"
                    label="Designation*"
                    v-model="form.designation"
                    required
                    variant="outlined"
                    density="compact"
                    :disabled="formTitle === 'Edit Employee'"
                  ></v-select>
                </v-col>
                <!-- Salary Text Field-->
                <v-col cols="12" sm="6">
                  <v-text-field
                    label="Monthly Salary Package*"
                    v-model="form.monthly_salary_package"
                    type="number"
                    prefix="රු"
                    required
                    variant="outlined"
                    density="compact"
                  ></v-text-field>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
        <small>*indicates required field</small>
      </v-card-text>

      <!-- Form Cansel and Save Button-->
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="red" variant="elevated" @click="closeDialog">Cancel</v-btn>
        <v-btn color="primary" variant="elevated" @click="save">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>

import {Vue3Lottie} from 'vue3-lottie'
import employeeAnimation from '@/assets/Trade.json'

export default {
  name: 'EmployeeForm',
  components: {
    Vue3Lottie
  },
  props: {
    modelValue: Boolean,
    employeeData: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      animationData: employeeAnimation,
      // Form Imput Field Data
      form: {
        name: '',
        email: '',
        phone: '',
        designation: null,
        monthly_salary_package: '',
      },
    };
  },
  computed: {
    // V-Model Trigger
    show: {
      get() {
        return this.modelValue;
      },
      set(value) {
        this.$emit('update:modelValue', value);
      },
    },
    // EmployeeData prop data have or not then form title change
    formTitle() {
      return this.employeeData ? 'Edit Employee' : 'Add New Employee';
    },
  },
  // when EmployeeData changed then trigger this.
  watch: {
    employeeData(newVal) {
      if (newVal) {
        this.form = {...newVal};
      } else {
        this.resetForm();
      }
    },
  },
  methods: {
    // Dialog Close and Reset Form
    closeDialog() {
      this.show = false;
      this.resetForm();
    },
    // When Save Button Click event emit parent
    save() {
      this.$emit('save-employee', this.form);
    },
    // form fields reset
    resetForm() {
      this.form = {
        name: '',
        email: '',
        phone: '',
        designation: null,
        monthly_salary_package: '',
      };
    },
  },
};
</script>
