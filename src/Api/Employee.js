import {api} from "./index";

export default {
  /**
   * Get all employees (with pagination)
   *
   */
  async getAllEmployees() {
    return await api.get("/employees");
  },

  /**
   * Create a new employee
   * @param {object} payload - Employee data from the form
   *
   */
  async createEmployee(payload) {
    return await api.post("/employees", payload);
  },

  /**
   * Update an existing employee
   * @param {number} id - The ID of the employee to update
   * @param {object} payload - The updated data
   *
   */
  async updateEmployee(id, payload) {
    return await api.put(`/employees/${id}`, payload);
  },

  /**
   * Delete an employee
   * @param {number} id - The ID of the employee to delete
   *
   */
  async deleteEmployee(id) {
    return await api.delete(`/employees/${id}`);
  },

  /**
   * Search for employees by phone number
   * @param {string} phone - The phone number to search for
   *
   */
  async searchEmployeesByPhone(phone) {
    return await api.get("/employees/search", {params: {phone}});
  },
};
