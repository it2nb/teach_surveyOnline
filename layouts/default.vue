<template>
  <v-app id="inspire">
    <v-navigation-drawer v-model="drawer">
      <!--  -->
    </v-navigation-drawer>

    <v-app-bar class="pr-4">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>

      <v-app-bar-title>ระบบแบบสำรวจออนไลน์</v-app-bar-title>

      <v-btn 
        variant="text"
        rounded="xl"
        @click="signupDialog = true"
      >
        สมัครสมาชิก
      </v-btn>
      <v-btn 
        variant="elevated"
        rounded="xl"
        color="primary"
        @click="signinDialog = true"
      >
        เข้าสู่ระบบ
      </v-btn>
    </v-app-bar>

    <v-main>
      <!--  -->
      <slot />

      <div class="text-center pa-4">
        <v-dialog
          v-model="signupDialog"
          max-width="800"
          persistent
        >
          <v-card>
            <v-card-title class="text-h3">
              สมัครสมาชิก
            </v-card-title>
            <v-card-text>
              <SignupForm />
            </v-card-text>
            <template v-slot:actions>
              <v-spacer></v-spacer>

              <v-btn @click="signupDialog = false">
                ปิด
              </v-btn>
            </template>
          </v-card>
        </v-dialog>
      </div>

      <div class="text-center pa-4">
        <v-dialog
          v-model="signinDialog"
          max-width="800"
          persistent
        >
          <v-card>
            <v-card-title class="text-h3">
              เข้าสู่ระบบ
            </v-card-title>
            <v-card-text>
              <SigninForm />
            </v-card-text>
            <template v-slot:actions>
              <v-spacer></v-spacer>

              <v-btn @click="signinDialog = false">
                ปิด
              </v-btn>
            </template>
          </v-card>
        </v-dialog>
      </div>
    </v-main>
  </v-app>
</template>

<script setup>
  import { ref } from 'vue'
import SignupForm from '~/components/SignupForm.vue'

  const drawer = ref(null)
  let signupDialog = ref(false)
  let signinDialog = ref(false)
</script>