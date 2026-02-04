<template>
  <div>
    <div
      class="card text-sm"
      style="
        width: 100%;
        border-radius: 10px;
        position: relative;
        overflow: visible;
      "
    >
      <div
        style="
          max-height: 150px;
          overflow: hidden;
          border-radius: 10px 10px 0 0;
          position: relative;
        "
      >
        <img
          :src="image.fileUrl"
          class="w-100"
          alt="blog-image"
          style="
            height: 200px;
            object-fit: cover !important;
            object-position: center !important;
          "
        />
        <div
          v-if="image.isThumbnail == 1"
          class="text-center py-1 px-3 rounded-pill bg-info font-weight-bold border border-white"
          style="
            position: absolute;
            bottom: 7px;
            left: 5px;
            color: white !important;
          "
        >
          Thumbnail
        </div>
      </div>
      <div
        class="card-body p-2 d-flex justify-content-between align-items-center"
      >
        <p
          class="card-tex w-100 m-0 cursor-pointer"
          role="button"
          @click="$emit('copyImageLink', image.fileUrl)"
        >
          <span class="text-secondary">
            <IconCopy color="#52af9c" />
          </span>
          Copy link
        </p>
        <div class="dropdown float-right" style="max-width: max-content">
          <button
            class="btn btn-sm btn-secondary dropdown-toggle"
            type="button"
            data-toggle="dropdown"
            aria-expanded="false"
            style="width: 40px; background-color: white; color: #000"
          />
          <div class="dropdown-menu dropdown-menu-right">
            <button
              v-if="!image.isThumbnail"
              class="dropdown-item btn-sm"
              type="button"
              @click="$emit('onClickSetThumbnail', image.uid)"
            >
              Set as thumbnail
            </button>
            <button
              class="dropdown-item btn-sm"
              type="button"
              @click="$emit('onClickDelete', image)"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import IconCopy from '../../../../shared/components/icon/copy.vue'

export default {
  components: {
    IconCopy
  },
  name: 'ImageCard',
  props: {
    image: {
      type: Object,
      default: () => {}
    }
  }
}
</script>

<style></style>
