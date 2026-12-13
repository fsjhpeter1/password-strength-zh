const COMMON=['password','123456','12345678','qwerty','abc123','111111','iloveyou','admin','letmein','000000','123123','888888','a123456','password1'];
export function checkPassword(pw){
  if(typeof pw!=='string'||pw.length===0) return {score:0,level:'太弱',entropyBits:0,suggestions:['請輸入密碼']};
  let charset=0; const kinds=[];
  if(/[a-z]/.test(pw)){charset+=26;kinds.push('lower');}
  if(/[A-Z]/.test(pw)){charset+=26;kinds.push('upper');}
  if(/\d/.test(pw)){charset+=10;kinds.push('digit');}
  if(/[^A-Za-z0-9]/.test(pw)){charset+=33;kinds.push('symbol');}
  const entropyBits=Math.round(pw.length*Math.log2(charset||1));
  let score=Math.min(50,pw.length*3)+kinds.length*10;
  const suggestions=[];
  if(pw.length<8) suggestions.push('長度至少 8 個字元，12 個以上更好');
  if(!kinds.includes('upper')) suggestions.push('加入大寫英文字母');
  if(!kinds.includes('lower')) suggestions.push('加入小寫英文字母');
  if(!kinds.includes('digit')) suggestions.push('加入數字');
  if(!kinds.includes('symbol')) suggestions.push('加入符號，例如 ! @ #');
  const lower=pw.toLowerCase();
  if(COMMON.some(c=>lower.includes(c))){score-=40;suggestions.push('不要使用常見密碼或連續數字');}
  if(/(.)\1\1/.test(pw)){score-=15;suggestions.push('避免同一個字元重複三次以上');}
  if(/(012|123|234|345|456|567|678|789|abc|bcd|cde)/i.test(pw)){score-=10;suggestions.push('避免 123、abc 這類連續排列');}
  score=Math.max(0,Math.min(100,score));
  const level=score>=80?'非常強':score>=60?'強':score>=40?'普通':'太弱';
  if(suggestions.length===0) suggestions.push('很好，記得每個網站用不同密碼');
  return {score,level,entropyBits,kinds,suggestions};
}
export default checkPassword;
