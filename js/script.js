function sentEmail(){
    emailjs.init({
  publicKey: "uO8FHx1nJ-y-qDt5T",
});

const fname=document.getElementById('firstname').value.trim();
const lname=document.getElementById('lastname').value.trim();
const email_id=document.getElementById('email').value.trim();
const msg=document.getElementById('message').value.trim();

const params={
    first_name:fname,
    last_name:lname,
    email:email_id,
    message:msg,
};

// emailjs.send('service id', 'templet id', params);
emailjs.send('service_ocwpv2p', 'template_0if2i6s', params)
.then(function(){
    alert('Email sent');
}).catch(function(){
    alert('fail to sent!');
});
}