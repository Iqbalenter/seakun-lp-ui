<template>
  <div class="p-5" style="overflow: hidden;">
    <Row class="pb-4 justify-content-between align-items-center">
      <Column class="col-md-10">
        <Row class="mb-n3 mt-n4">
          <Column class="col-4">
            <InputSearch
              v-model="paramBlogList.keyword"
              placeholder="Search title"
              @enterKey="getBlogList"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="paramBlogList.category"
              variant="high"
              title="All categories"
              :data-list="categoryList"
              @chooseOption="onSelectCategory"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="paramBlogList.status"
              variant="high"
              title="All status"
              :data-list="listFilterStatus"
              @chooseOption="onSelectStatus"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="paramBlogList.isActive"
              variant="high"
              title="All state"
              :data-list="listFilterIsActive"
              @chooseOption="onSelectState"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="paramBlogList.isPopular"
              variant="high"
              :data-list="listFilterOrderBy"
              @chooseOption="onSelectOrderBy"
            />
          </Column>
        </Row>
      </Column>
      <Column class="col-md-2">
        <Button variant="primary" size="md" class="float-right" @click="onClickNewPost">
          New Post
        </Button>
      </Column>
    </Row>

    <div v-if="isLoadingBlogList">
      <BlogCardLoading />
      <BlogCardLoading />
      <BlogCardLoading />
    </div>
    <div v-else>
      <BlogCard
        v-for="(blog, id) in blogList.list"
        :key="id"
        :blog="blog"
        @applyAction="applyAction"
      />
    </div>

    <div v-if="!isLoadingBlogList && blogList && blogList.list && blogList.list.length > 0" class="">
      <Pagination
        :page="blogList.pagination.currentPage"
        :length="blogList.pagination.numOfPages "
        class="pt-4"
        @click="onClickPagination"
      />
    </div>

    <ModalCreateBlog
      :show-modal-create="isShowModalPost"
      :is-loading-create-blog="isLoadingPost"
      :category-list="categoryList"
      @onChangeModalCreate="toggleModalCreate"
      @onSubmitCreateBlog="createBlog"
    />
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import BlogCard from 'blog/components/blog/blog-card.vue'
import InputSearch from 'components/input/input-search'
import SelectOptions from 'components/input/select-options'
import BlogCardLoading from 'blog/components/blog/blog-card-loading.vue'
import ModalCreateBlog from 'blog/components/blog/modal-create-blog.vue'
import { ModalConfirmation } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import Button from 'components/button'
import Pagination from 'components/pagination'
import MasterService from 'blog/services'

export default {
  name: 'BlogList',
  components: {
    BlogCard,
    Button,
    Row,
    Column,
    ModalCreateBlog,
    Pagination,
    BlogCardLoading,
    InputSearch,
    SelectOptions,
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      paramBlogList: {
        page: 1,
        limit: 10,
        keyword: '',
        category: '',
        status: '',
        isActive: '',
        isTop: '',
        isPopular: '',
        orderBy: 'publish'
      },
      categoryList: [],
      blogList: {
        list: [],
        pagination: {}
      },
      listFilterStatus: [
        {
          text: 'Draft',
          value: 'draft'
        },
        {
          text: 'Submitted',
          value: 'submitted'
        },
        {
          text: 'Published',
          value: 'published'
        },
        {
          text: 'Archived',
          value: 'archived'
        }
      ],
      listFilterIsActive: [
        {
          text: 'Active',
          value: '1'
        },
        {
          text: 'Not Active',
          value: '0'
        }
      ],
      listFilterOrderBy: [
        {
          text: 'Latest',
          value: ''
        },
        {
          text: 'Popular',
          value: '1'
        }
      ],
      isLoadingBlogList: true,
      isShowModalPost: false,
      isLoadingPost: false
    }
  },
  mounted () {
    this.MasterServices = new MasterService(this)
    const { category, page, status, isActive, keyword } = this.$route.query
    this.paramBlogList = {
      ...this.paramBlogList,
      category: category || '',
      status: status || '',
      page: page || 1,
      isActive: isActive || '',
      keyword: keyword || ''
    }
    this.getCategoryList()
    this.getBlogList()
  },
  methods: {
    onClickNewPost () {
      this.toggleModalCreate()
    },
    onSelectCategory (categoryUid) {
      this.paramBlogList = {
        ...this.paramBlogList,
        category: categoryUid,
        page: 1
      }
      this.updatePagePath(this.paramBlogList)
      this.getBlogList()
    },
    onSelectStatus (status) {
      this.paramBlogList = {
        ...this.paramBlogList,
        status,
        page: 1
      }
      this.updatePagePath(this.paramBlogList)
      this.getBlogList()
    },
    onSelectOrderBy (isPopular) {
      this.paramBlogList = {
        ...this.paramBlogList,
        isPopular,
        page: 1
      }
      this.updatePagePath(this.paramBlogList)
      this.getBlogList()
    },
    async getCategoryList () {
      try {
        const fetchCategory = await this.MasterServices.getCategoryBlog()
        if (fetchCategory.data) {
          const { data } = fetchCategory.data
          this.categoryList = data.map(item => ({
            text: item.name,
            value: item.uid
          }))
        } else {
          throw new Error('Failed fetching category')
        }
      } catch (error) {
        console.log(error)
      }
    },
    getBlogList () {
      this.isLoadingBlogList = true
      this.MasterServices.getBlog(this.paramBlogList)
        .then((response) => {
          if (response.data) {
            const { data, pagination } = response.data
            let list = []
            if (data && data.length > 0) {
              list = data.map((item) => {
                let preview = ''
                const content = item.content ? item.content.replace(/\r?\n/g, '<br>') : null
                const contentNew = content ? JSON.parse(content) : {}
                if (contentNew.blocks && contentNew.blocks.length > 0) {
                  const textBlock = contentNew.blocks.find(block => block.type === 'paragraph')
                  if (textBlock) {
                    preview = textBlock.data.text
                  }
                }
                return {
                  ...item,
                  preview
                }
              })
            }
            this.blogList = {
              ...this.blogList,
              list,
              pagination
            }
          } else {
            throw new Error('Failed fetching blog list')
          }
        })
        .catch((error) => {
          console.log(error)
          this.$notifier.showMessage({ content: 'Failed getting blog list', color: 'bg-danger', title: 'Error' })
        })
        .finally(() => {
          this.isLoadingBlogList = false
        })
    },
    async createBlog (payload) {
      this.isLoadingPost = true
      try {
        const createBlog = await this.MasterServices.createBlog(payload)
        if (createBlog.data) {
          const { data } = createBlog.data
          this.$router.push(`/blog/${data}/editor`)
        } else {
          throw new Error('Failed creating new post')
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Failed creating new post', color: 'bg-error', title: 'Error' })
      }
      this.isLoadingPost = false
    },
    updatePagePath (query) {
      this.$router.push({ path: this.$route.path, query })
    },
    toggleModalCreate () {
      this.isShowModalPost = !this.isShowModalPost
    },
    onClickPagination (item) {
      this.paramBlogList = {
        ...this.paramBlogList,
        page: item
      }
      this.updatePagePath(this.paramBlogList)
      this.getBlogList()
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onSearchBlog () {
      this.getBlogList()
    },
    onSelectState (isActive) {
      this.paramBlogList = {
        ...this.paramBlogList,
        isActive,
        page: 1
      }
      this.updatePagePath(this.paramBlogList)
      this.getBlogList()
    },
    async applyAction (action, value, blogUid) {
      if (action === 'status') {
        if (value === 'published') {
          const confirmation = await this.$refs.modalConfirmation.show({
            title: 'Confirmation',
            message: 'Confirm publish?'
          })
          if (confirmation) {
            this.updateBlogStatus(blogUid, value)
          }
        } else {
          this.updateBlogStatus(blogUid, value)
        }
      } else if (action === 'state') {
        this.updateBlogState(blogUid, value)
      }
    },
    async updateBlogStatus (uid, status) {
      this.$loadingBar.showLoading()
      const payload = {
        status
      }
      try {
        await this.MasterServices.updateBlogStatus(uid, payload)
        this.$notifier.showMessage({ content: 'Blog updated', color: 'bg-success', title: 'Success' })
        await this.getBlogList()
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    async updateBlogState (uid, state) {
      this.$loadingBar.showLoading()
      const payload = {
        isActive: parseInt(state)
      }
      try {
        await this.MasterServices.updateBlogIsActive(uid, payload)
        this.$notifier.showMessage({ content: 'Blog updated', color: 'bg-success', title: 'Success' })
        await this.getBlogList()
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    clickCopyHandler (text) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(text)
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
    }
  }
}
</script>
