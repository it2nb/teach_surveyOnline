<template>
    <v-form
        @submit.prevent="login"
    >
        <div>
            <v-text-field 
                v-model="user.userName"
                label="ชื่อผู้ใช้"
            ></v-text-field>
        </div>
        <div>
            <v-text-field 
                v-model="user.userPassword"
                type="password"
                label="รหัสผ่าน"
            ></v-text-field>
        </div>
        <div class="text-center">
            <v-btn
                type="submit"
                color="primary"
            >
                เข้าสู่ระบบ
            </v-btn>
        </div>
    </v-form>
</template>

<script setup>
    import { ref } from 'vue';
    import Swal from 'sweetalert2';

    defineEmits(['getSigninStatus']);

    let user = ref({
        userName: '',
        userPassword: ''
    })

    async function login() {
        const response = await $fetch('/api/user', {
            method: 'POST',
            body: user.value
        })
        if(response.status) {
            Swal.fire({
                icon: 'success',
                title: 'เข้าสู่ระบบสำเร็จ',
                showConfirmButton: 'ตกลง',
            }).then(() => {
                emit('getSigninStatus', {
                    status: true,
                    user: response.data
                });
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'ชื่อผู้ใช้ หรือ รหัสผ่าน ไม่ถูกต้อง',
                showConfirmButton: 'ตกลง',
            });
        }
    }
</script>