<template>
  <div class="login-box">
    <el-form ref="loginFormRef" :model="loginForm" label-width="80px">
      <el-form-item label="账号">
        <el-input v-model="loginForm.username"></el-input>
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="loginForm.password" show-password></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="login">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const loginForm = ref({
  username: 'admin',
  password: '123456'
})
const login = ()=>{
  // 简易登录校验
  if(loginForm.value.username === 'admin' && loginForm.value.password === '123456'){
    localStorage.setItem('token','admin123')
    router.push('/admin/userList')
  }
}
</script>

<style scoped>
.login-box{
  width: 400px;
  margin: 150px auto;
}
</style>