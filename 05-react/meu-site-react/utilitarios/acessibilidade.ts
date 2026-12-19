export type EstadoAcessibilidade = {
  escala: number;
  pretoEBranco: boolean;
  escuro: boolean;
  contraste: boolean;
};

export const CHAVE_ARMAZENAMENTO = "preferenciasAcessibilidade";

export const ESCALA = { minima: 80, maxima: 140, passo: 10 } as const;

export const ACESSIBILIDADE_PADRAO: EstadoAcessibilidade = {
  escala: 100,
  pretoEBranco: false,
  escuro: true,
  contraste: false,
};

export const SCRIPT_INICIAL = `(function(){try{var s=JSON.parse(localStorage.getItem("${CHAVE_ARMAZENAMENTO}"));if(!s)return;var r=document.documentElement;if(s.escala)r.style.setProperty("--escala-pagina",String(s.escala/100));if(s.pretoEBranco)r.classList.add("preto-e-branco");if(s.escuro)r.classList.add("modo-escuro");if(s.contraste)r.classList.add("alto-contraste");}catch(e){}})();`;