/** Серверде де, клиентте де қолданылатын тұрақтылар («use client»-сіз файл). */

export const A11Y_KEY = "smartkorkem-a11y";

/** <head>-те React-тан бұрын орындалатын скрипт (applyA11y-мен бірдей логика) */
export const A11Y_BOOT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem("${A11Y_KEY}")||"null");if(!s)return;var d=document.documentElement;if(s.font===150||s.font===200)d.setAttribute("data-a11y-font",String(s.font));if(s.scheme==="bw"||s.scheme==="yellow"||s.scheme==="dark")d.setAttribute("data-a11y-scheme",s.scheme);if(s.noImages)d.setAttribute("data-a11y-images","off");if(s.noMotion)d.setAttribute("data-a11y-motion","off");if(s.wideSpacing)d.setAttribute("data-a11y-spacing","wide");}catch(e){}})();`;

