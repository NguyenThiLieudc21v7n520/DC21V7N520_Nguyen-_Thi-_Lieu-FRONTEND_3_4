import { createWebHistory, createRouter } from "vue-router";
import ContactBook from "@/views/ContactBook.vue";

const routes = [
  // 1. Route Trang Chủ (Danh bạ)
  {
    path: "/",
    name: "contactbook",
    component: ContactBook,
  },

  // 2. Route Thêm Mới Liên Hệ (Sẽ cần tạo file ContactAdd.vue)
  {
    path: "/contacts/add",
    name: "contact.add",
    component: () => import("@/views/ContactAdd.vue"),
  },

  // 3. Route Chỉnh Sửa Liên Hệ (Đã có yêu cầu trước đó)
  {
    path: "/contacts/:id", // Path chứa tham số ID động của liên hệ
    name: "contact.edit",
    component: () => import("@/views/ContactEdit.vue"),
    props: true, // Truyền ID từ URL vào props của ContactEdit.vue
  },

  // 4. Route 404 - Khớp với tất cả các URL còn lại (luôn đặt cuối cùng)
  {
    path: "/:pathMatch(.*)*",
    name: "notfound",
    component: () => import("@/views/NotFound.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
