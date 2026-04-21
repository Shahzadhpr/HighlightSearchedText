const $ = document
const inputElem = $.querySelector('input')
const btnElem = $.querySelector('button')
const paragraphElem = $.querySelector('#paragraph')

btnElem.addEventListener('click', () =>{

    let inputValue = inputElem.value

    //Regex
    let searchRegex = new RegExp(`${inputValue}`, 'gi')
    paragraphElem.innerHTML = paragraphElem.textContent.replace(searchRegex, item => `<mark>${item}</mark>`)

})