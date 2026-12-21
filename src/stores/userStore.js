import { defineStore } from "pinia";
import api from "@/services/api";

export const useUserStore = defineStore("user", {
  state: () => ({ registeredUsername: "" }),
  actions: {
    async registerUser({ firstName, lastName, email, password }) {
      const response = await api.post("/users", {
        firstName,
        lastName,
        email,
        password,
      });
      this.registeredUsername = email;
      return response;
    },
  },
});
