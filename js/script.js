let darkModebtn=document.getElementById('darkModebtn');
darkModebtn.addEventListener('click',function(){
    document.body.classList.toggle('dark');
    darkModebtn.innerHTML=document.body.classList.contains('dark')?
     `  <i class="fa-solid fa-sun text-warning"></i>`:
        `<i class="fa-solid fa-moon text-warning"></i>`;

})

// validation
let form = document.getElementById('form-contact');
let box = document.getElementById('alertMassege');

form.addEventListener('submit', function(e){
e.preventDefault();
let name = document.getElementById('name').value;
let email = document.getElementById('email').value;
let message = document.getElementById('messege').value;
if(name ==='' || email==='' || message ===''){
    box.innerHTML=`<div class="alert alert-danger alert-dismissible fade show" role="alert">
    please fill all feilds
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>`
return;
}
if(email.indexOf('@')===-1||email.indexOf('.')===-1){
  box.innerHTML=`<div class="alert alert-danger alert-dismissible fade show" role="alert">please inter valid email.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="close"></button></div>`
  return;
}

  box.innerHTML=`<div class="alert alert-success alert-dismissible fade show" role="alert">form submited successfully!
  <button type="button" class="btn-close" data-bs-dsimiss="alert" aria-label="close"></button></div>`
form.reset();
})