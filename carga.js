(()=>{const a=document.documentElement.dataset.sitio==="web",n=a||["/juego","/invitacion/jugar"].includes(location.pathname),c=a||matchMedia("(prefers-reduced-motion: reduce)").matches,p=new URL(`assets/${c?"marca":"entrada"}.webp`,document.currentScript.src),e=document.createElement("dialog");e.id="carga-pl",e.setAttribute("aria-label","Readapt_Exergames"),e.innerHTML=`
    <svg class="pista-pl" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <path id="carril-pl" d="M-240 800 H155 C490 800 880 135 1320 135 H1780"/>
        <linearGradient id="luz-pl"><stop stop-color="#157aff"/><stop offset="1" stop-color="#49eaff"/></linearGradient>
      </defs>
      <g fill="none">
        ${Array.from({length:9},(i,m)=>`<use href="#carril-pl" y="${(m-4)*42}"/>`).join("")}
        <use class="reto-pl" href="#carril-pl" y="126"/>
        <use class="reto-pl dos" href="#carril-pl" y="-84"/>
      </g>
    </svg>
    <div class="centro-pl">
      <img width="196" height="196" alt="" src="${p.href}">
      <div class="firma-pl">Readapt<span>_Exergames</span></div>
      <div class="subtitulo-pl">${n?"Juegos deportivos":"Panel de readaptación"}</div>
      <div class="progreso-pl" aria-hidden="true"></div>
      <div class="estado-pl" role="status"></div>
    </div>
    <button type="button" hidden>Omitir intro</button>`,document.body.append(e),e.showModal();const s=e.querySelector(".estado-pl"),t=e.querySelector("button"),u=performance.now();let r;function o(){clearTimeout(r),clearTimeout(l),e.close(),e.remove()}function d(){clearTimeout(l),s.textContent=`No se pudo abrir. ${a?"Comprueba tu conexión a internet.":"Comprueba que el servidor esté encendido."}`,t.hidden=!1,t.textContent="Reintentar",t.onclick=()=>location.reload(),e.classList.add("fallo")}const l=setTimeout(d,a?9e4:3e4);window.cargaPL={etapa(i){s.textContent=i},error:d,terminar(){if(clearTimeout(l),c){o();return}s.textContent=n?"Juego listo":"Panel listo",e.classList.add("lista-pl"),t.hidden=!1,t.onclick=o,r=setTimeout(()=>{e.classList.add("saliendo"),r=setTimeout(o,250)},Math.max(0,2e3-(performance.now()-u)))}},e.oncancel=i=>{i.preventDefault(),e.classList.contains("lista-pl")&&o()},window.cargaPL.etapa(n?"Preparando el juego…":"Conectando al panel…")})();
