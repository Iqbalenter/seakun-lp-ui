<template>
  <div>
    <Modal
      :is-show="showModalCreate"
      size="modal-xl"
      title="Create Account Group"
      @onClose="onCloseHandler"
    >
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Row>
            <Column class="col-sm-6">
              <Field
                v-model="dataAccountDetail.providerUid"
                :data-list="providerList"
                :value="dataAccountDetail.providerUid"
                :disabled="dataAccount.isEdit || isFromOrderPage"
                input-type="SelectSearch"
                label="Provider"
                name="provider"
                rules="required"
                @onClickOption="onClickOptionsProvider"
                @onChangeInput="checkInputProvider"
              />

              <AutoComplete
                v-model="dataAccountDetail.packageUid"
                label="Package"
                placeholder="Select package"
                :init-value="dataAccountDetail.packageUid"
                :option="packageList"
                class="mb-3"
                @onSelect="onSelectPackage"
              />

              <section v-if="packageDetail">
                <Field
                  v-model="packageDetail.name"
                  :value="packageDetail.name"
                  disabled
                  label="Package Name"
                />
                <Field
                  v-model="packageDetail.memberLimit"
                  :value="packageDetail.memberLimit"
                  disabled
                  label="Member Limit"
                />
              </section>
              <Field
                v-model.number="dataAccountDetail.status"
                :value="dataAccountDetail.status"
                input-type="SelectOptions"
                :data-list="ACCOUNT_STATUS"
                label="Account Status"
                name="accountStatus"
              />

              <Field
                v-model.number="dataAccountDetail.payment.status"
                :value="dataAccountDetail.payment.status"
                input-type="SelectOptions"
                :data-list="PAYMENT_STATUS"
                label="Payment Status"
                name="paymentStatus"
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
            <Column class="col-sm-6">
              <template v-if="providerSlug !== 'disney-hotstar'">
                <p class="m-0">
                  Email Account {{ dataAccountDetail.providerName }}
                </p>
                <div class="d-flex">
                  <v-select
                    v-model="dataAccountDetail.seakunEmail"
                    class="mt-2 mb-3 w-100"
                    label="email"
                    :options="seakunEmailList"
                    :disabled="!dataAccountDetail.providerUid"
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
                    <template #search="{ attributes, events }">
                      <input
                        class="vs__search"
                        :required="!dataAccountDetail.seakunEmail"
                        v-bind="attributes"
                        v-on="events"
                      >
                    </template>
                  </v-select>
                  <div
                    v-if="dataAccountDetail.seakunEmail"
                    role="button"
                    class="ml-3"
                    style="margin-top: 10px"
                    @click="
                      clickCopyHandler(dataAccountDetail.seakunEmail.email)
                    "
                  >
                    <img src="/images/atoms/copy.svg" alt="copy email">
                  </div>
                </div>

                <Field
                  v-model="dataAccountDetail.password"
                  :value="dataAccountDetail.password"
                  label="Password Account"
                  name="password"
                  rules="required"
                />
              </template>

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
            </Column>
          </Row>
          <h3 class="text-header">
            Payment
          </h3>
          <Row>
            <Column class="col-sm-6">
              <Field
                v-model.number="accountHolder"
                :value="accountHolder"
                input-type="SelectOptions"
                :data-list="PAYMENT_HOLDER"
                label="Payment Holder"
                name="paymentHolderCustomer"
              />
              <Field
                v-model="dataAccountDetail.payment.accountPrice"
                :value="dataAccountDetail.payment.accountPrice"
                label="Account Provider Price"
                name="accountProviderPrice"
                rules="required"
              />
              <Field
                v-model="dataAccountDetail.notes"
                :value="dataAccountDetail.notes"
                label="Account Notes"
                name="accountNotes"
              />
            </Column>

            <Column class="col-sm-6">
              <template v-if="accountHolder === 1">
                <div>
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
                    <template #search="{ attributes, events }">
                      <input
                        class="vs__search"
                        :required="!dataAccountDetail.payment.paymentAdmin"
                        v-bind="attributes"
                        v-on="events"
                      >
                    </template>
                  </v-select>
                </div>
              </template>
              <template v-else>
                <div>
                  <SelectOptions
                    v-model="dataAccountDetail.payment.paymentCustomerBank"
                    :data-list="paymentBankCustomer"
                    label="Bank"
                    name="bank"
                    :error="error"
                  />
                  <Field
                    v-model="dataAccountDetail.payment.paymentCustomerName"
                    :value="dataAccountDetail.payment.paymentCustomerName"
                    label="Account Name"
                    name="accountName"
                    rules="required"
                    class="mt-3"
                  />
                  <Field
                    v-model="dataAccountDetail.payment.paymentCustomerAccount"
                    :value="dataAccountDetail.payment.paymentCustomerAccount"
                    label="Account Number"
                    name="accountNumber"
                    rules="required"
                  />
                </div>
              </template>

              <template v-if="providerSlug === 'netflix'">
                <div>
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
                    label="Host Id Card (Optional)"
                    name="hostIdCard"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'disney-hotstar'">
                <div>
                  <Field
                    v-model="dataAccountDetail.disney.phoneNumber"
                    :value="dataAccountDetail.disney.phoneNumber"
                    label="Disney Account Phone Number"
                    name="phoneNumber"
                    rules="required"
                  />
                </div>
                <div>
                  <Toggle
                    v-model="dataAccountDetail.disney.isSeakun"
                    name="isSeakun"
                    label="Seakun Phone Number"
                    :true-value="1"
                    :false-value="0"
                    :checked="dataAccountDetail.disney.isSeakun === 1"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'spotify'">
                <div>
                  <Field
                    v-model="dataAccountDetail.spotify.password"
                    :value="dataAccountDetail.spotify.password"
                    label="Password Spotify"
                    name="passwordSpotify"
                    rules="required"
                  />
                  <Field
                    v-model="dataAccountDetail.spotify.invitationLink"
                    :value="dataAccountDetail.spotify.invitationLink"
                    label="Invitation Link"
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
                    label="Full Address"
                    name="fullAddress"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'hbo-go'">
                <div>
                  <Field
                    v-model="dataAccountDetail.hbo.pinHbo"
                    :value="dataAccountDetail.hbo.pinHbo"
                    label="Pin Hbo"
                    name="pinHbo"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'zoom'">
                <div>
                  <Field
                    v-model="dataAccountDetail.zoom.linkZoom"
                    :value="dataAccountDetail.zoom.linkZoom"
                    label="Link Zoom"
                    name="linkZoom"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'duolingo'">
                <div>
                  <Field
                    v-model="dataAccountDetail.duolingo.linkDuolingo"
                    :value="dataAccountDetail.duolingo.linkDuolingo"
                    label="Link Duolingo"
                    name="linkDuolingo"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'tiktok-music'">
                <div>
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
              </template>

              <template v-else-if="providerSlug === 'amazon-prime'">
                <div>
                  <Field
                    v-model="dataAccountDetail.primeVideo.profileAdmin"
                    :value="dataAccountDetail.primeVideo.profileAdmin"
                    label="Profile Admin"
                    name="profile"
                    rules="required"
                  />
                  <Field
                    v-model="dataAccountDetail.primeVideo.pinAdmin"
                    :value="dataAccountDetail.primeVideo.pinAdmin"
                    label="Pin Admin"
                    name="pin"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'strava'">
                <div>
                  <Field
                    v-model="dataAccountDetail.strava.phoneNumber"
                    :value="dataAccountDetail.strava.phoneNumber"
                    label="Strava Account Phone Number"
                    name="phoneNumber"
                    rules="required"
                  />
                </div>
              </template>

              <template v-else-if="providerSlug === 'catchplay'">
                <div>
                  <Field
                    v-model="dataAccountDetail.catchplay.linkInvitation"
                    :value="dataAccountDetail.catchplay.linkInvitation"
                    label="Catchplay Invitation Link"
                    name="linkInvitation"
                    rules="required"
                  />
                </div>
              </template>
              <template v-else-if="providerSlug === 'kahoot-one'">
                <div>
                  <Field
                    v-model="dataAccountDetail.kahootOne.linkInvitation"
                    :value="dataAccountDetail.kahootOne.linkInvitation"
                    label="Kahoot Invitation Link"
                    name="linkInvitation"
                    rules="required"
                  />
                </div>
              </template>
            </Column>
          </Row>
          <div class="modal-footer justify-content-between">
            <Button @click="onChangeModalCreate">
              Close
            </Button>
            <Button
              type="button"
              variant="primary"
              :disabled="isInvalidProvider"
              @click="handleSubmit(onSubmitCreateAccount)"
            >
              Create Group
            </Button>
          </div>
        </div>
      </ValidationObserver>
    </Modal>
    <ModalConfirmation ref="modalConfirmation" />
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal, ModalConfirmation } from 'components/modal'
import { Row, Column } from 'components/grid/'
import { Field } from 'components/field'
import {
  PAYMENT_TYPE,
  ACCOUNT_STATUS,
  PAYMENT_HOLDER,
  PAYMENT_STATUS
} from 'master/constants/referential'
import ObjectHelper from 'helper/utils/object'
import SelectOptions from 'components/input/select-options'
import Toggle from 'components/input/togle'
import debounce from 'shared/helper/utils/debounce'
import MasterService from 'master/services'
import AutoComplete from 'components/dropdown/auto-complete.vue'
import { toRupiah } from 'helper/utils/currency'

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
    Button,
    Modal,
    Row,
    Column,
    ModalConfirmation,
    SelectOptions,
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
    isLoadingEmailAvailable: {
      type: Boolean,
      default: true
    },
    emailList: {
      type: Array,
      default: () => []
    },
    providerList: {
      type: Array,
      default: () => []
    },
    dataAccount: {
      type: Object,
      default: () => ({})
    },
    paymentBankSeakun: {
      type: Array,
      default: () => []
    },
    paymentBankCustomer: {
      type: Array,
      default: () => []
    },
    isEdit: {
      type: Boolean,
      default: false
    },
    isFromOrderPage: {
      type: Boolean,
      default: false
    },
    providerUidFromOrder: {
      type: String,
      default: ''
    }
  },
  data: () => ({
    MasterService,
    PAYMENT_TYPE,
    ACCOUNT_STATUS,
    PAYMENT_HOLDER,
    PAYMENT_STATUS,
    accountHolder: 1,
    paymentCustomerBankUid: '',
    providerSlug: null,
    isInvalidProvider: false,
    error: {
      isError: false,
      message: 'This field is required'
    },
    dataAccountDetail: {
      providerUid: '',
      packageUid: '',
      seakunEmailUid: '',
      password: '',
      startAt: '',
      isHost: 0,
      paymentAt: '',
      status: 1,
      notes: '',
      payment: {
        status: 1,
        accountPrice: '',
        paymentAdmin: null, // seakunPaymentUid
        paymentCustomerName: null, // userhost customoer name
        paymentCustomerBank: null, // userhost customer bank name
        paymentCustomerAccount: null // userhost customer bank account number
      },
      netflix: {
        pinAdmin: null,
        hostIdCard: null
      },
      spotify: {
        password: null,
        invitationLink: null,
        searchAddress: null,
        fullAddress: null
      },
      disney: {
        phoneNumber: null,
        isSeakun: null
      },
      hbo: {
        pinHbo: null
      },
      zoom: {
        linkZoom: null
      },
      duolingo: {
        linkDuolingo: null
      },
      tiktokMusic: {
        invitationLink: null,
        address: null
      },
      primeVideo: {
        profileAdmin: null,
        pinAdmin: null
      },
      strava: {
        phoneNumber: null
      },
      catchplay: {
        linkInvitation: null
      },
      kahootOne: {
        linkInvitation: null
      },
      seakunEmail: null
    },
    dataDefaultAccountDetail: {
      providerUid: '',
      seakunEmailUid: '',
      password: '',
      startAt: '',
      isHost: 0,
      paymentAt: '',
      status: 1,
      notes: '',
      payment: {
        status: 1,
        accountPrice: '',
        paymentAdmin: null, // seakunPaymentUid
        paymentCustomerName: null, // userhost customoer name
        paymentCustomerBank: null, // userhost customer bank name
        paymentCustomerAccount: null // userhost customer bank account number
      },
      netflix: {
        pinAdmin: null,
        hostIdCard: null
      },
      spotify: {
        password: null,
        invitationLink: null,
        searchAddress: null,
        fullAddress: null
      },
      disney: {
        phoneNumber: null,
        isSeakun: null
      },
      hbo: {
        pinHbo: null
      },
      zoom: {
        linkZoom: null
      },
      duolingo: {
        linkDuolingo: null
      },
      tiktokMusic: {
        invitationLink: null,
        address: null
      },
      primeVideo: {
        profileAdmin: null,
        pinAdmin: null
      },
      strava: {
        phoneNumber: null
      },
      catchplay: {
        linkInvitation: null
      },
      seakunEmail: null
    },
    hostPaymentHolder: [
      'netflix',
      'disney-hotstar',
      'apple-one',
      'apple-one-premier',
      'apple-music',
      'apple-tv'
    ],
    filterSeakunEmail: {
      page: 1,
      limit: 10,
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
    isFetchingPackageByUid: false,
    packageList: [],
    packageDetail: null
  }),
  watch: {
    providerUidFromOrder (value) {
      this.dataAccountDetail.providerUid = value
      this.$emit('getEmailAvailable', value)
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    toRupiah,
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { dataAccountDetail, dataDefaultAccountDetail } = this
      const formIsChange = !ObjectHelper.isEquals(
        dataAccountDetail,
        dataDefaultAccountDetail
      )
      if (formIsChange) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message:
            'Apakah kamu yakin membatalkan menambahkan Group? Data akan tidak tersimpan jika dibatalkan',
          okButton: 'Iya Yakin',
          cancelButton: 'Tidak'
        })
        if (confirmation) {
          this.$emit('onChangeModalCreate')
        }
      } else {
        this.$emit('onChangeModalCreate')
      }
    },
    onSubmitCreateAccount () {
      if (
        this.accountHolder === 0 &&
        this.dataAccountDetail.payment.paymentCustomerBank === null
      ) {
        this.error.isError = true
      } else {
        this.dataAccountDetail.payment.accountPrice = parseInt(
          this.dataAccountDetail.payment.accountPrice
        )
        const {
          providerUid,
          packageUid,
          seakunEmail,
          password,
          isHost,
          startAt,
          paymentAt,
          status,
          notes,
          payment,
          netflix,
          spotify,
          disney,
          hbo,
          zoom,
          duolingo,
          tiktokMusic,
          primeVideo,
          catchplay,
          strava,
          kahootOne
        } = this.dataAccountDetail
        const paramsCreateAccount = {
          providerUid,
          packageUid,
          seakunEmailUid: seakunEmail?.uid,
          password,
          startAt,
          isHost,
          paymentAt,
          status,
          notes: notes === '' ? '-' : notes,
          payment: {
            ...payment,
            paymentAdmin: payment.paymentAdmin
              ? payment.paymentAdmin.value
              : null
          },
          netflix,
          spotify,
          disney,
          hbo,
          zoom,
          duolingo,
          tiktokMusic,
          primeVideo,
          catchplay,
          strava,
          kahootOne
        }

        this.$emit('onSubmitCreateAccount', paramsCreateAccount)
      }
    },
    onClickCustomerBank (item) {
      this.dataAccountDetail = {
        ...this.dataAccountDetail,
        payment: {
          ...this.dataAccountDetail.payment,
          paymentCustomerBank: item.value
        }
      }
    },
    onSelectPackage (item) {
      this.packageDetail = item
      this.dataAccountDetail.packageUid = item.value
      this.dataAccountDetail.payment.accountPrice = item.providerPrice
    },
    onClickOptionsProvider (item) {
      if (item) {
        this.packageDetail = null
        this.dataAccountDetail.packageUid = ''
        this.dataAccountDetail.payment.accountPrice = null
        this.packageList = []
        this.getPackageByUid(item.value)
        this.dataAccountDetail = {
          ...this.dataAccountDetail,
          providerUid: item.value
        }
        this.providerSlug = item.slug
        if (this.hostPaymentHolder.includes(item.slug)) {
          this.accountHolder = 0
        } else {
          this.accountHolder = 1
        }
        if (
          this.providerSlug === 'netflix' ||
          this.providerSlug === 'disney-hotstar'
        ) {
          this.dataAccountDetail.isHost = 1
        } else {
          this.dataAccountDetail.isHost = 0
        }
      }
    },

    checkInputProvider (value) {
      const newArr = []
      this.providerList.forEach((element) => {
        newArr.push(element.text)
      })
      if (!newArr.includes(value)) {
        this.isInvalidProvider = true
      } else {
        this.isInvalidProvider = false
      }
    },
    async getPackageByUid (uid) {
      try {
        this.isFetchingPackageByUid = true
        const params = {
          limit: 10,
          page: 1,
          providerUid: uid
        }
        const fetchRes = await this.MasterService.getPackage(params)
        const data = fetchRes?.data?.data
        if (data) {
          const packageFormat = data.map(item => ({
            ...item,
            text: item?.name,
            key: `${item?.name} (${item.memberLimit} Member) - ${this.toRupiah(item.providerPrice)} `,
            value: item?.uid,
            slug: item?.providerSuffix
          }))
          this.packageList = packageFormat
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingPackageByUid = false
      }
    },
    fetchSearchSeakunEmail: debounce(async function (search, loading) {
      const { MasterService } = this
      if (search.length) {
        this.filterSeakunEmail = {
          ...this.filterSeakunEmail,
          keyword: search,
          exclude: this.dataAccountDetail.providerUid
        }
        try {
          loading(true)
          const fetchGetEmail = await MasterService.getEmailAvailable(
            this.filterSeakunEmail
          )
          const { data } = fetchGetEmail.data
          if (data) {
            const result = data.map((email) => {
              return {
                uid: email.uid,
                email: email.email
              }
            })
            this.seakunEmailList = result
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
          const fetchGetPayment = await MasterService.getPaymentBankSeakun(
            page,
            limit,
            keyword
          )
          const { data } = fetchGetPayment.data
          if (data) {
            const result = data.map((bank) => {
              return {
                value: bank.uid,
                text: `${bank.bank.value} - ${bank.bankAccountName} ${
                  bank.cardType.value ? `- ${bank.cardType.value}` : ''
                } - ${bank.bankAccountNumber}`,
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
    clickCopyHandler (target) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(target).then(
          () => {
            this.$notifier.showMessage({
              content: 'Copied to clipboard',
              color: 'bg-success',
              title: 'Success'
            })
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
          this.$notifier.showMessage({
            content: 'Copied to clipboard',
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    }
  }
}
</script>

<style></style>
