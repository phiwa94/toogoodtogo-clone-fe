import { defineStore } from "pinia";
import axios from "axios";

// url of the backend, comes from the .env file
const apiUrl = process.env.VUE_APP_API_URL;

// store for everything about the user
// the components talk to the backend only through this store
export const useUserStore = defineStore("user", {
  state: () => ({
    // username of the last successful registration
    registeredUsername: "",
  }),

  getters: {},

  actions: {
    // send the register form to the backend
    // returns the promise, so the component can use .then() and .catch()
    registerUser(formData) {
      // the data we send to the backend
      // (repeatPassword is only needed in the form, not in the backend)
      const requestBody = {
        salutation: formData.salutation,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        country: formData.country,
      };

      // the extra text is only needed if "Other" was chosen
      if (formData.salutation === "Other") {
        requestBody.otherSalutation = formData.otherSalutation;
      }

      return axios.post(apiUrl + "/users", requestBody).then((response) => {
        // remember who registered (e.g. to fill the login form later)
        this.registeredUsername = formData.username;
        return response;
      });
    },
  },
});
