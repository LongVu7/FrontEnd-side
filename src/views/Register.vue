<template>
  <div>
    <h1>Register</h1>
    <form class="ui form" @submit.prevent="performRegister">
      <div class="field">
        <label>First Name</label>
        <input type="text" v-model="firstName" required />
      </div>
      <div class="field">
        <label>Last Name</label>
        <input type="text" v-model="lastName" required />
      </div>
      <div class="field">
        <label>Username</label>
        <input type="text" v-model="username" required />
      </div>
      <div class="field">
        <label>Email</label>
        <input type="email" v-model="email" required />
      </div>
      <div class="field">
        <label>Password</label>
        <input type="password" v-model="password" required />
      </div>
      <div class="field">
        <label>Confirm Password</label>
        <input type="password" v-model="passwordConfirm" required />
      </div>
      <button 
        class="ui button green" 
        type="submit" 
        :disabled="isLoading"
      >
        Register
      </button>
    </form>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'RegisterAuth',
  data() {
    return {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      passwordConfirm: '',
      isLoading: false 
    };
  },
  methods: {
    async performRegister() {
    
    if (this.isLoading) return; 
    this.isLoading = true;
    
    if(this.password !== this.passwordConfirm) {
          alert("Passwords do not match");
          this.isLoading = false;
          return;
    }
    
    //   this.isLoading = true;

    try {
    await api.register({
        firstName: this.firstName,
        lastName: this.lastName,
        username: this.username,
        email: this.email,
        password: this.password,
        passwordConfirm: this.passwordConfirm
    });
    
    alert('Registration successful! Please login.');
    this.$router.push({ name: 'Login' });

    } catch (error) {
    console.log(error);
    alert('Invalid registration or user already exists.');
    } finally {
        this.isLoading = false;
    }
    }
  }
};
</script>

<style scoped>
.error { color: red; margin-top: 10px; }
</style>