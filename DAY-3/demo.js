  let h1tag = document.getElementById("door-s");
  console.log(h1tag);

  function push(){
    h1tag.textContent="door is open";
    h1tag.style.color="red"
    h1tag.style.backgroundcolor="blue"
  }
  function pull() {
   h1tag.textContent="🚪🚪🚪" 
  }
  