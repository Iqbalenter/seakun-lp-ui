<template>
  <div>
    <section v-if="providerData.loading">
      <div
        v-if="transform === 'button'"
        class="loading-placeholder"
      />
    </section>

    <section v-else class="text-content">
      <Modal
        :is-show="isShowProvidersModal"
        title="Providers"
        wrapper-class="modal-wrapper"
        @onClose="onCloseModal"
      >
        <div>
          <Field
            v-model="providerKeyword"
            placeholder="Search here.."
            input-class="full-width"
            icon="ISearch"
          />
          <div class="provider-container">
            <p class="text-primary">
              Total Providers: {{ providerList.length }}
            </p>
            <div class="provider-list">
              <div
                v-if="!isHideAllBtn"
                class="provider-box-item"
                @click="selectAllProvider"
              >
                <p class="text-primary font-bold">
                  All
                </p>
              </div>
              <section
                v-for="item in providerList"
                :key="item.slug"
                class="pointer"
                @click="selectProvider(item)"
              >
                <div class="provider-box-item provider__tooltip">
                  <img
                    :src="providerIcon(item.slug)"
                    :alt="item.name"
                    class="provider-img"
                  >

                  <p class=" tooltiptext">
                    {{ item.name }}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </Modal>
      <!-- Button Mode -->
      <div v-if="transform === 'button'">
        <button
          class="select-btn"
          @click.stop="isShowProvidersModal = !isShowProvidersModal"
        >
          <p>{{ selectedProviderName ? selectedProviderName : 'All Providers' }}</p>
          <div class="chevron-icon">
            <IconChevron />
          </div>
        </button>
      </div>

      <!-- Scroll Mode -->
      <div v-else class="provider-scroll-container">
        <div class="provider-scroll-iner">
          <div
            v-if="!isHideAllBtn"
            class="provider-item-btn pointer"
            :class="selectedProviderName == 'All'? 'provider-active':'provider-item-default'"

            @click="selectAllProvider"
          >
            <p class="text-primary font-bold" :class="selectedProviderName == 'All'? 'provider-active':'provider-item-default'">
              All
            </p>
          </div>
          <div
            v-for="item in providerList"
            :key="item.slug || item.name"
            class="provider__tooltip"
            @click="selectProvider(item)"
          >
            <p class="provider-label tooltiptext">
              {{ item.name }}
            </p>

            <section

              class="pointer provider-item-btn"
              :class="selectedProviderName == item.name ? 'provider-active':'provider-item-default'"
            >
              <div
                class="provider-box-item  "
                :class="selectedProviderName == item.name ? 'provider-active':'provider-item-default'"
              >
                <img
                  :src="providerIcon(item.slug)"
                  :alt="item.name"
                  class="provider-img"
                >
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { Field } from 'components/field'
import Modal from 'components/modal'
import { mapGetters } from 'vuex'
import IconChevron from '../icon/chevron-pagination.vue'

export default {
  components: {
    Modal,
    Field,
    IconChevron
  },
  props: {
    transform: {
      type: String,
      default: 'button'
    },
    isHideAllBtn: {
      type: Boolean,
      default: false
    },
    initValue: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      providerList: [],
      providerKeyword: '',
      isShowProvidersModal: false,
      selectedProviderName: ''
    }
  },
  computed: {
    ...mapGetters({
      providerData: 'Provider/getProvider'
    })
  },
  watch: {
    providerKeyword (val) {
      if (val?.length > 0) {
        this.filterProvider(val)
      } else {
        this.providerList = this.providerData.list
      }
    },
    providerData: {
      handler (newVal) {
        if (newVal && Array.isArray(newVal.list)) {
          this.providerList = newVal.list
        } else {
          this.providerList = []
        }
      },
      immediate: true
    },
    initValue: {
      handler (newVal) {
        if (newVal) {
          this.watchSelectedProvider(newVal)
        }
      },
      immediate: true
    },
    providerList: {
      handler (newVal) {
        if (newVal && !this.selectedProviderName && this.initValue) {
          this.watchSelectedProvider(this.initValue)
        }
      },
      immediate: true
    }
  },
  methods: {
    filterProvider (slug) {
      const lowercasedSlug = slug.toLowerCase()
      this.providerList = this.providerData.list.filter(item =>
        item.name.toLowerCase().includes(lowercasedSlug)
      )
    },
    onCloseModal () {
      this.providerList = this.providerData.list
      this.isShowProvidersModal = false
    },
    selectProvider (item) {
      this.selectedProviderName = item.name
      this.isShowProvidersModal = false
      this.$emit('onSelectProvider', item)
    },
    selectAllProvider () {
      this.isShowProvidersModal = false
      this.selectedProviderName = 'All'
      this.$emit('onSelectProvider', '')
    },
    providerIcon (slug) {
      return slug ? `/images/icons/${slug}.svg` : ''
    },
    watchSelectedProvider (providerUid) {
      if (this.providerList.length > 0) {
        const findProvider = this.providerList.find(item => item.uid === providerUid)
        if (findProvider) {
          this.selectedProviderName = findProvider.name
        }
      }
    }
  }
}
</script>

<style scoped>
*{
  margin: 0px;
  padding: 0px;
}
/* Loading placeholder */
.loading-placeholder {
  border-radius: 8px;
  border: 1px solid rgba(160, 163, 189, 0.3);
  width: 120px;
  height: 28px;
  background: white;
  animation: pulse 1.5s infinite;
}

/* Text content */
.text-content {
  font-size: 14px;
  font-weight: 500;
}

/* Modal Wrapper Override */
.modal-wrapper {
  max-width: 800px;
}

/* Provider Container */
.provider-container {
  border: 1px solid #E1EDEB;
  border-radius: 8px;
  padding: 12px;
  margin-top: 12px;
}

.provider-list {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/*.provider-box-item {
  width: 36px;
  height: 36px;
  background: #E1EDEB;
  border-radius: 6px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}
  */

/*.provider-item-btn {
  width: 39.5px;
  height: 39.5px;
  background: #E1EDEB;
  border-radius: 6px;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
} */
 .provider-item-btn {
  width: 39.5px;
  height: 39.5px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  overflow: hidden;
}
.provider-item-default{
    background-color:  #E1EDEB;
}

.provider-item-btn .provider-active::after,
.provider-item-btn .provider-active::before{
  content: '';
  position: absolute;
   width: 175%;
  height: 175%;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  z-index: 1;
}

.provider-item-btn .provider-active::before{
  background: conic-gradient(rgb(232, 69, 107) 180deg, transparent 300deg);
 z-index: -1;
  animation: rotate 2.5s infinite linear;

}
.provider-item-btn .provider-active::after{
  background-color:  #E1EDEB;
  width: 85%;
  height: 85%;
 z-index: -1;
  border-radius: 6px;
}

@keyframes rotate {
  100%{
    transform: translate(-50%, -50%)
    rotate(-360deg);
  }
}
/* animasi rotasi */
@keyframes spin {
  to {
    --angle: 360deg;
  }
}

.provider-item-btn.border-primary {
  border-color: #007bff;
}

.provider-img {
  width: 28px;
  height: 28px;
}

.text-primary {
  color: #007bff;
}

.font-bold {
  font-weight: bold;
}

/* Button Styles */
.select-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid rgba(160, 163, 189, 0.3);
  background: white;
  padding: 6px 14px;
  border-radius: 8px;
  color: #333;
  white-space: nowrap;
  font-size: 16px;
}

.chevron-icon {
  transform: rotate(-180deg);
}

/* Scrollable container */
.provider-scroll-container {
  background: #ffff;
  border: 1px solid #E1EDEB;
  border-radius: 6px;
  padding: 12px;
  overflow: visible;
}

.provider-scroll-iner {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Scrollbar hide */
.provider-scroll-container::-webkit-scrollbar {
  display: none;
}
.provider-scroll-container {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Tooltip */
.provider__tooltip {
  position: relative;
  display: inline-block;
}

.provider__tooltip .tooltiptext {
  visibility: hidden;
  width: 120px;
  background-color: black;
  color: #fff;
  text-align: center;
  border-radius: 6px;
  text-wrap: nowrap;
  font-size: 14px;

  /* Position the tooltip */
  position: absolute;
   left: 100%;
   bottom: 70%;
  z-index: 10;
  padding: 4px 8px;
  width: fit-content;
}

.provider__tooltip:hover .tooltiptext {
  visibility: visible;
}

/* Animation */
@keyframes pulse {
  0%, 100% {
    background-color: #f2f2f2;
  }
  50% {
    background-color: #e0e0e0;
  }
}

</style>
