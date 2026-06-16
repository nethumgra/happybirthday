document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const phase1 = document.getElementById('phase1');
    const phase2 = document.getElementById('phase2');
    const phase3 = document.getElementById('phase3');
    
    const startBtn = document.getElementById('startBtn');
    const windBtn = document.getElementById('windBtn');
    const nextBtn = document.getElementById('nextBtn');
    const scissorBtn = document.getElementById('scissorBtn');
    
    const flames = document.querySelectorAll('.flame');
    const cake = document.querySelector('.cake');
    const cakeSlice = document.getElementById('cakeSlice');
    
    const grandOpeningContent = document.getElementById('grandOpeningContent');
    const ribbonContainer = document.querySelector('.ribbon-container');
    const scissor = document.getElementById('scissor');

    // Transitions
    function switchScreen(fromScreen, toScreen) {
        fromScreen.classList.remove('active');
        setTimeout(() => {
            toScreen.classList.add('active');
        }, 800); // Wait for fade out
    }

    // Phase 1 -> Phase 2
    startBtn.addEventListener('click', () => {
        switchScreen(phase1, phase2);
    });

    // Phase 2: Wind Button -> Blow Candles -> Cut Cake
    windBtn.addEventListener('click', () => {
        // Blow out candles
        flames.forEach(flame => {
            flame.classList.add('extinguished');
        });
        
        windBtn.disabled = true;
        windBtn.style.opacity = '0.5';

        // Wait a bit, then cut the cake automatically
        setTimeout(() => {
            // "Cut" the cake visually by showing slice animation
            cake.classList.add('cut');
            cakeSlice.classList.remove('hidden');
            
            // Show next button after cut animation finishes
            setTimeout(() => {
                nextBtn.classList.remove('hidden');
                nextBtn.style.opacity = 0;
                // trigger reflow
                void nextBtn.offsetWidth;
                nextBtn.style.opacity = 1;
            }, 1500);
            
        }, 1500);
    });

    // Phase 2 -> Phase 3
    nextBtn.addEventListener('click', () => {
        switchScreen(phase2, phase3);
        
        // Trigger curtain opening after phase transition
        setTimeout(() => {
            phase3.classList.add('curtains-open');
            
            setTimeout(() => {
                grandOpeningContent.classList.remove('hidden');
            }, 1000);
        }, 800);
    });

    // Phase 3: Cut Ribbon -> Redirect
    scissorBtn.addEventListener('click', () => {
        scissorBtn.disabled = true;
        scissorBtn.style.opacity = '0.5';
        
        // Trigger scissor snip
        scissor.classList.add('cutting');
        
        setTimeout(() => {
            ribbonContainer.classList.add('ribbon-cut');
            
            // Redirect after ribbon falls
            setTimeout(() => {
                window.location.href = "https://retailshop.lk";
            }, 2000);
        }, 400); // sync with scissor snip animation
    });
});
