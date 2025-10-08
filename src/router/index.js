import { createWebHistory, createRouter } from "vue-router";
import ContactBook from "@/views/ContactBook.vue";

const routes = [
  {
    path: "/",
    name: "contactbook",
    component: ContactBook,
  },
  // Route 404 - Khớp với tất cả các URL còn lại
  {
    // Ký hiệu /:pathMatch(.*)* là cú pháp của Vue Router 4 để khớp với mọi đường dẫn
    path: "/:pathMatch(.*)*",
    name: "notfound",
    // Sử dụng dynamic import (Lazy loading) cho component
    component: () => import("@/views/NotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
