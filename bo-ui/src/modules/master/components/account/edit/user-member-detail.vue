<template>
  <Modal :is-show="showModalMemberDetail" title="Detail Member" @onClose="onChangeModalCreate">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="modal-body">
        <div v-if="dataAccount.providerSuffix == '_netflix'">
          <Field
            v-model="dataAccountGroupDetail.profileName"
            :value="dataAccountGroupDetail.profileName"
            label="Profile Name"
            type="text"
            name="name"
            rules="required|min:3"
          />
          <Field
            v-model="dataAccountGroupDetail.password"
            :value="dataAccountGroupDetail.password"
            label="Password"
            type="text"
            name="password"
          />
        </div>
        <div v-if="dataAccount.providerSuffix == '_spotify'" div>
          <Field
            v-model="dataAccountGroupDetail.invitationLink"
            :value="dataAccountGroupDetail.invitationLink"
            label="Invitation Link"
            type="text"
            name="link"
            rules="required|min:3"
          />
          <Field
            v-model="dataAccountGroupDetail.searchAddress"
            :value="dataAccountGroupDetail.searchAddress"
            label="Search Address"
            type="text"
            name="search-address"
            rules="required|min:3"
          />
          <Field
            v-model="dataAccountGroupDetail.fullAddress"
            :value="dataAccountGroupDetail.fullAddress"
            label="Full Address"
            type="text"
            name="address"
            rules="required|min:3"
          />
        </div>

        <Toggle
          v-model="dataAccountGroupDetail.isActive"
          name="active"
          label="Active"
          :true-value="1"
          :false-value="0"
          :checked="dataAccountGroupDetail.isActive === 1"
        />
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          @click="onChangeModalCreate"
        >
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          @click="handleSubmit(onSubmitMemberUpdate)"
        >
          Save changes
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min, numeric, regex } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})
extend('regex', {
  ...regex,
  message: 'This field must consist of uppercase letters'
})

export default {
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Toggle
  },
  props: {
    showModalMemberDetail: {
      type: Boolean,
      default: false
    },
    dataAccount: {
      type: Object,
      default: () => ({
        provider: {}
      })
    },
    fetchMemberGroupDetail: {
      type: Object,
      default: () => ({
        data: {
          netflix: {},
          spotify: {}
        }
      })
    }
  },
  data: () => ({
    dataAccountGroupDetail: {
      profileName: '',
      password: '',
      invitationLink: '',
      searchAddress: '',
      fullAddress: ''
    }
  }),
  watch: {
    fetchMemberGroupDetail (value) {
      if (value) {
        this.configValueForm()
      }
    }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalDetail')
    },
    onSubmitMemberUpdate () {
      const { dataAccount, dataAccountGroupDetail, fetchMemberGroupDetail } = this
      if (dataAccount.providerSuffix === '_netflix') {
        this.$emit('onSubmitMemberUpdate', fetchMemberGroupDetail.data.uid, {
          netflix: {
            netflixUid: fetchMemberGroupDetail.data.netflix.uid,
            profileName: dataAccountGroupDetail.profileName,
            password: dataAccountGroupDetail.password
          }
        })
      }

      if (dataAccount.providerSuffix === '_spotify') {
        this.$emit('onSubmitMemberUpdate', fetchMemberGroupDetail.data.uid, {
          spotify: {
            spotifyUid: fetchMemberGroupDetail.data.spotify.uid,
            invitationLink: dataAccountGroupDetail.invitationLink,
            searchAddress: dataAccountGroupDetail.searchAddress,
            fullAddress: dataAccountGroupDetail.fullAddress,
            password: dataAccountGroupDetail.password
          }
        })
      }
    },
    configValueForm () {
      const { dataAccount, fetchMemberGroupDetail } = this
      if (dataAccount.providerSuffix === '_netflix') {
        this.dataAccountGroupDetail = {
          profileName: fetchMemberGroupDetail.data.netflix.profileName,
          password: fetchMemberGroupDetail.data.netflix.password
        }
      }

      if (dataAccount.providerSuffix === '_provider') {
        this.dataAccountGroupDetail = {
          invitationLink: fetchMemberGroupDetail.data.spotify.invitationLink,
          searchAddress: fetchMemberGroupDetail.data.spotify.link,
          fullAddress: fetchMemberGroupDetail.data.spotify.fullAddress

        }
      }
    }
  }
}
</script>

<style>

</style>
