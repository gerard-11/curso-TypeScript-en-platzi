const h1=document.querySelector('h1');
console.log(h1?.textContent);

let titulo:HTMLHeadingElement=document.querySelector('.title') as HTMLHeadingElement;
console.log(titulo?.textContent);

let msj1=document.querySelector('#message') as HTMLInputElement;
console.log(msj1?.placeholder);