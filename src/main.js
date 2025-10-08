import { createApp } from "vue";
import App from "./App.vue";
import router from "./router"; // THÊM DÒNG NÀY (Import router)

// 1. Import CSS của Bootstrap (cho giao diện)
import "bootstrap/dist/css/bootstrap.min.css";
// 2. Import CSS của Font Awesome (cho các icon)
import "@fortawesome/fontawesome-free/css/all.min.css";

// 3. Import file CSS riêng của dự án
import "./assets/main.css";

const app = createApp(App);

app.use(router); // THÊM DÒNG NÀY (Sử dụng router)
app.mount("#app");
