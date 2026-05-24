import { defineAsyncComponent } from 'vue'
import Loading from './Loading.vue'
import RemoteError from './RemoteError.vue'

export const RemoteUserListPage = defineAsyncComponent({
  loader: () => import('remoteUser/UserListPage'),
  loadingComponent: Loading,
  errorComponent: RemoteError,
  delay: 200,
  timeout: 10000
})
