const numeros = [1,2,3,4,5];

const dobrados = numeros.map( function(num) {
    return num * 2;
});
console.log(dobrados);

const dobrados2 = numeros.map(num => num * 2);
console.log(dobrados2);
