<template>
  <Modal :is-show="showModalCreate" title="Update Profil Spotify" @onClose="onChangeModalCreate">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="modal-body">
        <Field v-model="group" label="Group" name="group" rules="required|min:3" />
        <Field v-model="inviteLink" label="Link" name="link" rules="required|min:3" />
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoadingCreateProvider"
          @click="onChangeModalCreate"
        >
          Close
        </button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoadingCreateProvider"
          @click="handleSubmit(onSubmitCreateProvider)"
        >
          Save changes
        </button>
      </div>
    </ValidationObserver>
  </Modal>
</template>
