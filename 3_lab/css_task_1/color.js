const textBlock = document.querySelector('.colorized');
if (textBlock) {

    const text = textBlock.innerText;
    textBlock.innerHTML = '';

    for (let i = 0; i < text.length; i++) {
        const letter = text[i];
        if (letter === ' ') {
            textBlock.innerHTML += ' ';
        } else {
            textBlock.innerHTML += `<span>${letter}</span>`;
        }
    }
}