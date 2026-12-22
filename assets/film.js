const video = document.querySelector('video')
const button = document.querySelector('button')
const zh = document.documentElement.lang === 'zh-CN'
button.hidden = false
button.onclick = () => video.paused ? video.play().catch(() => location.href = video.src) : video.pause()
video.onplay = () => button.textContent = zh ? 'Ⅱ 暂停播放' : 'Ⅱ Pause'
video.onpause = () => button.textContent = zh ? '▶ 继续播放' : '▶ Resume'
video.onended = () => button.textContent = zh ? '▶ 重新播放' : '▶ Replay'
