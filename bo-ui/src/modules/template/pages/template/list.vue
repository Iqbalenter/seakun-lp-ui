<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Whatsapp Template
            </h1>
          </Column>
          <Column class="col-sm-6">
            <Button class="float-right" @click="onCLickAddTemplate">
              Add template
            </Button>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <Row>
              <Column class="col-sm-10">
                <Tabs>
                  <Tab v-for="(status, id) in ORDER_STATUS" :key="id" :active="status.id === activeTab" @click="onClickTabTemplate(status.id)">
                    {{ status.name }}
                  </Tab>
                </Tabs>
              </Column>
            </Row>
            <Row class="mt-3">
              <Provider :is-hide-all-btn="true" transform="none" :init-value="paramGetTemplateList.providerUid" @onSelectProvider="onSelectProvider" />
            </Row>
          </template>
          <template #card-body>
            <TemplateList
              :data-template-list="templateList"
              :data-variables="templateVariables"
              :is-loading="isLoadingTemplateList"
              :is-loading-variable="isLoadingVariable"
              @clickCopyHandler="clickCopyHandler"
              @onClickEdit="onClickEdit"
              @onClickCancel="onClickCancel"
              @editTemplate="showModalConfirmation"
            />
          </template>
        </Card>
      </Container>
    </section>
    <ModalCreateTemplate
      :is-loading="isLoadingCreateTemplate"
      :show-modal-create-template="isShowModalCreate"
      :data-variables="templateVariables"
      :provider-list="providerList"
      @onClose="onCloseModalCreate"
      @clickCopyHandler="clickCopyHandler"
      @createTemplate="showModalConfirmation"
    />
    <ModalConfirmation
      :show-modal-confirmation-pin="isShowModalConfirmation"
      @onSubmitConfirmPin="onSubmitConfirmPin"
      @onClose="onCloseModalConfirmation"
    />
  </div>
</template>

<script>
import { ORDER_STATUS } from 'template/constant/referential.js'
import TemplateList from 'template/components/template-list'
import ModalConfirmation from 'template/components/modal-confirmation-pin'
import ModalCreateTemplate from 'template/components/modal-create-template'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { Tabs, Tab } from 'components/tabs/'
import Card from 'components/card/card'
import Button from 'components/button'
import MasterService from 'master/services'
import NotificationService from 'template/services'
import { mapGetters } from 'vuex'
import Provider from 'components/select-option/provider.vue'

export default {
  name: 'Reminder',
  components: {
    Button,
    Container,
    Row,
    Column,
    Tabs,
    Tab,
    Card,
    TemplateList,
    ModalCreateTemplate,
    ModalConfirmation,
    Provider
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    MasterService,
    NotificationService,
    ORDER_STATUS,
    templateVariables: [],
    isShowModalCreate: false,
    activeTab: 7,
    paramGetTemplateList: {
      providerUid: '',
      orderStatusId: 7,
      limit: 10,
      page: 1
    },
    templateList: [],
    payloadTemplate: {},
    isLoadingTemplateList: false,
    isLoadingVariable: true,
    isLoadingCreateTemplate: false,
    isShowModalConfirmation: false
  }),
  computed: {
    ...mapGetters({
      provider: 'Provider/getProvider',
      providerList: 'Provider/getProviderDropDown'
    })
  },
  watch: {
    $route (to, from) {
      const { providerUid } = to.query
      if (to.query.providerUid !== from.query.providerUid) {
        this.paramGetTemplateList = {
          ...this.paramGetTemplateList,
          providerUid
        }

        this.getTemplateList(this.paramGetTemplateList)
      }
    }
  },
  mounted () {
    const { providerUid } = this.$route.query
    this.paramGetTemplateList.providerUid = providerUid
    this.MasterService = new MasterService(this)
    this.NotificationService = new NotificationService(this)
    this.getTemplateVariable()
    // this.getTemplateList(this.paramGetTemplateList)
  },
  methods: {
    async getTemplateList () {
      this.isLoadingTemplateList = true
      const { NotificationService } = this
      try {
        const fetchGetTemplates = await NotificationService.getTemplateList(this.paramGetTemplateList)
        if (fetchGetTemplates.data) {
          this.templateList = fetchGetTemplates.data.data
          this.templateList = this.templateList.map((item) => {
            return {
              ...item,
              isEdit: false
            }
          })
        } else {
          throw new Error(fetchGetTemplates)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingTemplateList = false
    },
    async getTemplateVariable () {
      this.isLoadingVariable = true
      const { NotificationService } = this
      try {
        const fetchGetVariables = await NotificationService.getTemplateParam()
        if (fetchGetVariables.data) {
          this.templateVariables = fetchGetVariables.data.data.sort()
        } else {
          throw new Error(fetchGetVariables)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingVariable = false
    },
    showModalConfirmation (payload) {
      this.payloadTemplate = payload
      this.isShowModalConfirmation = true
    },
    onCloseModalConfirmation () {
      this.isShowModalConfirmation = false
    },
    onSubmitConfirmPin () {
      this.isShowModalConfirmation = false
      if (this.payloadTemplate.isEdit) {
        this.editTemplate(this.payloadTemplate)
      } else {
        this.createTemplate(this.payloadTemplate)
      }
    },
    async editTemplate (dataTemplate) {
      this.isLoadingTemplateList = true
      const { NotificationService } = this
      try {
        const fetchEditTemplates = await NotificationService.editTemplate(dataTemplate.uid, dataTemplate)
        if (fetchEditTemplates.data) {
          this.$notifier.showMessage({ content: 'Template is updated successfully', color: 'bg-success', title: 'Success' })
          this.getTemplateList()
        } else {
          throw new Error(fetchEditTemplates)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
    },
    async createTemplate (dataTemplate) {
      this.isLoadingCreateTemplate = true
      const { NotificationService } = this
      try {
        const fetchCreateTemplates = await NotificationService.addTemplate(dataTemplate)
        if (fetchCreateTemplates.data) {
          this.$notifier.showMessage({ content: 'Template is added successfully', color: 'bg-success', title: 'Success' })
          this.getTemplateList()
          this.isShowModalCreate = false
        } else {
          throw new Error(fetchCreateTemplates)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingCreateTemplate = false
    },
    onCLickAddTemplate () {
      this.isShowModalCreate = true
    },
    onCloseModalCreate () {
      this.isShowModalCreate = false
    },
    onClickTabTemplate (id) {
      this.activeTab = id
      this.paramGetTemplateList = {
        ...this.paramGetTemplateList,
        orderStatusId: id
      }
      this.getTemplateList()
    },
    onClickEdit (template) {
      template.isEdit = true
    },
    onClickCancel (template) {
      template.isEdit = false
    },
    clickCopyHandler (reminder) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(reminder).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(reminder)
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
    onSelectProvider (data) {
      const providerUid = data.uid
      this.paramGetTemplateList = {
        ...this.paramGetTemplateList,
        providerUid
      }
      this.$router.push({
        query: {
          providerUid
        }
      })
    }
  }
}
</script>

<style>

</style>
