export function pupSwap(extraClass = '') {
  return `
    <div class="pup-swap ${extraClass}" aria-hidden="true">
      <img class="frame sit" src="./pups/pup-sit.png" alt="" />
      <img class="frame wave" src="./pups/pup-wave.png" alt="" />
    </div>
  `
}
