
document.addEventListener('DOMContentLoaded',()=>{
  const contactForm=document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit',e=>{
      e.preventDefault();
      alert("Mesajınız alındı, teşekkürler!");
      contactForm.reset();
    });
  }
});
