<template>
  <div>
    <h1>Login</h1>
    <form @submit.prevent="performLogin" class="ui form">
      <div class="field">
        <label>Email</label>
        <input type="email" v-model="email" placeholder="Email" required />
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" v-model="password" placeholder="Password" required />
      </div>
      <button class="ui button primary" type="submit">Login</button>
    </form>
    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'LoginAuth',
  data() {
    return {
      email: '',
      password: '',
      error: ''
    };
  },
  methods: {
    async performLogin() {
      try {
        const response = await api.login({
          email: this.email,
          password: this.password
        });
        
        // Save token to LocalStorage
        localStorage.setItem('access_token', response.access_token);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Redirect to Words list
        this.$router.push({ name: 'wordList' });
      } catch (err) {
        this.error = err.response?.data?.error || 'Login failed';
      }
    }
  }
};
</script>

<style scoped>
.error { color: red; margin-top: 10px; }
</style>