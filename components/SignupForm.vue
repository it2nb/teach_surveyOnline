<template>
    <v-form
        @submit.prevent="signup"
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
        <div>
            <v-text-field 
                v-model="userConfirmPassword"
                type="password"
                label="ยืนยันรหัสผ่าน"
            ></v-text-field>
        </div>
        <div>
            <v-text-field 
                v-model="user.userFullname"
                label="ชื่อ-นามสกุล"
            ></v-text-field>
        </div>
        <div class="text-center">
            <v-btn
                type="submit"
                color="primary"
            >
                สมัครสมาชิก
            </v-btn>
        </div>
    </v-form>
</template>

<script setup>
    import { ref } from 'vue';
    import Swal from 'sweetalert2';

    defineEmits(['getSignupStatus']);

    let user = ref({
        userName: '',
        userPassword: '',
        userFullname: ''
    })

    let userConfirmPassword = ref('')

    async function signup() {
        console.log('in');
        if(user.value.userPassword == userConfirmPassword.value) {
            console.log(user.value)
            const response = await $fetch('/api/user', {
                method: 'POST',
                body: {
                    fn: 'insert',
                    user: user.value
                }
            });
            console.log(response)
            if(response.status == true) {
                Swal.fire({
                    icon: 'success',
                    title: 'สมัครสมาชิกสำเร็จ',
                    confirmButtonText: 'ตกลง'
                }).then(() => {
                    emit('getSignupStatus', true)
                })
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'สมัครสมาชิกไม่สำเร็จ',
                    confirmButtonText: 'ตกลง'
                })
            }
        } else {
            Swal.fire({
                icon: 'error',
                title: 'รหัสผ่านไม่ตรงกัน',
                text: 'กรุณากรอกใหม่อีกครั้ง',
                confirmButtonText: 'ตกลง'
            })
        }
    }
</script>