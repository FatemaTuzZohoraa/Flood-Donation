document.getElementById('blog').addEventListener('click',function(){
   window.location.href ='./blog.html';
}); 

document.getElementById('donate-1').addEventListener('click',function(){
      donations('input-1','donation-1');
      
});
document.getElementById('donate-2').addEventListener('click',function(){
      donations('input-2','donation-2');
});
document.getElementById('donate-3').addEventListener('click',function(){
      donations('input-3','donation-3');
});

document.getElementById('donation').addEventListener('click',()=>{
        document.getElementById('history').classList.add('un-colored-button');
        document.getElementById('history').classList.remove('colored-button');
        document.getElementById('donation').classList.add('colored-button');
        document.getElementById('donation').classList.remove('un-colored-button');

        document.getElementById('lower-div').classList.remove('hidden');
        document.getElementById('lower-div-2').classList.add('hidden');

});

document.getElementById('history').addEventListener('click',()=>{

        document.getElementById('history').classList.remove('un-colored-button');
        document.getElementById('history').classList.add('colored-button');
        document.getElementById('donation').classList.remove('colored-button');
        document.getElementById('donation').classList.add('un-colored-button');

        
        document.getElementById('lower-div').classList.add('hidden');
        document.getElementById('lower-div-2').classList.remove('hidden');

});


