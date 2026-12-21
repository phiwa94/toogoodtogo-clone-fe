<template>
  <div class="mx-auto max-w-md">
    <h1 class="mb-4 text-3xl font-bold">Create an account</h1>

    <p
      v-if="successMessage !== ''"
      class="mb-4 rounded border border-green-700 bg-green-50 p-3"
    >
      {{ successMessage }}
    </p>

    <RegisterForm :is-sending="isSending" @submit-register="handleRegister" />

    <p class="mt-4">
      Already have an account?
      <router-link to="/login" class="text-green-800 underline">
        Log in
      </router-link>
    </p>

    <!-- only shown if there is an error message -->
    <ErrorModal
      v-if="errorMessage !== ''"
      title="Registration failed"
      :message="errorMessage"
      @close-modal="closeErrorModal"
    />
  </div>
</template>

<script>
import RegisterForm from "@/components/organisms/RegisterForm.vue";
import ErrorModal from "@/components/molecules/ErrorModal.vue";
import { useUserStore } from "@/stores/userStore.js";
import getErrorMessage from "@/utils/errorMessages.js";

// register page
export default {
  name: "RegisterView",
  components: {
    RegisterForm,
    ErrorModal,
  },
  data() {
    return {
      // the store sends the data to the backend
      userStore: useUserStore(),
      // true while we wait for the backend
      isSending: false,
      successMessage: "",
      // empty = no error, modal is hidden
      errorMessage: "",
    };
  },
  methods: {
    // called when the form is valid (yup checked it already)
    handleRegister(formData) {
      // start: remove old messages and disable the button
      this.isSending = true;
      this.successMessage = "";
      this.errorMessage = "";

      this.userStore
        .registerUser(formData)
        .then(() => {
          // backend answered with 2xx -> user was created
          this.successMessage =
            "Thanks, " +
            formData.username +
            "! Your account has been created. You can log in now.";
          this.isSending = false;
        })
        .catch((error) => {
          // backend answered with an error or is not reachable
          this.errorMessage = getErrorMessage(error);
          this.isSending = false;
        });
    },

    // called when the user clicks "Close" in the modal
    closeErrorModal() {
      this.errorMessage = "";
    },
  },
};
</script>
