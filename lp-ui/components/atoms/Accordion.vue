<template>
  <div>
    <div
      class="min-w-full tn:shadow-md tn:rounded-[8px] lg:min-h-[88px] xl:min-h-min"
    >
      <div>
        <div
          @click="toggleShow(answer.id)"
          class="h-full rounded-t-[8px] rounded-b-[8px] bg-[#ffff] tn:px-4 lg:px-5 xl:px-6 tn:py-4 md:py-6 cursor-pointer flex justify-between items-center"
          :class="[
            { 'rounded-b-none': isShowAnswer, accordion: isShowAnswer },
            classHeader,
          ]"
          id="headingOne"
        >
          <div class="w-11/12">
            <h1 class="tn:text-sm font-bold text-main"
            :class="classQuestion"
            >
              {{ title }}
            </h1>
          </div>
          <div v-if="!isShowAnswer" class="w-3 h-3">
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.34375 5.88179L8.00042 11.5385L13.6571 5.88179L12.7144 4.93845L8.00042 9.65312L3.28642 4.93845L2.34375 5.88179Z"
                fill="#66738F"
              />
            </svg>
          </div>
          <div v-if="isShowAnswer" class="w-3 h-3">
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.34375 10.5948L8.00042 4.93817L13.6571 10.5948L12.7144 11.5382L8.00042 6.8235L3.28642 11.5382L2.34375 10.5948Z"
                fill="#66738F"
              />
            </svg>
          </div>
        </div>
        <Transition>
          <div
            v-show="isShowAnswer"
            class="! tn:px-6 xl:px-10 tn:py-4 md:py-6 text-white rounded-b-[8px] tn:text-sm ease-in-out duration-200 relative flex"
            :class="({ accordion: isShowAnswer }, classAnswer)"
          >
            <div v-if="answer.list">
              <ol class="list-decimal list-outside">
                <li v-for="(list, id) in answer.answer" :key="id">
                  {{ list }}
                </li>
              </ol>
            </div>
            <div
              v-else
              v-html="answer.answer"
              :class="{
                'max-w-[290px] sm:max-w-[450px] md:max-w-[550px] lg:max-w-[330px] xl:max-w-[400px]':
                  title == 'Apa itu SeGlowUp?'
              }"
            ></div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    isShowAnswer: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
    answer: {
      type: Object,
      default: {},
    },
    classAnswer: {
      typeof: String,
      default: 'bg-[#86D0C1]',
    },
    classHeader: {
      typeof: String,
      default: '',
    },
    classQuestion: {
      typeof: String,
      default: '',
    },
  },
  methods: {
    toggleShow(id) {
      this.$emit('toggleShow', id);
    },
  },
};
</script>

<style scoped>
.accordion {
  border: 1px solid #8dcabe;
}
.v-enter-active {
  transition: opacity 0.5s ease;
}
.v-leave-active {
  transition: opacity 0.5s ease;
}
.v-enter {
  opacity: 0;
}
.v-leave {
  opacity: 0;
}
</style>
