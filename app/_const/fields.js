export const fields = {
  text: {
    type: 'text',
    title: "текстовое поле",
    checkError: (condition, value) => {
      return (value?.length || 0) > condition;
    }
  },
  number: {
    type: 'number',
    title: "числовое поле",
    checkError: (condition, value) => {
      return parseInt(value) > condition;
    }
  },
  select: {
    type: 'select',
    title: "список"
  }
}