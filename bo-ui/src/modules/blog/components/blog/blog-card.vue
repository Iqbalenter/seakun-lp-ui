<template>
  <div>
    <div
      class="card mb-3"
      style="max-width: 100%; overflow: visible !important"
    >
      <div class="row no-gutters" style="height: 150px">
        <div
          class="col-md-2 d-flex h-100"
          style="
            background-color: #f0eff5;
            height: 150px;
            overflow: hidden !important;
          "
        >
          <img
            v-if="blog.blogThumbnail.fileUrl"
            :src="blog.blogThumbnail.fileUrl"
            alt="thumbnail"
            class="w-100 h-100"
            style="object-fit: cover"
          >
        </div>
        <div class="col-md-5">
          <div class="card-body">
            <h5
              class="card-title one-line mb-2 font-weight-bold"
              style="cursor: pointer !important"
              @click="toDetailPage(blog.uid)"
            >
              {{ blog.title }}
            </h5>
            <p class="card-text two-lines">
              {{ blog.preview }}
            </p>
            <p class="card-text m-0">
              <small
                class="text-muted m-0 info-text one-line"
              >Notes: {{ blog.notes }}</small>
            </p>
          </div>
        </div>
        <div class="col-md-3">
          <div class="card-body">
            <div class="d-flex align-items-center mb-2">
              <div
                class="badge mr-1 text-sm py-1 px-2"
                :class="statusBg(blog.status)"
              >
                {{ blog.status }}
              </div>
              <div
                class="badge text-sm py-1 px-2"
                :class="activeBg(blog.isActive)"
              >
                {{ blog.isActive == 1 ? 'Active' : 'Not Active' }}
              </div>
            </div>
            <div class="card-text d-flex align mt-3">
              <IconLayerGroup class="icon-info" color="#52af9c" />
              <small class="text-muted m-0 info-text">{{ blog.blogCategory[0].name }}</small>
            </div>
            <div class="d-flex">
              <div class="card-text d-flex align">
                <IconUser class="icon-info" color="#52af9c" />
                <small class="text-muted m-0 info-text">{{ blog.publisherName }}</small>
              </div>
              <div class="card-text ml-3 d-flex align">
                <IconEye class="icon-eye" color="#52af9c" />
                <small class="text-muted m-0 info-text">{{ blog.visitCount }}</small>
              </div>
            </div>
            <div class="d-flex">
              <div class="card-text mr-3 d-flex align">
                <IconCalenderPublished class="icon-info" color="#52af9c" />
                <small v-if="blog.publishedAt" class="text-muted m-0 info-text">{{ normalizeDate(blog.publishedAt) }}</small>
                <small v-else class="text-muted m-0 info-text">-</small>
              </div>
              <div class="card-text d-flex align">
                <IconCalenderCreated class="icon-info" color="#52af9c" />
                <small class="text-muted m-0 info-text">{{
                  blog.modifiedAt
                    ? normalizeDate(blog.modifiedAt)
                    : normalizeDate(blog.createdAt)
                }}</small>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-2">
          <div class="card-body">
            <DropdownAction
              v-if="blog.status != 'archived'"
              :data="blog"
              class="float-right"
              @action="applyAction"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DropdownAction from 'blog/components/blog/dropdown-action.vue'
import { normalizeDate } from 'helper/utils/date'
import IconEye from 'components/icon/eye.vue'
import IconUser from 'components/icon/user.vue'
import IconCalenderCreated from 'components/icon/calender-created.vue'
import IconCalenderPublished from 'components/icon/calender-published.vue'
import IconLayerGroup from 'components/icon/list.vue'

export default {
  name: 'BlogCard',
  components: {
    DropdownAction,
    IconEye,
    IconUser,
    IconLayerGroup,
    IconCalenderCreated,
    IconCalenderPublished

  },
  props: {
    blog: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    statusBg (status) {
      if (status === 'archived') {
        return 'badge-secondary'
      } else if (status === 'published') {
        return 'badge-primary text-white'
      } else if (status === 'submitted') {
        return 'badge-info'
      } else if (status === 'draft') {
        return 'badge-warning'
      }
    },
    activeBg (value) {
      if (value === 1) {
        return 'badge-primary text-white'
      } else {
        return 'badge-secondary'
      }
    },
    toDetailPage (uid) {
      this.$router.push(`/blog/${uid}/editor`)
    },
    applyAction (key, value) {
      this.$emit('applyAction', key, value, this.blog.uid)
    },
    normalizeDate
  }
}
</script>

<style>
.icon-info {
  width: 16px !important;
  height: 16px !important;
}
.icon-eye {
  width: 19px !important;
  height: 19px !important;
}
.align {
  align-items: center !important;
  gap: 8px;
  margin-top: 5px;
}
</style>
