const roketEl = document.getElementById('roket');

roketEl.style.marginLeft = 155 + 'px';
roketEl.style.marginTop = 520 + 'px';

document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft'){
        roketEl.style.marginLeft = parseInt(roketEl.style.marginLeft) - 15 + 'px';
        if(parseInt(roketEl.style.marginLeft) < 0){
            roketEl.style.marginLeft = 0 + 'px';
        }
    }
    if(e.key === 'ArrowRight'){
        roketEl.style.marginLeft = parseInt(roketEl.style.marginLeft) + 15 + 'px';
        if(parseInt(roketEl.style.marginLeft) > 320){
            roketEl.style.marginLeft = 320 + 'px';
        }
    }
    if(e.key === 'ArrowUp'){
        roketEl.style.marginTop = parseInt(roketEl.style.marginTop) - 15 + 'px';
        if(parseInt(roketEl.style.marginTop) < 0){
            roketEl.style.marginTop = 0 + 'px';
        }
    }
    if(e.key === 'ArrowDown'){
        roketEl.style.marginTop = parseInt(roketEl.style.marginTop) + 15 + 'px';
        if(parseInt(roketEl.style.marginTop) > 520){
            roketEl.style.marginTop = 520 + 'px';
        }
    }
})