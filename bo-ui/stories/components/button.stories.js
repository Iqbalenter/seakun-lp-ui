
import Button from '~/components/button'
export default {
  title: 'Button',
  component: Button
}

const Template = args => ({
  components: { Button },
  props: { args },
  template: `
  <div>
    <Button>Button</Button>
    <Button variant="primary">Button</Button>
    <Button variant="outline-primary">Button</Button>
    <Button variant="outline-primary rounded-pill">Button</Button>
  </div>
  `
})

export const ButtonVariant = Template.bind({})

const TemplateSize = args => ({
  components: { Button },
  props: { args },
  template: `
    <div>
      <Button>Button</Button>
      <Button variant="primary" size="lg">large </Button>
      <Button variant="outline-primary" size="md">medium </Button>
      <Button variant="outline-primary rounded-pill" size="sm">small</Button>
    </div>
    `
})

export const ButtonSize = TemplateSize.bind({})
