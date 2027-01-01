// Dove il petrolio diventa denaro, accanto a un numero si contano le monete: «1 moneta», «2 monete». Le cifre da sole coprono ogni numero: «12 petrolio» finisce con «2 petrolio».
const N=[...Array(10).keys(),11,21,31,41,51,61,71,81,91],conta=(...L)=>Object.fromEntries(N.flatMap(n=>L.map(([a,uno,piu])=>[n+' '+a,n+' '+(n===1?uno:piu)])));
export const MONETE={it:conta(['petrolio','moneta','monete']),en:conta(['oil','coin','coins'],['extra oil','extra coin','extra coins'],['free oil','free coin','free coins']),es:conta(['de petróleo','moneda','monedas'],['petróleo','moneda','monedas'])};
