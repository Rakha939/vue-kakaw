import { createRouter, createWebHistory } from "vue-router";

import Home from "../view/home.vue";
import Student from "../view/Student.vue";
import About from "../view/about.vue";

const routes = [
  {
    path: "/home",
    name: "Home",
    component: Home,
  },
  {
    path: "/student",
    name: "Student",
    component: Student,
  },
 {
  path: "/about",
  name: "About",
  component: About,
 }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;