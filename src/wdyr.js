import React from 'react'

if (import.meta.env.DEV) {
  const whyDidYouRender = await import('@welldone-software/why-did-you-render')
  
  whyDidYouRender.default(React, {
    trackAllPureComponents: true,
    trackHooks: true,
    logOnDifferentValues: true,
    collapseGroups: true,
    include: [/.*DebugComponent.*/],
    exclude: [/^BrowserRouter/, /^Link/, /^Route/],
    titleColor: 'green',
    diffNameColor: 'aqua'
  })
}
