import { watch } from "vue";
import { session } from "@/services/account";
import ProfileView from "../views/ProfileView.vue";
import UsersView from "../views/UsersView.vue";
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import RegisterView from "../views/RegisterView.vue";
import LoginView from "../views/LoginView.vue";
import HelpView from "../views/HelpView.vue";
import ImprintView from "../views/ImprintView.vue";

// url -> page
const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    path: "/register",
    name: "register",
    component: RegisterView,
    meta: { guest: true },
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
    meta: { guest: true },
  },
  {
    path: "/profile",
    name: "profile",
    component: ProfileView,
    meta: { authenticated: true },
  },
  {
    path: "/users",
    name: "users",
    component: UsersView,
    meta: { authenticated: true, role: "ROLE_ADMIN" },
  },
  {
    path: "/help",
    name: "help",
    component: HelpView,
  },
  {
    path: "/imprint",
    name: "imprint",
    component: ImprintView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach((to) => {
  if (to.meta.authenticated && !session.value) return { name: "login" };
  if (to.meta.guest && session.value) return { name: "profile" };
  if (to.meta.role && session.value?.role !== to.meta.role)
    return { name: "profile" };
});
watch(session, (current) => {
  if (!current && router.currentRoute.value.meta.authenticated)
    router.replace({ name: "login" });
});
export default router;
