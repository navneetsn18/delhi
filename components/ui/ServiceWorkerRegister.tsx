"use client"

import { useEffect } from "react"

export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        const registerSW = () => {
          navigator.serviceWorker
            .register("/sw.js")
            .then((registration) => {
              console.log("Service Worker registered successfully with scope:", registration.scope)
            })
            .catch((error) => {
              console.error("Service Worker registration failed:", error)
            })
        }

        // If document is already fully loaded, register immediately
        if (document.readyState === "complete") {
          registerSW()
        } else {
          window.addEventListener("load", registerSW)
          return () => window.removeEventListener("load", registerSW)
        }
      } else {
        // In development mode, unregister any active service workers to avoid HMR and cache loops on localhost
        navigator.serviceWorker.getRegistrations().then((registrations) => {
          for (const registration of registrations) {
            registration.unregister().then((success) => {
              if (success) {
                console.log("Unregistered service worker in development mode to prevent loops.")
              }
            })
          }
        })
      }
    }
  }, [])

  return null
}
