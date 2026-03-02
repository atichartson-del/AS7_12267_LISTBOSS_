
const video   = document.getElementById('bgVideo');
const btnPlay  = document.getElementById('btnPlay');
const btnPause = document.getElementById('btnPause');
const navbar   = document.querySelector('.navbar');
const form     = document.getElementById('registerForm');


btnPlay.addEventListener('click', function () {
  video.play();
  btnPlay.style.opacity  = '0.6';
  btnPause.style.opacity = '1';
});

btnPause.addEventListener('click', function () {
  video.pause();
  btnPause.style.opacity = '0.6';
  btnPlay.style.opacity  = '1';
});


window.addEventListener('scroll', function () {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name     = document.getElementById('fullname').value.trim();
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const gender   = document.querySelector('input[name="gender"]:checked');
  const position = document.getElementById('position').value;


  if (!name) {
    alert('กรุณากรอกชื่อ-นามสกุล');
    return;
  }
  if (!email) {
    alert('กรุณากรอกอีเมล');
    return;
  }
  if (!password) {
    alert('กรุณากรอกรหัสผ่าน');
    return;
  }
  if (!gender) {
    alert('กรุณาเลือกเพศ');
    return;
  }
  if (!position) {
    alert('กรุณาเลือกตำแหน่ง');
    return;
  }

  alert(
    'ลงทะเบียนสำเร็จ!\n' +
    'ชื่อ: ' + name + '\n' +
    'อีเมล: ' + email + '\n' +
    'เพศ: ' + gender.value + '\n' +
    'ตำแหน่ง: ' + position
  );

  form.reset();
});