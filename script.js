const nums = document.querySelectorAll('.nums span')
const counter = document.querySelector('.counter')
const finalMessage = document.querySelector('.final')
const replay = document.querySelector('#reply')

let audioCtx

function playBeep(freq = 600, duration = 0.12) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)()
  }

  const oscillator = audioCtx.createOscillator()
  const gainNode = audioCtx.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.value = freq

  oscillator.connect(gainNode)
  gainNode.connect(audioCtx.destination)

  oscillator.start()

  gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime)
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration)

  oscillator.stop(audioCtx.currentTime + duration)
}

runAnimation()

function runAnimation() {
  nums.forEach((num, idx) => {
    const nextToLast = nums.length - 1

    num.addEventListener('animationend', (e) => {
      if (e.animationName === 'fadeIn' && idx !== nextToLast) {
        playBeep(600)

        num.classList.remove('in')
        num.classList.add('out')
      } 
      else if (e.animationName === 'fadeOut' && num.nextElementSibling) {
        num.nextElementSibling.classList.add('in')
      } 
      else {
        playBeep(900, 0.2)

        counter.classList.add('hide')
        finalMessage.classList.add('show')
      }
    })
  })
}

function resetDOM() {
  counter.classList.remove('hide')
  finalMessage.classList.remove('show')

  nums.forEach((num) => {
    num.classList.value = ''
  })
  nums[0].classList.add('in')
}

replay.addEventListener('click', () => {
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  resetDOM()
  runAnimation()
})
