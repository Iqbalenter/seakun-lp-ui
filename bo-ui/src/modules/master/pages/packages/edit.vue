<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/package">Package</a>
                </li>
                <li class="breadcrumb-item">
                  <a href="#">Create Package</a>
                </li>
              </ol>
            </nav>
          </Column>
        </Row>
        <Row>
          <Column class="col-sm-6 mb-3">
            <h3 class="m-0 text-dark">
              Create Package
            </h3>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <ValidationObserver v-slot="{ handleSubmit }">
          <Card>
            <template #card-body>
              <Row>
                <Column class="col-sm-6">
                  <Field
                    v-model="createPackageData.providerUid"
                    :data-list="providerList"
                    :value="createPackageData.providerUid"
                    label="Provider"
                    input-type="SelectSearch"
                    name="provider"
                    rules="required"
                  />
                </Column>
              </Row>
              <Row>
                <Column class="col-sm-6">
                  <Field
                    v-model="createPackageData.name"
                    :data-list="providerList"
                    :value="createPackageData.name"
                    label="Name"
                    name="name"
                    rules="required"
                  />
                </Column>
              </Row>
              <Row>
                <Column class="col-sm-6">
                  <Field
                    v-model="createPackageData.notes"
                    :data-list="providerList"
                    :value="createPackageData.notes"
                    label="Notes"
                    name="notes"
                    rules="required"
                  />
                </Column>
              </Row>
              <Row class="mt-3 mb-3">
                <Column class="col-3">
                  <Toggle
                    v-model="createPackageData.isHost"
                    name="host"
                    label="Host"
                    :true-value="1"
                    :false-value="0"
                    :checked="createPackageData.isHost === 1"
                  />
                </Column>
                <Column class="col-3">
                  <Toggle
                    v-model="createPackageData.isActive"
                    name="active"
                    label="Active"
                    :true-value="1"
                    :false-value="0"
                    :checked="createPackageData.isActive === 1"
                  />
                </Column>
              </Row>
              <Row class="align-items-center">
                <Column class="col-sm-8 mb-3">
                  <p class="h3">
                    Variant
                  </p>
                </Column>
                <Column class="col-sm-4 d-flex justify-content-end">
                  <div>
                    <Button
                      type="button"
                      variant="primary"
                      @click="onChangeModalCreate"
                    >
                      Create Variant
                    </Button>
                  </div>
                </Column>
              </Row>
              <Row v-if="dataVariant.length == 0">
                <Column class="col-sm-12">
                  <div class="variant-container">
                    <Button
                      type="button"
                      variant="primary"
                      @click="onChangeModalCreate"
                    >
                      Create Variant
                    </Button>
                  </div>
                </Column>
              </Row>

              <Table
                v-else
                :variant-list="dataVariant"
                @onClickUpdateVariant="onClickUpdateVariant"
                @onClickRemoveVariant="onClickRemoveVariant"
                @onSubmitUpdatePackage="onSubmitUpdatePackage"
              />
            </template>
            <template #card-footer>
              <Button
                type="button"
                variant="primary"
                :is-loading="isLoadingCreatePackage"
                @click="handleSubmit(handelCreatePackage)"
              >
                Save
              </Button>
            </template>
          </Card>
        </ValidationObserver>
      </Container>
      <ModalCreate
        :show-modal-create="configModalCreateVariant.show"
        :data-variant="configModalCreateVariant.data"
        :is-edit="configModalCreateVariant.isEdit"
        :provider-list="providerList"
        @onSubmitVariant="onSubmitVariant"
        @onChangeModalCreate="onChangeModalCreate"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
    </section>
  </div>
</template>

<script>
import ModalCreate from 'master/components/packages/create/modal-create-variant'
import Table from 'master/components/packages/create/table-variant'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { ValidationObserver, extend } from 'vee-validate'
import { Tabs, Tab } from 'components/tabs/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import MasterService from 'master/services'
import { Field } from 'components/field'
import { ModalConfirmation } from 'components/modal'
import Toggle from 'components/input/togle'

export default {
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    ModalCreate,
    Tabs,
    Tab,
    Button,
    Input,
    Toggle,
    Field,
    ModalConfirmation,
    ValidationObserver
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramGetPackageList: {
      limit: 10,
      page: 1,
      providerUid: null
    },
    createPackageData: {
      providerUid: null,
      name: '',
      notes: '',
      isHost: false,
      isActive: false,
      packageVariants: ''
    },
    configModalCreateVariant: {
      show: false,
      data: {},
      isEdit: false
    },
    configModalRemovePackage: {
      data: {}
    },
    dataProvider: [],
    providerList: [],
    dataVariant: [],
    dataPackage: {},
    showModalCreate: false,
    showModalRemove: false,
    isLoadingGetPackageList: true,
    isLoadingCreatePackage: false,
    isLoadingRemovePackage: false
  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getProvider()
  },
  methods: {
    onChangeModalCreate (type) {
      const { configModalCreateVariant } = this
      this.configModalCreateVariant = {
        show: !configModalCreateVariant.show,
        isEdit: false,
        data: {}
      }
    },
    async getProvider () {
      const { MasterService } = this
      this.isLoadingCreateProvider = true
      try {
        const fetchGetProvider = await MasterService.getProvider({
          limit: 60,
          page: 1
        })
        if (fetchGetProvider.data) {
          const { data } = fetchGetProvider.data
          this.dataProvider = {
            ...data
          }
          this.providerList = data.map((value, index) => {
            return {
              ...value,
              value: value.uid,
              text: value.name
            }
          })
        } else {
          throw new Error(fetchGetProvider)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingCreateProvider = false
    },
    onClickUpdateVariant (index, variatnItem) {
      this.configModalCreateVariant = {
        show: true,
        data: { index, ...variatnItem },
        isEdit: true,
        index
      }
    },
    async onClickRemoveVariant (index, variantItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Variant',
        message: `Are you sure you want to delete this Package ${variantItem.name}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        const { dataVariant } = this
        if (dataVariant.length <= 1) {
          this.dataVariant = []
        } else {
          this.dataVariant.splice(index, 1)
        }
      }
    },
    async handelCreatePackage () {
      const { MasterService, createPackageData, dataVariant } = this
      this.isLoadingCreatePackage = true
      const params = {
        ...createPackageData,
        isActive: createPackageData.isActive ? 1 : 0,
        isHost: createPackageData.isHost ? 1 : 0,
        packageVariants: dataVariant
      }
      try {
        const fetchCreatePackage = await MasterService.createPackage(params)
        if (fetchCreatePackage.data) {
          this.$notifier.showMessage({ content: 'New Package is created', color: 'bg-success', title: 'Success' })
          this.$router.push('/master/packages')
        } else {
          throw new Error(fetchCreatePackage)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingCreatePackage = false
    },

    onSubmitVariant (isEdit, data) {
      const { dataVariant } = this
      if (isEdit) {
        const tempVariant = dataVariant.splice(data.index, 1, data)
        this.dataVariant = tempVariant
      } else {
        this.dataVariant = [...this.dataVariant, data]
      }
      this.configModalCreateVariant = {
        show: false,
        data: {},
        isEdit: false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
    .variant-container {
        width: 100%;
        height: 5em;
        border:1px solid #d2d6de;
        display: flex;
        justify-content: center;
        align-items: center;
    }

</style>
