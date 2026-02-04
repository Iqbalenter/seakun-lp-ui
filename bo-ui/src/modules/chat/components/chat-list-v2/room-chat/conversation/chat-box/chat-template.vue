<template>
  <div id="template-chat" class="template__wrapper">
    <div v-if="templateChat.list.length == 0 && isLoading" class="not__found">
      Loading..
    </div>
    <div v-else>
      <div v-if="templateChat.list.length > 0" ref="templateList" class="template__list" @scroll="handleScroll">
        <section v-for="(item,id) in templateChat.list" :key="id" class="template__item" @click="$emit('onSelectTemplate',item)">
          <p>{{ id + 1 }}. {{ item.title }}</p>
        </section>
      </div>
      <div v-else class="not__found">
        Template tidak ditemukan
      </div>
    </div>
    <div class="input__wrapper">
      <input v-model="params.keyword" type="text" placeholder="Ketik untuk mencari template.." class="search" @input="handleSearch">
    </div>
  </div>
</template>

<script>
import axios from 'axios'
import CustomerService from '../../../../../services/index'
export default {
  data () {
    return {
      Service: null,
      isLoading: false,
      params: {
        page: 1,
        limit: 10,
        keyword: ''
      },
      searchTimeOut: 0,
      templateChat: {
        list: [],
        pagination: {}
      }
    }
  },
  created () {
    this.Service = new CustomerService(this)
  },
  mounted () {
    this.getChatTemplate()
  },
  methods: {
    async  getChatTemplate () {
      this.isLoading = true
      try {
        const chatTemplateRes = await this.Service.getChatTemplate(this.params)
        const { data, pagination } = chatTemplateRes.data
        this.templateChat = {
          list: [...this.templateChat.list, ...data],
          pagination
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoading = false
    },
    async  urlToBlob (fileUrl) {
      try {
        const response = await axios.get(fileUrl, { responseType: 'blob' })

        // const newBlob = new Blob([response.data], { type: 'application/pdf' })
        // const objectUrl = URL.createObjectURL(newBlob)

        // return objectUrl
      } catch (error) {
        console.error('Error fetching the file:', error)
        return null
      }
    },
    handleSearch (event) {
      clearTimeout(this.debounceTimer)

      this.debounceTimer = setTimeout(() => {
        this.templateChat = {
          list: [],
          pagination: {}
        }
        this.params = {
          ...this.params,
          page: 1
        }
        this.getChatTemplate()
      }, 400)
    },
    async handleScroll () {
      const scrollableDiv = this.$refs.templateList
      const { currentPage, numOfPages } = this.templateChat.pagination
      if (scrollableDiv.scrollTop + scrollableDiv.clientHeight >= scrollableDiv.scrollHeight - 1 && !this.isLoading) {
        if (currentPage < numOfPages) {
          this.templateChat.pagination = { page: currentPage + 1 }
          this.params = {
            ...this.params,
            page: currentPage + 1
          }
          await this.getChatTemplate()
        }
      }
    }
  }

}
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0
}
.template__wrapper{
  background-color: #E8FAF6;
 padding: 10px 16px;
 border-radius: 8px;
}
.input__wrapper{
  padding-top: 8px;
  border-top: 1px solid #CCE4DF;
}
.search{
  border: 1px solid #C5E4DF;
  padding: 8px 12px;
  font-size: 12px;
  color: #A0A3BD;
  width: 100%;
  outline: 2px solid transparent;
  border-radius: 6px;
}
.template__list{
  height: 206px;
  overflow: scroll;
  font-size: 12px;
  color: black;
  padding-top: 4px;
}

.template__list > * + *{
  margin-top: 12px;

}
.template__item:hover{
 color: #08A081;
 background-color: rgba($color: #08A081, $alpha: .1)

}
.template__item{
  padding: 7px 8px;
  cursor: pointer;
  border-radius: 4px;
}
.not__found{
  padding: 11px 8px;
  font-size: 12px;
  color: black;
  text-align: center;
}
</style>
