export default {
  federation: {
    name: 'remoteUser',
    filename: 'remoteEntry.js',
    exposes: {
      './UserPanel': './src/components/UserPanel.vue'
    },
    shared: ['vue']
  }
}
