import Image from "next/image";

/** Two seconds, once per visit, CSS only. It never blocks input and the hero loads beneath it. */
export function Intro() {
  return (
    <div className="intro" aria-hidden>
      <div className="intro-leaf" /><div className="intro-leaf" />
      <div className="intro-mark"><i /><b><Image src="/images/logo-mark.png" alt="" width={249} height={338} loading="eager" /></b></div>
    </div>
  );
}
export const introScript = `try{if(localStorage.theme==='dark')document.documentElement.dataset.theme='dark'}catch(e){}try{if(location.pathname!=='/'||sessionStorage.ls)document.documentElement.dataset.intro='seen';sessionStorage.ls=1}catch(e){document.documentElement.dataset.intro='seen'}`;
