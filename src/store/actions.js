export default {
  setLangId(context, payload) {
    context.commit({
      type: 'setLang',
      value: payload.value
    })
  }
}
