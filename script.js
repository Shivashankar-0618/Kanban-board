

const tasks=document.querySelectorAll(".tasks");
let draggedElement=null;
tasks.forEach((task)=>{
    task.addEventListener("drag",(e)=>{
        draggedElement=task;
        
    })
})

let alltasks={};
const todo=document.querySelector(".todo");
const progress=document.querySelector(".progress");
const done=document.querySelector(".done");
const data=JSON.parse(localStorage.getItem("mytasks"));

if(data){
    for(const col in data){
        const column=document.querySelector(`#${col}`);
        data[col].forEach(task=>{
            let main=document.createElement("div");
        
        main.setAttribute("draggable",true);
        main.className="tasks cursor-grab flex justify-between  m-3 border-2 rounded-md border-none bg-gray-800 shadow-xl p-3";
        let ldiv=document.createElement("div");
        let h1=document.createElement("h1");
        h1.textContent=task.title;
        h1.className="text-2xl font-bold";
        let p=document.createElement("p");
        p.textContent=task.desc;
        let rdiv=document.createElement("div");
        let btn=document.createElement("button");
        btn.textContent="Delete";
        btn.className="px-2 mt-9 rounded-md  bg-red-500";
        rdiv.append(btn);
        ldiv.append(h1);
        ldiv.append(p);
        main.append(ldiv);
        main.append(rdiv);
        column.append(main);
            main.addEventListener("dragstart", () => {
    draggedElement = main;
});

        btn.addEventListener("click",e=>{
            main.remove();
            showtasks();
        })
 let tasks=column.querySelectorAll(".tasks");   
        let count=column.querySelector(".count");
        count.textContent=tasks.length;
        })
    
    }
}

function dragEvents(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        
        column.className="border-dotted scale-105 text-white flex-1 border-2   rounded-3xl   shadow-2xl ";
    })
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.className="text-white flex-1 border-2   rounded-3xl   shadow-2xl ";   
    })
    column.addEventListener("dragover",(e)=>{
            e.preventDefault();
    })
    column.addEventListener("drop",(e)=>{
        
        column.append(draggedElement);
         column.className="text-white flex-1 border-2   rounded-3xl   shadow-2xl ";
        showtasks();

    })
    
}
function showtasks(){
     [todo,progress,done].forEach((col)=>{
            let tasks=col.querySelectorAll(".tasks");   
        let count=col.querySelector(".count");
    
    
        alltasks[col.id]=Array.from(tasks).map(t=>{
            return {
                title:t.querySelector("h1").textContent,
                desc:t.querySelector("p").textContent,
                
            }
        })
        
        

        count.textContent=tasks.length;
    })
    localStorage.setItem("mytasks",JSON.stringify(alltasks));
        
}
dragEvents(todo);
dragEvents(progress);
dragEvents(done);

const toggle=document.querySelector(".toggle-btn");

const addTask=document.querySelector(".addtask");
const taskbar=document.querySelector(".taskbar");
const modal=document.querySelector(".center");
toggle.addEventListener("click",()=>{
    addTask.classList.remove("hidden");
})
taskbar.addEventListener("click",()=>{
    addTask.classList.add("hidden");
})

modal.addEventListener("click",(e)=>{
    e.stopPropagation();
})



        const input=document.querySelector("input");
        const text=document.querySelector("textarea");
        const btn=document.querySelector(".task-btn");

        btn.addEventListener("click",(e)=>{
            console.log("click");
        let main=document.createElement("div");
        
        main.setAttribute("draggable",true);
        main.className="tasks cursor-grab flex justify-between  m-3 border-2 rounded-md border-none bg-gray-800 shadow-xl p-3";
        let ldiv=document.createElement("div");
        let h1=document.createElement("h1");
        h1.textContent=input.value;
        h1.className="text-2xl font-bold";
        let p=document.createElement("p");
        p.textContent=text.value;
        let rdiv=document.createElement("div");
        let btn=document.createElement("button");
        btn.textContent="Delete";
        btn.className="px-2 mt-9 rounded-md  bg-red-500";
        rdiv.append(btn);
        ldiv.append(h1);
        ldiv.append(p);
        main.append(ldiv);
        main.append(rdiv);
        todo.append(main);
        showtasks();
        btn.addEventListener("click",e=>{
            main.remove();
            showtasks();
        })
        
        

        input.value="";
        text.value="";


        addTask.classList.add("hidden");
        main.addEventListener("drag",e =>{
            draggedElement=main;
           
        })
        

        })
        
        
       
 