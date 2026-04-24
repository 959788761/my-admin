<template>
  <el-container style="height: 100vh;">
    <el-aside width="200px">
      <el-menu router default-active="$route.path">
        <el-menu-item index="/admin/userList">用户管理</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>
        <el-button @click="logout">退出登录</el-button>
      </el-header>
      <el-main>
        <router-view></router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const logout = ()=>{
  localStorage.removeItem('token')
  router.push('/login')
}
</script>