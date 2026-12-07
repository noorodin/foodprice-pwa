const redirectLoadingEvent = "app:redirect-loading"

function showRedirectLoading() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(redirectLoadingEvent))
  }
}

export { redirectLoadingEvent, showRedirectLoading }
