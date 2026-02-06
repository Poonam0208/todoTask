// CRUD >> create read update and delete
let cl = console.log;



let todoArr = [
    {
        todoItem: 'CSS',
        todoId: 'f5d19452-bf3c-446f-910e-15d9419b2b60'

    },
    {
        todoItem: 'JS and Es6',
        todoId: '158d6352-0629-463d-b032-be9dfbd75c94'
    }
]

const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItem');
const todoAddBtn = document.getElementById('todoAddBtn');
const todoUpdateBtn = document.getElementById('todoUpdateBtn');

const uuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(
        /[xy]/g,
        character => {
            const random = (Math.random() * 16) | 0; // Fixed: Math.random() + parentheses
            const value = character === 'x' ? random : (random & 0x3) | 0x8;
            return value.toString(16);
        }
    );
};

function snackbar(msg){
    Swal.fire({
        title: msg,
        icon: 'success',
        timer : 3000
    })
}


function createList(arr) {
    result = '<ul  class =" list-group">';

    arr.forEach(ele => {
        result += `<li  id="${ele.todoId}"
        class="list-group-item d-flex justify-content-between aling-item-center">
                                <strong>${ele.todoItem}</strong>

                                <div>
                                    <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary  role-button"></i>
                                    <i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                                </div>
                            </li>`
    })
    result += `</ul>`

    const todoContainer = document.getElementById('todoContainer');
    todoContainer.innerHTML = result;
}

createList(todoArr);



function onTodoSubmited(eve) {
    eve.preventDefault()
    let todoObj = {
        todoItem : todoItem.value,
        todoId : uuid()
    }
    todoForm.reset();
    todoArr.unshift(todoObj)
    // createList(todoArr)  it will recreate all old li and create a new li
    
    //only one li create and add in UI
    let li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between aling-item-center'
    li.id = todoObj.todoId 
    li.innerHTML= `
                     <strong>${todoObj.todoItem}</strong>

                       <div>
                          <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2 text-primary  role-button"></i>
                          <i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2 text-danger role-button"></i>
                      </div>
    
                  `
        let ul = document.querySelector('#todoContainer ul')
        ul.prepend(li);          

    snackbar(`New todo item ${todoObj.todoItem} is added successfuly !!!`)
}



function onRemove(ele){
    let REMOVE_ID = ele.closest('li').id
    let getConfirm = confirm(`Are you sure ,you want to remove the todoItem with id ${REMOVE_ID }`)
    // cl(getConfirm)

    //get the Index No of object  

    let getIndex = todoArr.findIndex(li => li.todoId === REMOVE_ID)
    //remove the object from array by using about Index number
   let todoli =  todoArr.splice(getIndex,1)
    //remove li from UI
    ele.closest('li').remove()
  
    snackbar(` Todo item is ${REMOVE_ID} remove successfuly !!!`)
    
}

let EDIT_ID
function onEdit(ele){
    EDIT_ID = ele.closest('li').id
    let EDIT_OBJ = todoArr.find(t => t.todoId === EDIT_ID)
    // cl(EDIT_OBJ)
    todoItemControl.value = EDIT_OBJ.todoItem
    todoAddBtn.classList.add('d-none')
    todoUpdateBtn.classList.remove('d-none')
    
}

function ontodoUpdate (ele){
    //get UPDATED-OBJ FROM FORM-CONTROL
    let UPDATED_TODO = {
        todoItem : todoItemControl.value, 
        todoId : EDIT_ID
    }
   todoForm.reset()
//   cl(UPDATED_TODO)
    //GET Index Number of object
     let GetIndex = todoArr.findIndex(t => t.todoId === EDIT_ID)

    //Update the Object in array
    todoArr[GetIndex] = UPDATED_TODO
    //Updated in UI
  
    todoUpdateBtn.classList.add('d-none')
    todoAddBtn.classList.remove('d-none')
    
    let li = document.getElementById(EDIT_ID).firstElementChild

    li.innerText = UPDATED_TODO.todoItem


    snackbar(` Todo item is ${ UPDATED_TODO.todoItem} Updated successfuly !!!`)
}



todoForm.addEventListener('submit', onTodoSubmited)

todoUpdateBtn.addEventListener('click', ontodoUpdate)




































