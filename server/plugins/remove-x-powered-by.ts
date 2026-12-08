import { removeResponseHeader } from "h3"
import { defineNitroPlugin } from "nitropack/runtime"

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("beforeResponse", (event) => {
    removeResponseHeader(event, "x-powered-by")
  })
})
