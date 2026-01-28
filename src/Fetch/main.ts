const fetchData=async()=>{
    const URL_API='https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';
    const response=await fetch(URL_API);
    const data=await response.json();
    return data
}
let button:HTMLButtonElement=document.querySelector('.btn1') as HTMLButtonElement;
let paragraph:HTMLParagraphElement=document.querySelector('.paragraph') as HTMLParagraphElement;

button.addEventListener('click',async  ()=>{
    const data=await fetchData()
    paragraph.innerHTML=JSON.stringify(data)
})
