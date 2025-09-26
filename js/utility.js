function  donations(input_id,donation_id){
    const donating = document.getElementById(input_id).value;
    const donation = parseFloat(document.getElementById(input_id).value);
    const balance = parseFloat(document.getElementById('balance').innerText);
    
    const newBalance = balance - donation;

    

    if(isNaN(`${donating}`) || newBalance<0 || donation<=0){          
      alert('Invalid input amount! Please enter the valid input.');
      document.getElementById(input_id).value='';
      return;

    }else{
        document.getElementById('balance').innerText = newBalance;

      const amount= parseFloat(document.getElementById(donation_id).innerText); 
      
      document.getElementById(donation_id).innerText = amount + donation;
      document.getElementById(input_id).value='';
      const formattedTime =time();

      const div = document.createElement('div');
        div.classList.add('lower-history-div');
        
        
        let place='';
        if(input_id === 'input-3'){
          place= 'donated for injured in the Quota Movement';
        }else if(input_id === 'input-2'){
           place= 'donated for Flood at Feni';
        }else if(input_id === 'input-1'){
           place= 'donated for Flood at Noakhali';
        }

        div.innerHTML=
        `
        <p class="text-xl font-bold">${donation} taka is  ${place}, Bangladesh</p>
        <p class="text-gray-500">Date: ${formattedTime}(Bangladesh Standard Time)</p>
        `      
        document.getElementById('lower-div-2').appendChild(div);       

      // modal
        my_modal_5.showModal();        

    }
      
}
function time(){
  const clickTime = new Date();
            
            const formattedTime = clickTime.toLocaleString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });

            return formattedTime;
}

 window.addEventListener('scroll', function() {
      if (window.scrollY > 150){
        document.getElementById('navbar').style.backgroundColor = 'transparent';
      }else{
        document.getElementById('navbar').style.backgroundColor = '#f5f5f4';
      }
      
 });

  