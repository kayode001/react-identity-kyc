"use client";
import { useState, useEffect } from 'react'

const SCRIPT_SRC = 'https://js.prembly.com/v1/inline/widget-v2.js'

export const identityScriptLoader = () => {
  const [scriptLoaded, setScriptLoaded] = useState(false)
  const [scriptError, setScriptError] = useState('')

  useEffect(() => {
    const existingScript = document.querySelector(`script[src="${SCRIPT_SRC}"]`)
    if (existingScript) {
      if ((window as any).IdentityKYC && typeof (window as any).IdentityKYC.verify === 'function') {
        setScriptLoaded(true)
      } else {
        existingScript.addEventListener('load', () => setScriptLoaded(true))
      }
      return
    }

    const tag = document.createElement('script')
    tag.src = SCRIPT_SRC
    tag.async = true

    const onLoad = () => setScriptLoaded(true)
    const onError = () => setScriptError(`Failed to load script: ${SCRIPT_SRC}`)

    tag.addEventListener('load', onLoad)
    tag.addEventListener('error', onError)
    document.body.appendChild(tag)

    return () => {
      tag.removeEventListener('load', onLoad)
      tag.removeEventListener('error', onError)
    }
  }, [])

  return [scriptLoaded, scriptError]
}
