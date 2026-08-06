export function somar (num1,num2) {
   // throw é lançar uma exceção 
  if (isNaN(num1) || isNaN(num2)) {
    throw new Error("Favor informar números")
  }
  return num1 + num2 
}
//export default somar 
export function dividir (num1, num2){
    if(isNaN(num1)|| isNaN(num2)) {
throw new Error("Favor informar somentes números")
}
 
if(num2 == 0){
    throw new Error("Não é possivel dividir por zero")
}
return num1 + num2 
}
