<template>
  <li v-if="isShowMenu" class="nav-item has-treeview" role="button" :class="{'menu-open' : isOpen}">
    <a class="nav-link" @click="onClickMenu">
      <font-awesome-icon :icon="icon" class="mr-1" style="width: 20px; height: 20px; margin-bottom: -2px" />
      <div v-if="name === 'Chat'" class="chat__menu">
        <div class="chat__item">
          <p>
            {{ name }}
          </p>
          <div v-if="!isOpen" class="chat__item__unread__label">
            <p v-if="(counter =getUnreadCount.totalLocked) && counter > 0" class="right  unread_label_chat px-2 bg__unread__count-orange">{{ counter }}</p>
            <p v-if="(counter = getUnreadCount.total) && counter > 0" class="right unread_locked_by_me unread_label_chat px-2 bg-danger">{{ counter }}</p>
          </div>
        </div>
      </div>
      <p v-else>
        {{ name }}
        <template v-if="showChevron">

          <IconChevronDown v-if="!isOpen" class="right chevron-nav" color="white" />
          <IconChevronDown v-else class="right chevron-nav" color="white" style="rotate: 180deg !important;" />
        </template>
      </p>
    </a>
    <ul v-if="hasSubMenu" class="nav nav-treeview" :class="{'d-block' : isOpen}">
      <li v-for="(item, index) in chid" :key="index" class="nav-item ml-2">
        <template v-if="isShowSubMenu(item.name)">
          <a class="nav-link" @click="onClickSubMenu(index)">
            <font-awesome-icon :icon="item.icon" class="nav-icon" />
            <p>
              {{ item.name }}
              <IconChevronDown v-if="!item.isOpen" class="right chevron-nav" color="white" />
              <IconChevronDown v-else class="right chevron-nav" color="white" style="rotate: 180deg !important;" />
            </p>
          </a>
        </template>

        <ul class="nav nav-treeview" :class="{'d-block' : item.isOpen}">
          <li v-for="(sub, id) in item.subChilds" :key="id" class="nav-item ml-3">
            <nuxt-link :to="sub.path" exact class="nav-link child-link">
              <IconCircle color="white" />
              <p class="item">
                {{ sub.name }}
              </p>
            </nuxt-link>
          </li>
        </ul>
      </li>
    </ul>
    <ul v-else class="nav nav-treeview" :class="{'d-block' : isOpen}">
      <li v-for="(item, index) in chid" :key="index" class="nav-item ml-2">
        <nuxt-link :to="item.path" exact class="nav-link child-link" style="position: relative;">
          <IconCircle color="white" />
          <!-- <font-awesome-icon :icon="['far', 'circle']" class="nav-icon" /> -->
          <p class="item">
            {{ item.name }}
          </p>
          <div
            v-if="(counter = isShowLabelCounter(item.path, getUnreadCount)) && counter.show && counter.total > 0"
            class="text__unread__count mt-1 mr-2"
            :class="unreadLabelBg(item.path)"
          >
            <p>{{ counter.total }}</p>
          </div>
        </nuxt-link>
      </li>
    </ul>
  </li>
</template>

<script>
import { mapGetters } from 'vuex'
import { restrictedAdmins } from 'constant/allowed-user'
import IconChevronDown from '../icon/chevron-down.vue'
import IconCircle from '../icon/circle.vue'

export default {
  components: {
    IconChevronDown,
    IconCircle
  },
  props: {
    chid: {
      type: Array,
      default: () => []
    },
    name: {
      type: String,
      default: ''
    },
    isOpen: {
      type: Boolean,
      default: false
    },
    hasSubMenu: {
      type: Boolean,
      default: false
    },
    icon: {
      type: Array,
      default: () => []
    },
    showChevron: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    ...mapGetters({
      getUnreadCount: 'chat/getUnreadCount'
    }),
    isShowMenu () {
      const username = this.$cookies.get('username')
      if (restrictedAdmins.includes(username)) {
        return ['Chat', 'Digital'].includes(this.name)
      }
      return true
    }

  },
  methods: {
    onClickMenu () {
      this.$emit('onClickMenu')
    },
    onClickSubMenu (id) {
      this.$emit('onClickSubMenu', id)
    },
    isShowSubMenu (name) {
      const username = this.$cookies.get('username')
      if (restrictedAdmins.includes(username)) {
        return ['Order'].includes(name)
      }
      return true
    },
    isShowLabelCounter (path, data = {}) {
      if (typeof path !== 'string') {
        return { show: false, total: 0 }
      }

      const isUnread = path.includes('unread-only')
      const isLocked = path.includes('locked-by-me')

      if (isUnread) {
        return { show: true, total: data.total ?? 0 }
      }

      if (isLocked) {
        return { show: true, total: data.totalLocked ?? 0 }
      }

      return { show: false, total: 0 }
    },
    unreadLabelBg (path) {
      if (typeof path !== 'string') {
        return ''
      }
      const isUnread = path.includes('unread-only')
      return isUnread ? 'bg__unread__count-red' : 'bg__unread__count-orange'
    }
  }
}
</script>

<style>
.child-link {
  margin: 0;
  padding-top: 2px ;
  padding-bottom: 2px ;
}
.nav-icon {
  width: 14px;
  height: 14px;
}
.circle-nav {
  width: 12px;
  height: 12px;
}
.item {
  font-size: 14px;
}
.text__unread__count{
  position: absolute;
  right: 0;
  top: 0;
  margin-left: 40px;
  border-radius: 4px;
  width: 20px;
  height: 20px;
  color: white !important;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
}
.unread_label_chat{
  border-radius: 6px;
}
.bg__unread__count-orange{
  background-color: #FFA500 !important;
}
.bg__unread__count-orange{
  background-color: #FFA500 !important;
}
.bg__unread__count-red{
  background-color: red !important;
}
.text__unread__count > p{
    padding: 0;
    margin: 0;
}
.mb--2{
  margin-bottom: 10px !important;
}
.chevron-nav {
  width: 16px;
}
.chat__menu{
  display: inline-block;
   width: 100%;

}
.chat__item{
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding-right: 27px;

}
.chat__item__unread__label{
  display: flex;
  gap: 8px;

}
</style>
