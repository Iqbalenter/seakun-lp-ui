<template>
  <div class="h-full-screen flex-center bg-green">
    <div class="container-fluid bg-green flex-center">
      <Container class="flex-center">
        <Row class="w-100 flex-center justify-content-center">
          <Column class="col-8">
            <div>
              <Card>
                <template #card-body>
                  <div class="">
                    <h3>login</h3>
                  </div>
                  <div>
                    <ValidationObserver v-slot="{ handleSubmit }">
                      <form @submit.prevent="handleSubmit(onSubmit) ">
                        <Field v-model="username" label="Username" name="username" rules="required|email" />
                        <Field
                          v-model="password"
                          label="Password"
                          type="password"
                          name="Password"
                          rules="required|min:3"
                          @enterKey="handleSubmit(onSubmit)"
                        />
                        <p v-if="error.value" class="text-danger">
                          {{ error.message }}
                        </p>
                        <Button variant="primary" :is-loading="isLoading" @click="handleSubmit(onSubmit)">
                          Login
                        </Button>
                      </form>
                    </ValidationObserver>
                  </div>
                </template>
              </Card>
            </div>
          </Column>
        </Row>
      </Container>
    </div>
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, email, min } from 'vee-validate/dist/rules'
import AuthService from 'auth/services'
import { setToken, setUid, setUsername } from 'helper/utils/tokenAuth'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import { Field } from 'components/field'

extend('email', email)
extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'LoginPage',
  components: {
    Container,
    Row,
    Column,
    Card,
    ValidationObserver,
    Field,
    Button
  },
  middleware ({ app, store, redirect }) {
    // If the user is not authenticated
    const accesToken = app.$cookies.get('ATS')
    const refreshToken = app.$cookies.get('RTS')
    if (accesToken && refreshToken) {
      return redirect('/dashboard')
    }
  },

  data: () => ({
    username: '',
    password: '',
    isLoading: false,
    error: {
      value: false,
      message: 'Error occured, Please try again later'
    },
    AuthService
  }),
  mounted () {
    this.AuthService = new AuthService(this)
  },
  methods: {
    onSubmit () {
      this.login()
    },
    async login () {
      this.isLoading = true
      try {
        const fetchLogin = await this.AuthService.login(this.username, this.password)
        const { accessToken, refreshToken, exp, uid, username } = fetchLogin.data.data
        setToken(this, { accessToken, refreshToken, exp })
        setUid(this, uid)
        setUsername(this, username)
        this.$router.push({ path: '/' })
      } catch (error) {
        console.log(error)
        this.error = {
          value: true,
          message: 'Error occured, Please try again later'
        }
      }
      this.isLoading = false
    }
  }

}
</script>

<style lang="scss" scoped>
body,html {
  height:100%;
  background-color :  #86D0C1;
  text-align: left;
}
#__nuxt,#__layout {
   height: 100%;
   background-color :  #86D0C1;

}
</style>
