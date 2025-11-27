import { createRouter, createWebHistory } from 'vue-router';
import Words from '../views/Words.vue';
import New from '../views/New.vue';
import Show from '../views/Show.vue';
import Edit from '../views/Edit.vue';
import Test from '../views/Test.vue';
import About from '../views/About.vue';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';


// export default createRouter({
//   history: createWebHistory(process.env.BASE_URL),
//   linkActiveClass: 'active',
//   routes: [
//     { 
//         path: '/',
//         redirect: '/words'
//     },
//     { 
//         path: '/login', 
//         name: 'LoginAuth', 
//         component: Login 
//     },
//     { 
//         path: '/register', 
//         name: 'RegisterAuth', 
//         component: Register 
//     },
//     {
//         path: '/words',
//         name: 'wordList',
//         component: Words,
//         meta: { requiresAuth: true }
//     },
//     {
//         path: '/words/new',
//         name: 'NewWord',
//         component: New,
//         meta: { requiresAuth: true }
//     },  
//     {
//         path: '/words/:id',
//         name: 'showWord',
//         component: Show,
//         meta: { requiresAuth: true }
//     },
//     {
//         path: '/words/:id/edit',
//         name: 'editWord',
//         component: Edit,
//         meta: { requiresAuth: true }
//     },
//     {
//         path: '/test',
//         name: 'testWord',
//         component: Test,
//         meta: { requiresAuth: true }
//     },
//     {
//         path: '/about',
//         name: 'about',
//         component: About
//     }
//   ]
// });

const routes = [
    { 
        path: '/',
        redirect: '/words'
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    },
    {
        path: '/about',
        name: 'about',
        component: About
    },
    {
        path: '/words',
        name: 'wordList',
        component: Words,
        meta: { requiresAuth: true } 
    },
    {
        path: '/words/new',
        name: 'NewWord',
        component: New,
        meta: { requiresAuth: true }
    },  
    {
        path: '/words/:id',
        name: 'showWord',
        component: Show,
        meta: { requiresAuth: true }
    },
    {
        path: '/words/:id/edit',
        name: 'editWord',
        component: Edit,
        meta: { requiresAuth: true }
    },
    {
        path: '/test',
        name: 'testWord',
        component: Test,
        meta: { requiresAuth: true } 
    }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  linkActiveClass: 'active',
  routes
});

// --- NAVIGATION GUARD ---
// This runs before EVERY page load
router.beforeEach((to, from, next) => {
  // 1. Check if the page needs protection
  if (to.matched.some(record => record.meta.requiresAuth)) {
    // 2. Check if user is NOT logged in (No token)
    if (!localStorage.getItem('access_token')) {
      // 3. Redirect to Login
      next({ name: 'Login' });
    } else {
      // 4. User is logged in, allow access
      next();
    }
  } else {
    // 5. Page is public (Login, Register, About), allow access
    next();
  }
});

export default router;