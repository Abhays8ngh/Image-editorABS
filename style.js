let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
   
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    speia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    }

}

const filter_container=document.querySelector(".filters");

const image_canvas=document.querySelector(".image-canvas");

image_canvas.style.display="none"

const image_input=document.querySelector("#ch-image");

const placeholder=document.querySelector(".placeholder");

const reset=document.querySelector("#reset");
const download=document.querySelector("#download")
const canvasCxt=image_canvas.getContext("2d");

let file=null;
let image=null;

function createfilter(name, unit="%",value,min,max){
    const div=document.createElement("div");
    div.classList.add("filter");
    const input=document.createElement("input");
    input.type="range";
    input.min=min;
    input.max=max;
    input.id=name;
    input.value = value; // Add this line
    

    const p=document.createElement("p");
    p.textContent=name;
    div.appendChild(p);
    div.appendChild(input);
    input.addEventListener("input",(e)=>{
        filters[ name ].value=Number(input.value);
        // console.log('filters[name]', filters[name])
        applyfilters();
        
    })
    return div;
}
function cratefilters(){

    Object.keys(filters).forEach(a=>{
        const filterele=createfilter(a,filters[a].unit,filters[a].value,filters[a].min,filters[a].max);
       console.log('filters[a].value', filters[a].value)
       filter_container.appendChild(filterele)
        
    })
}
cratefilters();
image_input.addEventListener("change",(e)=>{
     file=e.target.files[0];
    // console.log('file', file)
    if (!file) return;
    image_canvas.style.display="block"
    placeholder.style.display="none"
    const img=new Image();
    img.src=URL.createObjectURL(file);
    console.log(img.src)
    img.onload=()=>{
        image=img
        image_canvas.width=img.width
        image_canvas.height=img.height

        canvasCxt.drawImage(img,0,0);   
    }
})
function applyfilters(){
    canvasCxt.clearRect(0,0,image_canvas.width,image_canvas.height);
    canvasCxt.filter = `
    brightness(${filters.brightness.value}%)
    contrast(${filters.contrast.value}%)
    saturate(${filters.saturation.value}%)
    hue-rotate(${filters.hueRotation.value}deg)
    blur(${filters.blur.value}px)
    grayscale(${filters.grayscale.value}%)
    sepia(${filters.speia.value}%)
    opacity(${filters.opacity.value}%)
    invert(${filters.invert.value}%)
    `.trim();
    if (!image) return;
    canvasCxt.drawImage(image,0,0,image_canvas.width,image_canvas.height);
}
reset.addEventListener("click",()=>{
    filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
   
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    speia:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    }

}
applyfilters()
filter_container.innerHTML="";
cratefilters()
})
download.addEventListener("click",()=>{

    const link=document.createElement("a");
    if(image==null){
        alert("please insert a image");
    }
else{

    link.download="edited-img.png";
    
    link.href=image_canvas.toDataURL()
    
    link.click();
}
})


