 let value = document.getElementById("counter-value-id");
  console.log(value);
  let count=0;

  function inc(){
    count=count+1;
    value.textContent=count;

  }

  function dec(){
    count=count-1;
    value.textContent=count;

  }

  function res(){
    count=0;
    value.textContent=0;

  }
