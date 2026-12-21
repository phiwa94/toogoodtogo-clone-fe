<template>
  <div class="mx-auto max-w-2xl">
    <h1 class="mb-4 text-3xl font-bold">Help</h1>

    <p class="mb-6">
      Here you can find answers to the most common questions. If you still need
      help, please write us an email (see
      <router-link to="/imprint" class="text-green-800 underline">
        Imprint</router-link
      >).
    </p>

    <!-- one section for each question in the list -->
    <section v-for="faq in faqs" :key="faq.question" class="mb-6">
      <h2 class="mb-2 text-xl font-semibold">{{ faq.question }}</h2>
      <p>{{ faq.answer }}</p>
    </section>
  </div>
</template>

<script>
// help page with frequently asked questions (FAQ)
export default {
  name: "HelpView",
  data() {
    return {
      // list of questions and answers
      faqs: [
        {
          question: "How does it work?",
          answer:
            "Bakeries, supermarkets and restaurants offer their leftover food in surprise bags. You reserve a bag and pick it up at the store in the given pickup time.",
        },
        {
          question: "How do I register?",
          answer:
            "Click on 'Register' in the navigation bar and fill out the form. After that you can log in with your email address or your username.",
        },
        {
          question: "What are the password rules?",
          answer:
            "Your password needs at least 12 characters. It must contain at least one lowercase letter, one uppercase letter, one number and one symbol.",
        },
        {
          question: "How do I pick up my bag?",
          answer:
            "Go to the store in the pickup time that is shown on the offer and show your reservation.",
        },
      ],
    };
  },
};
</script>
