<template>
  <Form @submit="submitContact" :validation-schema="contactFormSchema">
    <div class="form-group">
      <label for="name">Tên</label>
      <Field
        name="name"
        type="text"
        class="form-control"
        v-model="contactLocal.name"
      />
      <ErrorMessage name="name" class="error-feedback" />
    </div>

    <div class="form-group">
      <label for="email">E-mail</label>
      <Field
        name="email"
        type="email"
        class="form-control"
        v-model="contactLocal.email"
      />
      <ErrorMessage name="email" class="error-feedback" />
    </div>

    <div class="form-group">
      <label for="address">Địa chỉ</label>
      <Field
        name="address"
        type="text"
        class="form-control"
        v-model="contactLocal.address"
      />
      <ErrorMessage name="address" class="error-feedback" />
    </div>

    <div class="form-group">
      <label for="phone">Điện thoại</label>
      <Field
        name="phone"
        type="tel"
        class="form-control"
        v-model="contactLocal.phone"
      />
      <ErrorMessage name="phone" class="error-feedback" />
    </div>

    <div class="form-group form-check">
      <input
        name="favorite"
        type="checkbox"
        class="form-check-input"
        v-model="contactLocal.favorite"
      />
      <label for="favorite" class="form-check-label">
        <strong>Liên hệ yêu thích</strong>
      </label>
    </div>

    <div class="form-group">
      <button type="submit" class="btn btn-primary">
        <i class="fas fa-save"></i> Lưu
      </button>

      <button
        v-if="contactLocal._id"
        type="button"
        class="ml-2 btn btn-danger"
        @click="deleteContact"
      >
        <i class="fas fa-trash"></i> Xóa
      </button>

      <button type="button" class="ml-2 btn btn-warning" @click="Cancel">
        <i class="fas fa-undo"></i> Thoát
      </button>
    </div>
  </Form>
</template>

<script>
// Import các thành phần của vee-validate và thư viện yup
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

export default {
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:contact", "delete:contact"], // Đã sửa tên sự kiện thành chuẩn Vue
  props: {
    contact: { type: Object, required: true },
  },

  data() {
    // Định nghĩa Schema kiểm tra dữ liệu bằng yup
    const contactFormSchema = yup.object().shape({
      name: yup
        .string()
        .required("Tên phải có giá trị.")
        .min(2, "Tên phải ít nhất 2 ký tự.")
        .max(50, "Tên có nhiều nhất 50 ký tự."),
      email: yup
        .string()
        .email("E-mail không đúng.")
        .max(50, "E-mail tối đa 50 ký tự."),
      address: yup.string().max(100, "Địa chỉ tối đa 100 ký tự."),
      phone: yup.string().matches(
        // Regex kiểm tra số điện thoại cơ bản Việt Nam
        /((09|03|07|08|05)+([0-9]{8})\b)/g,
        "Số điện thoại không hợp lệ."
      ),
    });

    return {
      // Sao chép props thành data cục bộ để chỉnh sửa
      contactLocal: { ...this.contact },
      contactFormSchema,
    };
  },

  methods: {
    // Gửi sự kiện submit cùng với dữ liệu form đã chỉnh sửa
    submitContact() {
      this.$emit("submit:contact", this.contactLocal);
    },
    // Gửi sự kiện xóa
    deleteContact() {
      this.$emit("delete:contact", this.contactLocal._id);
    },
    // Xử lý nút Thoát/Cancel
    Cancel() {
      const reply = window.confirm(
        "You have unsaved changes! Do you want to leave?"
      );

      if (!reply) {
        // Giữ lại trang nếu người dùng chọn "Cancel" trong hộp thoại
        return false;
      }
      // Chuyển về trang danh bạ nếu người dùng chọn "OK"
      this.$router.push({ name: "contactbook" });
    },
  },
};
</script>

<style scoped>
@import "@/assets/form.css"; /* Import CSS form */
.error-feedback {
  color: red;
}
.form-group {
  margin-bottom: 15px;
}
</style>
