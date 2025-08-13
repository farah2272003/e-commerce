const darkToggle = document.getElementById('darkModeToggle');
const body = document.body;
// او document.querySelector(body)
const icon = document.querySelector('#darkModeToggle i');

darkToggle.addEventListener('click', () => {
    const isDark = body.dataset.theme === 'dark';
    // هنا بشوف هل القيمة دارك ولا لا
    if (isDark) {
        // اللي بيشغل الدارك مود وحط الشمس و العكسdata-theme هنا كنت بتاكد ان لو هو اصلا في وضع الدارك و انت شغلت الزرار شيل ال
        body.removeAttribute('data-theme');
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        body.dataset.theme = 'dark';
        icon.classList.replace('fa-moon', 'fa-sun');
    }
});

// لل responsive
const menuBtn = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        //ان ال منيو يظهر none و ال  block نا بيبدل بين ال 
        const btnIcon = document.querySelector('.mobile-menu-toggle i');
        btnIcon.classList.toggle('fa-bars');
        btnIcon.classList.toggle('fa-times');
        // xهنا بيبدل الزراير يا تكون علي هيئة منيو او 
    });



