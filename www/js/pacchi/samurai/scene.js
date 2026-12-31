export default K=>new Proxy({},{get:()=>()=>"" ,ownKeys:()=>[],has:()=>true});
