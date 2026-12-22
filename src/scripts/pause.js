// The pause button. `state.on` says if the reader has stopped the movement; people who ask their device for less motion start that way.
export function pause(calm) {
  const button = document.querySelector('.hush'), state = { on: calm, button }; if (calm) return state;
  button.hidden = false; button.addEventListener('click', () => { state.on = button.classList.toggle('stopped'); button.lastElementChild.textContent = state.on ? 'Play movement' : 'Pause movement'; });
  return state;
}
