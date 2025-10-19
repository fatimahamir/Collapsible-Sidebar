document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const toggleIcon = toggleBtn.querySelector('i');
    const navLinks = document.querySelectorAll('.nav-links .nav-item'); 

    sidebar.classList.add('collapsed');

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('expanded');

        if (sidebar.classList.contains('expanded')) {
            toggleIcon.classList.remove('fa-bars');
            toggleIcon.classList.add('fa-times');
        } else {
            toggleIcon.classList.remove('fa-times');
            toggleIcon.classList.add('fa-bars');
        }
    });

    navLinks.forEach(item => {
        if (!item.classList.contains('nav-header')) {
            item.addEventListener('click', (e) => {
                const clickedItem = e.currentTarget; 
                
                navLinks.forEach(nav => {
                    nav.classList.remove('active');
                });

                clickedItem.classList.add('active');
            });
        }
    });
});

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    
    sidebar.classList.toggle('expanded');
}