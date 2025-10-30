// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    let menuOpen = false;
    
    menuToggle.addEventListener('click', function() {
        menuOpen = !menuOpen;
        if (menuOpen) {
            mobileMenu.style.transform = 'translateY(0)';
            mobileMenu.style.opacity = '1';
            mobileMenu.style.pointerEvents = 'auto';
            menuToggle.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            mobileMenu.style.transform = 'translateY(-100%)';
            mobileMenu.style.opacity = '0';
            mobileMenu.style.pointerEvents = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // 移动端菜单项点击后关闭菜单
    const mobileMenuItems = mobileMenu.querySelectorAll('a');
    mobileMenuItems.forEach(item => {
        item.addEventListener('click', function() {
            menuOpen = false;
            mobileMenu.style.transform = 'translateY(-100%)';
            mobileMenu.style.opacity = '0';
            mobileMenu.style.pointerEvents = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // 导航栏滚动效果
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.classList.add('py-2', 'shadow-md');
            navbar.classList.remove('py-3', 'shadow-sm');
        } else {
            navbar.classList.add('py-3', 'shadow-sm');
            navbar.classList.remove('py-2', 'shadow-md');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // 返回顶部按钮
    const backToTop = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.style.transform = 'translateY(0)';
            backToTop.style.opacity = '1';
        } else {
            backToTop.style.transform = 'translateY(20px)';
            backToTop.style.opacity = '0';
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 平滑滚动导航
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 考虑导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 表单提交处理
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 表单验证
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            // 简单验证
            if (!name) {
                alert('请输入您的姓名');
                isValid = false;
            } else if (!phone) {
                alert('请输入您的电话');
                isValid = false;
            } else if (!email) {
                alert('请输入您的邮箱');
                isValid = false;
            } else if (!subject) {
                alert('请选择咨询主题');
                isValid = false;
            } else if (!message) {
                alert('请输入咨询内容');
                isValid = false;
            }
            
            if (isValid) {
                // 这里可以添加AJAX提交表单的代码
                alert('感谢您的咨询！我们将尽快与您联系。');
                contactForm.reset();
            }
        });
    }
    
    // 元素出现动画
    function animateOnScroll() {
        const elements = document.querySelectorAll('.hover-lift');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const isVisible = (elementTop < window.innerHeight) && (elementBottom > 0);
            
            if (isVisible) {
                element.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }
    
    // 初始检查
    animateOnScroll();
    
    // 滚动时检查
    window.addEventListener('scroll', animateOnScroll);
    
    // 窗口大小改变时重置菜单状态
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            menuOpen = false;
            mobileMenu.style.transform = 'translateY(-100%)';
            mobileMenu.style.opacity = '0';
            mobileMenu.style.pointerEvents = 'none';
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});