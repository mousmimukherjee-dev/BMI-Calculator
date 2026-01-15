const btn = document.getElementById("btn");
const bmiInput=document.getElementById('bmi-result');
const weightCondtn=document.getElementById('weight-condition');
const btnReset=document.querySelector('.btnReset');

const calculateBMI = () => {

  const heightVal= document.getElementById('height').value/100
  const weightVal= document.getElementById('weight').value

  const bmiVal=weightVal/(heightVal*heightVal)

  console.log(bmiVal);

  bmiInput.value=bmiVal;

  if (bmiVal<18.5){

    weightCondtn.innerText='Under-Weight';
  }else if(bmiVal>=18.5 && bmiVal<=24.9){

    weightCondtn.innerText='Normal-Weight';
  }else if(bmiVal>=25 && bmiVal<=29.9){

    weightCondtn.innerText='Over-Weight';
  }else if(bmiVal>=30){

    weightCondtn.innerText='Obesity';
  }
}



 btn.addEventListener('click', calculateBMI)


const reset=()=>{

document.getElementById('height').value='';
document.getElementById('weight').value='';
bmiInput.value='';
weightCondtn.innerText='';

 }

 btnReset.addEventListener('click',reset);
