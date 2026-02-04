<template>
  <div class="d-flex align-items-end">
    <div class="input-search">
      <Input v-model="search" @enterKey="$emit('onSearchRoom', search)" />
    </div>
    <div class="">
      <span role="button" @click="$emit('refreshRoom')">
        <font-awesome-icon :icon="['fa', 'refresh']" size="2x" class="text-primary" />
      </span>
    </div>
  </div>
</template>

<script>
import Button from 'components/button'
import Input from 'components/input/input'

export default {
  components: {
    Input,
    Button
  },
  data () {
    return {
      search: ''
    }
  }

}
</script>

  <style lang="scss" scoped>
    .input-search{
      flex: 1
    }
  </style>
