document.addEventListener('DOMContentLoaded', function(){
  const ratingForm = document.querySelector('.main-container');
  const thankYouState = document.querySelector('.thank-you-state');
  const ratingMessage = document.querySelector('.rating-message');

  ratingForm.addEventListener('submit', function(event){
    event.preventDefault();
    const selectedRating = document.querySelector('.rating-button.selected');
    if(selectedRating){
      ratingMessage.textContent = `You selected ${selectedRating.textContent} out of 5`;
      ratingForm.classList.add('hidden');
      thankYouState.classList.remove('hidden');
    }
  });

  const ratingButtons = document.querySelectorAll('.rating-button');
  ratingButtons.forEach(function(button){
    button.addEventListener('click', function(){
      ratingButtons.forEach(function(btn){
        btn.classList.remove('selected');
      });
      button.classList.add('selected');
    });
  }); 
});