document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar Effect เมื่อเลื่อนหน้าจอ
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. Hamburger Menu สำหรับมือถือและแท็บเล็ต
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // 3. ระบบ Modal Popup สำหรับสั่งซื้อสินค้า / จองโปรโมชั่น
  const modal = document.getElementById('booking-modal');
  const closeModalBtn = document.getElementById('close-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const selectedItemText = document.getElementById('selected-item-text');
  const bookingForm = document.getElementById('booking-form');
  const formSuccess = document.getElementById('form-success');

  // เปิด Modal พร้อมแสดงชื่อสินค้า/โปรโมชั่นที่กดเลือก
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const itemName = btn.getAttribute('data-item');
      selectedItemText.textContent = `รายการที่เลือก: ${itemName}`;
      
      // รีเซ็ตฟอร์มให้พร้อมกรอกใหม่เสมอ
      bookingForm.reset();
      bookingForm.classList.remove('hidden');
      formSuccess.classList.add('hidden');
      
      modal.classList.add('active');
    });
  });

  // ปิด Modal เมื่อกดปุ่ม X
  closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่อง
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });

  // จัดการการส่งฟอร์มลงทะเบียน
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingForm.classList.add('hidden');
    formSuccess.classList.remove('hidden');
  });
});