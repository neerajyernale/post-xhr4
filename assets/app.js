const cl = console.log;
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');
const userContainer = document.getElementById('userContainer');
const postForm = document.getElementById('postForm');
const userId = document.getElementById('userId');


let userArr = [];

let baseURL = "https://jsonplaceholder.typicode.com";

function fetchUser(){
    let xhr = new XMLHttpRequest();
    let postUrl = `${baseURL}/posts`

    xhr.open('GET',postUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            userArr = JSON.parse(xhr.response);
             createTable(userArr);
            // cl(userArr);
        }else{
            cl('something went wrong')
            createTable(userArr);
        }
    };
    xhr.onerror = function () {
        cl('Network error')
    }

}
fetchUser();

function createTable(arr){
    let result = '';
    arr.forEach((ele,i)=>{
        result+=`
        <tr id="${ele.id}">
        <td>${i+1}</td>
        <td>${ele.title}</td> 
        <td class="dot">${ele.body}</td>
        <td>${ele.userId}</td>
        <td>
        <div class="card-footer d-flex justify-content-between">
            <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="removeFun(this)">Delete</button>
          </div>
          </td>
          </tr>`
    });
    userContainer.innerHTML = result;
}

function onCreate(eve){
    eve.preventDefault();

    let newObj = {
        title:titleControl.value,
        body:bodyControl.value,
        userId :userId.value

    }
    let xhr = new XMLHttpRequest();
       let postUrl = `${baseURL}/posts`
      xhr.open('POSt',postUrl);
      xhr.send(JSON.stringify(newObj));

      xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            let response = JSON.parse(xhr.response);
            let tr = document.createElement('tr');
            tr.id = response.id;
            tr.innerHTML=` <td>${userArr.length}</td>
        <td>${newObj.title}</td> 
        <td class="dot">${newObj.body}</td>
        <td>${newObj.userId}</td>
        <td>
        <div class="card-footer d-flex justify-content-between">
            <button class="btn btn-primary btn-sm" onclick="onEdit(this)">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="removeFun(this)">Delete</button>
          </div>
          </td>`
           userContainer.prepend(tr);
            Swal.fire({ title: `Movie Added with id ${response.id} successfully`, icon: "success", timer: 800, showConfirmButton: false });
      
        }else{
            cl('something went wrong')
        }
      };
      xhr.onerror = function(){
        cl('Network Error')
      }
     
      
}

function removeFun(eve){
   
    let removeId = eve.closest('tr').id;
    let removeUrl = `${baseURL}/posts/${removeId}`;
    let xhr = new XMLHttpRequest();
    xhr.open('DELETE',removeUrl);
    xhr.send();

    xhr.onload = function (){
        if(xhr.status>=200 && xhr.status<=299){
            eve.closest('tr').remove();
            let allTrs = [...document.querySelector('#userContainer tr')];
            allTrs.forEach((tr,i)=>{
                 tr.children[0].innerHTML = i + 1;
            });
            Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success"
            });
        });
        }
    }
}

function onEdit(eve){
    let editId = eve.closest('tr').id;
    localStorage.setItem('EditId',editId);
    let editUrl = `${baseURL}/posts/${editId}`;
    
    let xhr = new XMLHttpRequest();
    xhr.open('GET',editUrl);
    xhr.send(null);

    xhr.onload = function (){
     if(xhr.status>=200 && xhr.status<=299){
        let editObj =JSON.parse(xhr.response);
        titleControl.value = editObj.title;
        bodyControl.value = editObj.body;
        userId.value = editObj.userId;
        addBtn.classList.add('d-none');
        updateBtn.classList.remove("d-none");
     }else{
        cl('something went wrong')
     }
    };
    xhr.onerror= function (){
        cl("network error");
    }
}

function onupdate(){
    let updateId = localStorage.getItem('EditId');
    let updateUrl = `${baseURL}/posts/${updateId}`;
     let updateObj = {
    
        title: titleControl.value,
        body:bodyControl.value,
        userId:userId.value
    }
    
    let xhr = new XMLHttpRequest();
    xhr.open('PATCH',updateUrl);
      xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(updateObj))

     xhr.onload = function(){
        if(xhr.status>=200 && xhr.status<=299){
            let tr = document.getElementById(updateId).children;
            tr[1].innerHTML=`${updateObj.title}`
            tr[2].innerHTML=`${updateObj.body}`
            tr[3].innerHTML=`${updateObj.userId}`
           addBtn.classList.remove("d-none");
              updateBtn.classList.add("d-none");

            postForm.reset();
              localStorage.removeItem('editId');
            
        }else{
            cl("something went wrong")
        }
     };
     xhr.onerror = function (){
        cl('network problem');
     }
}

postForm.addEventListener('submit',onCreate);
updateBtn.addEventListener('click',onupdate);