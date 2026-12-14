(()=>{let t;try{t=localStorage.getItem('cssm-theme')}catch{}document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()
