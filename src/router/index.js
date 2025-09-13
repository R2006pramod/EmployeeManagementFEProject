import Home from "./modules/home";
import Employees from "./modules/employeeManagement";
import Reports from "./modules/report";


import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [...Home,...Employees,...Reports],
});

export default router;
