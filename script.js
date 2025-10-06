document.addEventListener('DOMContentLoaded', function() {
    
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');           
            
            tabTriggers.forEach(t => t.classList.remove('active'));
                        
            this.classList.add('active');            
            
            tabContents.forEach(content => {
                content.classList.remove('active');
                content.style.display = 'none';
            });
            
            
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.style.display = 'block';
                targetContent.classList.add('active');
            }
        });
    });
    
    
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const accordionItem = this.closest('.accordion-item');
            const isActive = accordionItem.classList.contains('active');
            
            
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });            
            
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });
});