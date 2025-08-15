import { createRouter, createWebHistory } from 'vue-router';

import LogitechLanding from '../views/LogitechLanding.vue'
import Products from '../views/Products.vue'
import ProductDetail from '../views/ProductDetail.vue'
import CartView from '../views/CartView.vue'
import SignIn from '../views/signinView.vue'
import SignUp from '../views/signupView.vue'
import About from '../views/About.vue'
import FAQ from '../views/FAQ.vue'
import Contact from '../views/Contact.vue'
import Checkout from '../views/Checkout.vue'


const routes = [
    { path: '/', component: LogitechLanding },
    { path: '/products', component: Products },
    { path: '/products/:id', component: ProductDetail },
    { path: '/cart', component: CartView },
    { path: '/signin', component: SignIn },
    { path: '/signup', component: SignUp },
    { path: '/about', component: About },
    { path: '/checkout', component: Checkout },
    { path: '/faq', component: FAQ },
    { path: '/contact', component: Contact },

];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
