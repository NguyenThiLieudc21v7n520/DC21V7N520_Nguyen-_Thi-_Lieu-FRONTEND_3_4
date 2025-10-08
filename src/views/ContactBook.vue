<template>
  <div class="page row">
    <div class="col-md-10">
      <InputSearch v-model="searchText" />
    </div>

    <div class="mt-3 col-md-6">
      <h4>
        Danh bạ
        <i class="fas fa-address-book"></i>
      </h4>
      <ContactList
        v-if="filteredContactsCount > 0"
        :contacts="filteredContacts"
        v-model:activeIndex="activeIndex"
      />
      <p v-else>Không có liên hệ nào.</p>

      <div class="mt-3 row justify-content-around align-items-center">
        <button class="btn btn-sm btn-primary" @click="refreshList()">
          <i class="fas fa-redo"></i> Làm mới
        </button>
        <button class="btn btn-sm btn-success" @click="goToAddContact">
          <i class="fas fa-plus"></i> Thêm mới
        </button>
        <button class="btn btn-sm btn-danger" @click="removeAllContacts">
          <i class="fas fa-trash"></i> Xóa tất cả
        </button>
      </div>
    </div>

    <div class="mt-3 col-md-6">
      <div v-if="activeContact">
        <h4>
          Chi tiết Liên hệ
          <i class="fas fa-address-card"></i>
        </h4>
        <ContactCard :contact="activeContact" />

        <router-link
          :to="{
            name: 'contact.edit',
            params: { id: activeContact._id },
          }"
        >
          <span class="mt-2 badge badge-warning">
            <i class="fas fa-edit"></i> Hiệu chỉnh
          </span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import ContactCard from "@/components/ContactCard.vue";
import InputSearch from "@/components/InputSearch.vue";
import ContactList from "@/components/ContactList.vue";
import ContactService from "@/services/contact.service"; // Import ContactService

export default {
  components: {
    ContactCard,
    InputSearch,
    ContactList,
  },
  data() {
    return {
      contacts: [], // Lưu trữ danh sách liên hệ
      activeIndex: -1, // Chỉ mục của đối tượng được chọn
      searchText: "", // Từ khóa tìm kiếm
    };
  },
  watch: {
    searchText() {
      // Bỏ chọn phần tử khi bắt đầu tìm kiếm
      this.activeIndex = -1;
    },
  },
  computed: {
    filteredContactsCount() {
      return this.filteredContacts.length;
    },
    // Chuyển đổi đối tượng contact thành chuỗi để tìm kiếm
    contactStrings() {
      return this.contacts.map((contact) => {
        const { name, email, address, phone } = contact;
        return [name, email, address, phone].join("").toLowerCase();
      });
    },
    // Lọc danh sách liên hệ theo searchText
    filteredContacts() {
      if (!this.searchText) return this.contacts;

      const searchLower = this.searchText.toLowerCase();
      return this.contacts.filter((_contact, index) =>
        this.contactStrings[index].includes(searchLower)
      );
    },
    // Liên hệ đang được chọn
    activeContact() {
      if (this.activeIndex < 0) return null;
      return this.filteredContacts[this.activeIndex];
    },
  },
  methods: {
    // Gọi API lấy danh sách liên hệ
    async retrieveContacts() {
      try {
        this.contacts = await ContactService.getAll();
      } catch (error) {
        console.log(error);
      }
    },
    // Hàm làm mới danh sách
    refreshList() {
      this.retrieveContacts();
      this.activeIndex = -1;
    },
    // Xóa tất cả liên hệ
    async removeAllContacts() {
      if (confirm("Bạn muốn xóa tất cả Liên hệ?")) {
        try {
          await ContactService.deleteAll(); // Gọi hàm xóa tất cả
          this.refreshList();
        } catch (error) {
          console.log(error);
        }
      }
    },
    // Chuyển hướng đến trang Thêm mới liên hệ (route 'contact.add')
    goToAddContact() {
      this.$router.push({ name: "contact.add" });
    },
  },
  // Tải dữ liệu khi component được gắn vào DOM
  mounted() {
    this.refreshList();
  },
};
</script>

<style scoped>
.page {
  text-align: left;
  max-width: 750px;
}
/* Style cho router-link (tùy chọn) */
.badge-warning {
  background-color: #ffc107;
  color: #212529;
  padding: 0.5em 0.75em;
  border-radius: 0.25rem;
  display: inline-block;
  text-decoration: none;
  font-weight: 700;
}
</style>
