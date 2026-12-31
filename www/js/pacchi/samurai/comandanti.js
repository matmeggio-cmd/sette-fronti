export default {
 chi:{JTY:['Ishida Mitsunari','a','b'],JMO:['Mori Terumoto','a','b'],JSH:['Shimazu Yoshihiro','a','b'],JTO:['Tokugawa Ieyasu','a','b'],JDA:['Date Masamune','a','b']},
 carattere:({T,D,N,k})=>({
  JTY:k('A','x','x',[1,1],.05,x=>T(x),'x',['x'],['x'],'x','x','x'),JMO:k('B','x','x',[1,1],.05,x=>T(x),'x',['x'],['x'],'x','x','x'),JSH:k('C','x','x',[1,1],.05,x=>T(x),'x',['x'],['x'],'x','x','x'),JTO:k('D','x','x',[1,1],.05,x=>T(x),'x',['x'],['x'],'x','x','x'),JDA:k('E','x','x',[1,1],.05,x=>T(x),'x',['x'],['x'],'x','x','x')}),
 ritratti:()=>({})};
