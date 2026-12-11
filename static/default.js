
//Navigation
const buttons = document.querySelectorAll('.nav a')

function select_nav(btn){
    buttons.forEach((btn)=>{
            btn.classList.remove('selected')
        })
        btn.classList.add('selected');
}

buttons.forEach((btn) =>{
    btn.addEventListener('click',()=>{
        select_nav(btn)        
        //Redirect
        let dest = btn.textContent;
        window.location = `#${dest}`
    })
})


//NAV BURGER
document.getElementById('burger').addEventListener('click',()=>{
    document.querySelector('.nav_links').classList.toggle('nav_opened')
})



// LANGUAGES
async function set_lang(lang){
    const response = await fetch(`./static/lang/${lang}.json`);
    const json = await response.json();

    const dataset = document.querySelectorAll('[data-i18n]');
    dataset.forEach((el)=>{
        const dataset = el.getAttribute('data-i18n')
 
        const keys = dataset.split('.')
        const trad = keys.reduce((obj,key)=>{
            return obj[key];
        }, json)
        
        el.textContent = trad
    })

    // document.documentElement.lang = lang;
}

function set_default_lang(){
    const browser_lang = navigator.language.split('-')[0];
    if (["fr","en","ja"].includes(browser_lang)){
        set_lang(browser_lang)
    } else {
        set_lang("en")
    }
}

set_default_lang()
