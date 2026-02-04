<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <div class="">
      <Row>
        <Column class="col-sm-6">
          <Field
            v-model="dataAccountDetail.providerUid"
            :data-list="providerList"
            :value="dataAccountDetail.providerUid"
            :disabled="isEdit"
            input-type="SelectSearch"
            label="Provider"
            name="provider"
            rules="required"
          />
          <section v-if="packageDetail">
            <AutoComplete
              placeholder="Select package"
              label="Package Name"
              :option="packageList"
              name="packageOption"
              :is-searchable="false"
              class="my-3"
              :init-value="packageDetail.uid"
              @onSelect="onSelectPackage"
            />
            <Field
              v-model="packageDetail.memberLimit"
              :value="packageDetail.memberLimit"
              disabled
              label="Member Limit"
            />
          </section>
          <Field
            v-if="dataAccountDetail.providerCode !== 'DH'"
            v-model="dataAccountDetail.seakunEmailPassword"
            :value="dataAccountDetail.seakunEmailPassword"
            label="Password Email"
            name="password"
            :rules="`${dataAccountDetail.providerCode !== 'DH' ? 'required' : ''}`"
            disabled
          />
          <Field
            v-model="dataAccountDetail.group"
            :value="dataAccountDetail.group"
            disabled
            label="Group"
            name="group"
            rules="required"
          />

          <SelectOptions
            v-model.number="dataAccountDetail.status"
            :init-value="dataAccountDetail.status"
            input-type="SelectOptions"
            :data-list="ACCOUNT_STATUS"
            label="Account Status"
            name="accountStatus"
            rules="required"
          />

          <SelectOptions
            v-model.number="dataAccountDetail.payment.status"
            :init-value="dataAccountDetail.payment.status"
            class="mt-3"
            input-type="SelectOptions"
            :data-list="PAYMENT_STATUS"
            label="Payment Status"
            name="paymentStatus"
            rules="required"
          />
        </Column>
        <Column class="col-sm-6">
          <template v-if="dataAccountDetail.providerCode !== 'DH'">
            <p class="m-0">
              Email Account {{ dataAccountDetail.providerName }}
            </p>
            <div class="d-flex">
              <v-select
                v-model="dataAccountDetail.seakunEmail"
                class="mt-2 mb-3 w-100"
                label="email"
                :options="seakunEmailList"
                @search="onSearchEmail"
              >
                <template slot="no-options">
                  type to search email
                </template>
                <template slot="option" slot-scope="option">
                  <div class="d-center">
                    {{ option.email }}
                  </div>
                </template>
                <template slot="selected-option" slot-scope="option">
                  <div class="selected d-center">
                    {{ option.email }}
                  </div>
                </template>
                <template #search="{attributes, events}">
                  <input
                    class="vs__search"
                    :required="!dataAccountDetail.seakunEmail"
                    v-bind="attributes"
                    v-on="events"
                  >
                </template>
              </v-select>
              <div v-if="dataAccountDetail.seakunEmail" role="button" class="ml-3" style="margin-top: 10px;" @click="clickCopyHandler(dataAccountDetail.seakunEmail.email)">
                <img src="/images/atoms/copy.svg" alt="copy email">
              </div>
            </div>
          </template>
          <Field
            v-if="dataAccountDetail.providerCode !== 'DH'"
            v-model="dataAccountDetail.password"
            :label="`Password Account ${dataAccountDetail.providerName}`"
            type="text"
            rules="required"
            name="password"
          />
          <Field
            v-model="dataAccountDetail.startAt"
            :value="dataAccountDetail.startAt"
            label="Start At"
            input-type="DatePicker"
            name="startAt"
            rules="required"
          />
          <Field
            v-model="dataAccountDetail.paymentAt"
            :value="dataAccountDetail.paymentAt"
            label="Payment At"
            input-type="DatePicker"
            name="paymentAt"
            rules="required"
          />
          <Toggle
            v-model="dataAccountDetail.isHost"
            name="isHost"
            label="Have Userhost"
            :true-value="1"
            :false-value="0"
            :checked="dataAccountDetail.isHost === 1"
          />
        </Column>
      </Row>
      <h3 class="text-header mt-4">
        Payment
      </h3>
      <Row>
        <Column class="col-sm-6">
          <SelectOptions
            v-model.number="accountHolder"
            :init-value="accountHolder"
            input-type="SelectOptions"
            :data-list="PAYMENT_HOLDER"
            label="Payment Holder"
            name="paymentHolderCustomer"
            rules="required"
          />
          <Field
            v-model="dataAccountDetail.payment.accountPrice"
            class="mt-3"
            :value="dataAccountDetail.payment.accountPrice"
            label="Account Provider Price"
            name="accountProviderPrice"
            rules="required"
          />
          <Field
            v-model="dataAccountDetail.notes"
            class="mt-3"
            :value="dataAccountDetail.notes"
            label="Account Notes"
            name="accountNotes"
          />
        </Column>

        <Column class="col-sm-6">
          <div v-if="accountHolder == 1">
            <p class="m-0">
              Seakun Bank Account
            </p>
            <v-select
              v-model="dataAccountDetail.payment.paymentAdmin"
              class="mt-2 mb-3 w-100"
              label="text"
              :options="seakunPaymentList"
              @search="onSearchSeakunPayment"
            >
              <template slot="no-options">
                type to search bank
              </template>
              <template slot="option" slot-scope="option">
                <div class="d-center">
                  {{ option.text }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">
                  {{ option.text }}
                </div>
              </template>
              <template #search="{attributes, events}">
                <input
                  class="vs__search"
                  :required="!dataAccountDetail.payment.paymentAdmin"
                  v-bind="attributes"
                  v-on="events"
                >
              </template>
            </v-select>
          </div>

          <div v-if="accountHolder == 0">
            <SelectOptions
              v-model="dataAccountDetail.payment.paymentCustomerBank"
              :init-value="dataAccountDetail.payment.paymentCustomerBank"
              :data-list="customerBank"
              input-type="SelectOptions"
              label="Bank"
              name="bank"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.payment.paymentCustomerName"
              class="mt-3"
              :value="dataAccountDetail.payment.paymentCustomerName"
              label="Account Name"
              name="accountName"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.payment.paymentCustomerAccount"
              :value="dataAccountDetail.payment.paymentCustomerAccount"
              label="Account Number"
              name="accountNumber"
              rules="required"
            />
          </div>

          <div v-if="dataAccountDetail.disney.uid">
            <Field
              v-model="dataAccountDetail.disney.phoneNumber"
              :value="dataAccountDetail.disney.phoneNumber"
              label="Disney Account Phone Number"
              name="phoneNumber"
              rules="required"
            />
            <Toggle
              v-model="dataAccountDetail.disney.isSeakun"
              name="isSeakun"
              label="Seakun Phone Number"
              :true-value="1"
              :false-value="0"
              :checked="dataAccountDetail.disney.isSeakun === 1"
            />
          </div>

          <div v-else-if="dataAccountDetail.netflix.uid">
            <Field
              v-model="dataAccountDetail.netflix.pinAdmin"
              :value="dataAccountDetail.netflix.pinAdmin"
              label="Pin Admin"
              name="pinAdmin"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.netflix.hostIdCard"
              :value="dataAccountDetail.netflix.hostIdCard"
              label="Netflix Host Id Card (optional)"
              name="hostIdCard"
            />
          </div>

          <div v-else-if="dataAccountDetail.spotify.uid">
            <Field
              v-model="dataAccountDetail.spotify.invitationLink"
              :value="dataAccountDetail.spotify.invitationLink"
              label="Spotify Invitation Link"
              name="invitationLink"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.spotify.searchAddress"
              :value="dataAccountDetail.spotify.searchAddress"
              label="Search Address"
              name="searchAddress"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.spotify.fullAddress"
              :value="dataAccountDetail.spotify.fullAddress"
              label="Spotify Full Address"
              name="fullAddress"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.hbo.uid">
            <Field
              v-model="dataAccountDetail.hbo.pinHbo"
              :value="dataAccountDetail.hbo.pinHbo"
              label="Pin Hbo"
              name="pinHbo"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.zoom.uid">
            <Field
              v-model="dataAccountDetail.zoom.linkZoom"
              :value="dataAccountDetail.zoom.linkZoom"
              label="Link Zoom"
              name="linkZoom"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.duolingo.uid">
            <Field
              v-model="dataAccountDetail.duolingo.linkDuolingo"
              :value="dataAccountDetail.duolingo.linkDuolingo"
              label="Link Duolingo"
              name="linkDuolingo"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.tiktokMusic.uid">
            <Field
              v-model="dataAccountDetail.tiktokMusic.invitationLink"
              :value="dataAccountDetail.tiktokMusic.invitationLink"
              label="Tiktok Music Invitation Link"
              name="invitationLink"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.tiktokMusic.address"
              :value="dataAccountDetail.tiktokMusic.address"
              label="Tiktok Music Address"
              name="address"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.primeVideo.uid">
            <Field
              v-model="dataAccountDetail.primeVideo.profileAdmin"
              :value="dataAccountDetail.primeVideo.profileAdmin"
              label="Profile Admin"
              name="profileAdmin"
              rules="required"
            />
            <Field
              v-model="dataAccountDetail.primeVideo.pinAdmin"
              :value="dataAccountDetail.primeVideo.pinAdmin"
              label="Pin Admin"
              name="pinAdmin"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.strava.uid">
            <Field
              v-model="dataAccountDetail.strava.phoneNumber"
              :value="dataAccountDetail.strava.phoneNumber"
              label="Strava Account Phone Number"
              name="phoneNumber"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.catchplay.uid">
            <Field
              v-model="dataAccountDetail.catchplay.linkInvitation"
              :value="dataAccountDetail.catchplay.linkInvitation"
              label="Catchplay Invitation Link"
              name="linkInvitation"
              rules="required"
            />
          </div>

          <div v-else-if="dataAccountDetail.kahootOne.uid">
            <Field
              v-model="dataAccountDetail.kahootOne.linkInvitation"
              :value="dataAccountDetail.kahootOne.linkInvitation"
              label="Kahoot One Invitation Link"
              name="linkInvitation"
              rules="required"
            />
          </div>
        </Column>
      </row>
    </div>

    <div class="modal-footer justify-content-between">
      <Button
        type="button"
        variant="primary"
        @click="handleSubmit(onSubmitCreateAccount)"
      >
        Save changes
      </Button>
    </div>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import {
  Row,
  Column
} from 'components/grid/'
import { Field } from 'components/field'
import SelectOptions from 'components/input/select-options'
import Toggle from 'components/input/togle'
import { ACCOUNT_STATUS, PAYMENT_STATUS, PAYMENT_HOLDER } from 'master/constants/referential'
import moment from 'moment'
import debounce from 'shared/helper/utils/debounce'
import MasterService from 'master/services'
import AutoComplete from 'components/dropdown/auto-complete.vue'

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
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Field,
    SelectOptions,
    Button,
    Row,
    Column,
    Toggle,
    AutoComplete
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreateProvider: {
      type: Boolean,
      default: false
    },
    emailList: {
      type: Array,
      default: () => ([])
    },
    customerBank: {
      type: Array,
      default: () => ([])
    },
    providerList: {
      type: Array,
      default: () => ([])
    },
    dataAccount: {
      type: Object,
      default: () => ({})
    },
    paymentBankSeakun: {
      type: Array,
      default: () => ([])
    },
    isEdit: {
      type: Boolean,
      default: false
    },
    packageList: {
      type: Array,
      default: () => ([])
    }
  },
  data: () => ({
    MasterService,
    ACCOUNT_STATUS,
    PAYMENT_STATUS,
    PAYMENT_HOLDER,
    accountHolder: 0,
    haveUserHost: 0,
    dataAccountDetail: {
      providerUid: '',
      packageUid: '',
      providerName: '',
      seakunEmailUid: '',
      seakunEmailPassword: '',
      password: '',
      group: '',
      startAt: '',
      isHost: null,
      paymentAt: '',
      status: 1,
      notes: '',
      seakunEmail: null,
      payment: {
        uid: '',
        accountPrice: 0,
        status: '',
        paymentAdmin: null,
        paymentCustomerName: null,
        paymentCustomerBank: null,
        paymentCustomerAccount: null
      },
      netflix: {
        uid: null,
        pinAdmin: null,
        hostIdCard: null
      },
      spotify: {
        uid: null,
        invitationLink: null,
        searchAddress: null,
        fullAddress: null
      },
      disney: {
        uid: null,
        phoneNumber: null,
        isSeakun: null
      },
      hbo: {
        uid: null,
        pinHbo: null
      },
      zoom: {
        uid: null,
        linkZoom: null
      },
      duolingo: {
        uid: null,
        linkDuolingo: null
      },
      tiktokMusic: {
        uid: null,
        invitationLink: null,
        address: null
      },
      primeVideo: {
        uid: null,
        profileAdmin: null,
        pinAdmin: null
      },
      strava: {
        uid: null,
        phoneNumber: null
      },
      catchplay: {
        uid: null,
        linkInvitation: null
      },
      kahootOne: {
        uid: null,
        linkInvitation: null
      }

    },
    existingEmail: null,
    filterSeakunEmail: {
      page: 1,
      limit: 100,
      keyword: '',
      exclude: null
    },
    seakunEmailList: [],
    filterSeakunPayment: {
      page: 1,
      limit: 200,
      keyword: ''
    },
    seakunPaymentList: [],
    seakunPaymentData: {},
    packageDetail: null
  }),
  watch: {
    dataAccount (value) {
      if (value) {
        this.setUpValueForm(value)
        if (value.email) {
          this.dataAccountDetail.seakunEmail = value.email
        }
        if (value?.package) {
          this.packageDetail = value?.package
        }
      }
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    fetchSearchSeakunEmail: debounce(async function (search, loading) {
      const { MasterService } = this
      if (search.length) {
        this.filterSeakunEmail = {
          ...this.filterSeakunEmail,
          keyword: search,
          exclude: this.dataAccount.providerUid
        }
        try {
          loading(true)
          const fetchGetEmail = await MasterService.getEmailAvailable(this.filterSeakunEmail)
          const { data } = fetchGetEmail.data
          if (data) {
            const result = data.map((email) => {
              return {
                uid: email.uid,
                email: email.email,
                password: email.password
              }
            })
            if (this.existingEmail) {
              const existing = {
                uid: this.existingEmail.uid,
                email: this.existingEmail.email,
                password: this.existingEmail.password
              }
              this.seakunEmailList = [existing, ...result]
            } else {
              this.seakunEmailList = result
            }
          }
        } catch (error) {
          console.log(error)
        }
        loading(false)
      }
    }, 350),
    onSearchEmail (search, loading) {
      if (search.length) {
        this.fetchSearchSeakunEmail(search, loading)
      }
    },
    fetchSearchSeakunPayment: debounce(async function (search, loading) {
      const { MasterService } = this
      if (search.length) {
        this.filterSeakunPayment = {
          ...this.filterSeakunPayment,
          keyword: search
        }
        try {
          loading(true)
          const { page, limit, keyword } = this.filterSeakunPayment
          const fetchGetPayment = await MasterService.getPaymentBankSeakun(page, limit, keyword)
          const { data } = fetchGetPayment.data
          if (data) {
            const result = data.map((bank) => {
              return {
                value: bank.uid,
                text: `${bank.bank.value} - ${bank.bankAccountName} ${bank.cardType.value ? `- ${bank.cardType.value}` : ''} - ${bank.bankAccountNumber}`,
                name: bank.bank.value
              }
            })
            this.seakunPaymentList = result
          }
        } catch (error) {
          console.log(error)
        }
        loading(false)
      }
    }, 350),
    onSearchSeakunPayment (search, loading) {
      if (search.length) {
        this.fetchSearchSeakunPayment(search, loading)
      }
    },
    setUpValueForm (value) {
      this.accountHolder = value.payment.paymentAdmin ? 1 : 0
      let tempValueForm = {}
      tempValueForm = {
        ...this.dataAccountDetail,
        providerUid: value.providerUid,
        providerName: value.providerName,
        providerCode: value.providerCode,
        seakunEmailUid: value.email?.uid,
        seakunEmailPassword: value.email?.password,
        password: value.password,
        group: value.accountGroup[0].group,
        isHost: value.accountGroup[0].isHost,
        startAt: moment.unix(value.startAt).format('YYYY-MM-DD'),
        paymentAt: moment.unix(value.paymentAt).format('YYYY-MM-DD'),
        status: value.status.refId,
        notes: value.notes,
        seakunEmail: value.email,
        payment: {
          uid: value.payment.uid,
          paymentAdmin: value.payment.paymentAdmin,
          accountPrice: value.payment.accountPrice,
          status: value.payment.status.refId,
          paymentCustomerName: value.payment.paymentCustomerName,
          paymentCustomerBank: value.payment.paymentCustomerBank.uid,
          paymentCustomerAccount: value.payment.paymentCustomerAccount
        },
        netflix: {
          uid: value.netflix?.uid,
          pinAdmin: value.netflix?.pin,
          hostIdCard: value.netflix?.hostIdCard
        },
        spotify: {
          uid: value.spotify?.uid,
          invitationLink: value.spotify?.invitationLink,
          searchAddress: value.spotify?.searchAddress,
          fullAddress: value.spotify?.fullAddress
        },
        disney: {
          uid: value.disney?.uid,
          phoneNumber: value.disney?.phoneNumber,
          isSeakun: value.disney?.isSeakun
        },
        hbo: {
          uid: value.hbo?.uid,
          pinHbo: value.hbo?.pinHbo
        },
        zoom: {
          uid: value.zoom?.uid,
          linkZoom: value.zoom?.linkZoom
        },
        duolingo: {
          uid: value.duolingo?.uid,
          linkDuolingo: value.duolingo?.linkDuolingo
        },
        tiktokMusic: {
          uid: value.tiktokMusic?.uid,
          invitationLink: value.tiktokMusic?.invitationLink,
          address: value.tiktokMusic?.address
        },
        primeVideo: {
          uid: value.primeVideo?.uid,
          profileAdmin: value.primeVideo?.profileAdmin,
          pinAdmin: value.primeVideo?.pin
        },
        strava: {
          uid: value.strava?.uid,
          phoneNumber: value.strava?.phoneNumber
        },
        catchplay: {
          uid: value.catchPlay?.uid,
          linkInvitation: value.catchPlay?.linkInvitation
        },
        kahootOne: {
          uid: value.kahootOne?.uid,
          linkInvitation: value.kahootOne?.linkInvitation
        }

      }
      const findHost = value.accountGroup.some(member => member.isHost === 1)
      tempValueForm = {
        ...tempValueForm,
        isHost: findHost ? 1 : 0
      }
      this.haveUserHost = findHost ? 1 : 0
      this.dataAccountDetail = tempValueForm
      if (value.email) {
        this.existingEmail = {
          uid: value.email.uid,
          email: value.email.email,
          password: value.email.password
        }
      }
      if (value.payment.paymentAdmin) {
        this.seakunPaymentData = {
          value: value.payment.paymentAdmin,
          text: `${value.payment.bankDetail.value} - ${value.payment.seakunBankAccountName} ${value.payment.seakunBankCardType ? value.payment.seakunBankCardType : ''} - ${value.payment.seakunBankAccountNumber}`,
          name: value.payment.bankDetail.value
        }
        this.dataAccountDetail.payment.paymentAdmin = this.seakunPaymentData
      }
    },
    onSubmitCreateAccount () {
      if (this.accountHolder === 1) {
        this.dataAccountDetail.payment.paymentCustomerName = null
        this.dataAccountDetail.payment.paymentCustomerBank = null
        this.dataAccountDetail.payment.paymentCustomerAccount = null
      } else if (this.accountHolder === 0) {
        this.dataAccountDetail.payment.paymentAdmin = null
      }
      this.dataAccountDetail.payment.accountPrice = parseInt(this.dataAccountDetail.payment.accountPrice)
      const { providerUid, seakunEmail, password, group, startAt, paymentAt, isHost, payment, status, notes, netflix, spotify, disney, hbo, zoom, duolingo, tiktokMusic, primeVideo, catchplay, strava, kahootOne, packageUid } = this.dataAccountDetail

      const paramsCreateAccount = {
        providerUid,
        providerCode: this.dataAccountDetail.providerCode,
        packageUid: packageUid || null,
        seakunEmailUid: seakunEmail?.uid,
        password,
        startAt,
        isHost,
        isHostChange: isHost === this.haveUserHost ? 0 : 1,
        paymentAt,
        payment: { ...payment, paymentAdmin: payment.paymentAdmin ? payment.paymentAdmin.value : null },
        netflix,
        spotify,
        disney,
        status,
        notes: notes === '' ? '-' : notes,
        group,
        hbo,
        zoom,
        duolingo,
        tiktokMusic,
        primeVideo,
        catchplay,
        strava,
        kahootOne
      }

      this.$emit('onSubmitUpdateAccount', this.dataAccount.uid, paramsCreateAccount)
    },
    clickCopyHandler (target) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(target).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(target)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    },
    onSelectPackage (data) {
      const { memberLimit, providerPrice } = data
      this.packageDetail.memberLimit = memberLimit
      this.dataAccountDetail.payment.accountPrice = providerPrice
      this.dataAccountDetail.packageUid = data.value
    }
  }
}
</script>

<style>
.card {
  overflow: visible !important;
}
</style>
