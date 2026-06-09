const numeros = [5,10,60, 15,20,25,30];

const maiorQueVinte = numeros.filter(function(num){
    return num > 20;
})
console.log(maiorQueVinte);

const maiorQueVinte02 = numeros.filter(num => num > 20 )
console.log(maiorQueVinte02);
