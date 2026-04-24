<template>
  <div>
    <!-- 新增按钮 -->
    <el-button type="primary" @click="openDialog">新增用户</el-button>
    <!-- 用户表格 -->
    <el-table :data="tableData" border style="margin-top:10px;">
      <el-table-column prop="id" label="ID"></el-table-column>
      <el-table-column prop="name" label="姓名"></el-table-column>
      <el-table-column prop="phone" label="手机号"></el-table-column>
      <el-table-column prop="role" label="角色"></el-table-column>
      <el-table-column prop="status" label="状态"></el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button @click="editUser(scope.row)">编辑</el-button>
          <el-button type="danger" @click="delUser(scope.row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页（关键：绑定total和currentPage） -->
    <el-pagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :total="total"
      layout="prev, pager, next, jumper, ->, total"
      @current-change="handlePageChange"
      style="margin-top:10px;">
    </el-pagination>

    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="dialogVisible" title="用户编辑">
      <el-form :model="form">
        <el-form-item label="姓名">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="form.phone"></el-input>
        </el-form-item>
        <el-form-item label="角色">
          <el-input v-model="form.role"></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-input v-model="form.status"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible=false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import request from '../utils/request'
import { ElMessage } from 'element-plus'

// 数据定义
const userList = ref([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(5) // 每页显示5条
const dialogVisible = ref(false)
const form = ref({})
const isEdit = ref(false)

// 核心：根据当前页和每页条数，计算要渲染的表格数据
const tableData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return userList.value.slice(start, end)
})

// 获取用户列表
const getUserList = async () => {
  const res = await request.get('/userList')
  userList.value = res.data
  total.value = res.data.length // 给分页组件绑定总数
}

// 分页切换时触发（可选，这里主要靠computed）
const handlePageChange = (page) => {
  currentPage.value = page
}

// 新增弹窗
const openDialog = () => {
  dialogVisible.value = true
  form.value = {}
  isEdit.value = false
}

// 编辑用户
const editUser = (row) => {
  dialogVisible.value = true
  form.value = { ...row }
  isEdit.value = true
}

// 提交新增/编辑
const submitForm = async ()=>{
  if(isEdit.value){
    // 编辑：直接更新
    await request.patch(`/userList/${form.value.id}`, form.value)
  }else{
    // 新增：自动生成数字ID
    const maxId = userList.value.length > 0 
      ? Math.max(...userList.value.map(item => item.id)) 
      : 0

    form.value.id = maxId + 1 // 关键：手动生成数字ID
    await request.post('/userList', form.value)
  }
  
  dialogVisible.value = false
  ElMessage.success('操作成功')
  getUserList()
}

// 删除用户
const delUser = async (id) => {
  await request.delete(`/userList/${id}`)
  ElMessage.success('删除成功')
  getUserList() // 删除后刷新数据
}

// 页面加载请求数据
onMounted(() => {
  getUserList()
})
</script>