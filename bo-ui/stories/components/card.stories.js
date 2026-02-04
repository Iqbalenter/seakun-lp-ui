
import CardComponent from '~/components/card/card'
export default {
  title: 'Card',
  component: CardComponent
}

const Template = args => ({
  components: { CardComponent },
  props: { args },
  template: `
  <CardComponent>
      <template #card-header>
          Header Of Card
      </template>   
      <template #card-body>
          Body Of Card
      </template>
      <template #card-footer>
          Footer Of Card
      </template>

  </CardComponent>`
})

export const CardStory = Template.bind({})
