/* Learning order v11: display-only metadata; no network, state, or content mutation. */
(()=>{'use strict';
const POS_OVERRIDES=Object.freeze({"wda86568c75ea":"determiner","wc82e0944a541":"determiner","w0747c8c5c8ee":"determiner","w84c7926b23f2":"determiner","w9e63d668d4d5":"determiner","w6c43e6b33ba0":"determiner","w5712d0a7e244":"determiner","we383907ce464":"determiner","wcd3e047c16d9":"noun","w334c864958eb":"noun","w187f26a15fd4":"noun","w0f03229cb0c6":"noun","w6f1e028e5b9e":"noun","wcc75e226b79e":"noun","w4f169efc0b1d":"noun","wdb74d9475a92":"noun","w47afeaa9cb35":"noun","w7f48c826ef3a":"noun","we6a09828e279":"noun","w0720bd84625a":"noun","wf5d118abcc04":"pronoun","w1384259ec407":"pronoun","w45a011c75186":"pronoun","we12c3a65c37a":"pronoun","wd2003bcaa69d":"adverb","w147f4caf290f":"adverb","we0b50246c14a":"adverb","w24507cfac551":"noun","wdddeadc3665e":"preposition","w142394915d6c":"preposition","w3228b4e400be":"adverb"});
const TOPICS=Object.freeze({"A0|People and identity":{"zh":"人物與身分","en":"People and identity","order":5},"A0|Interpersonal interaction":{"zh":"人際互動","en":"Interpersonal interaction","order":4},"A0|Verbs and sentence structure":{"zh":"動詞與句構","en":"Verbs and sentence structure","order":9},"A0|Sentence patterns and interaction":{"zh":"句型與互動","en":"Sentence patterns and interaction","order":10},"A0|Nouns and articles":{"zh":"名詞與冠詞","en":"Nouns and articles","order":7},"A0|Nouns and demonstratives":{"zh":"名詞與指示","en":"Nouns and demonstratives","order":8},"A0|Greetings and introductions":{"zh":"問候與自介","en":"Greetings and introductions","order":1},"A0|Alphabet":{"zh":"字母","en":"Alphabet","order":1},"A0|Learning strategies":{"zh":"學習策略","en":"Learning strategies","order":12},"A0|Adjectives and numbers":{"zh":"形容詞與數字","en":"Adjectives and numbers","order":6},"A0|Descriptions":{"zh":"描述","en":"Descriptions","order":99},"A0|Numbers":{"zh":"數字","en":"Numbers","order":6},"A0|Quantity and people":{"zh":"數量與人物","en":"Quantity and people","order":6},"A0|Time":{"zh":"時間","en":"Time","order":11},"A0|Comparison":{"zh":"比較","en":"Comparison","order":99},"A0|Pronunciation":{"zh":"發音","en":"Pronunciation","order":1},"A0|Pronunciation and spelling":{"zh":"發音與書寫","en":"Pronunciation and spelling","order":1},"A1|Transactions":{"zh":"交易","en":"Transactions","order":4},"A1|Transport":{"zh":"交通","en":"Transport","order":6},"A1|People":{"zh":"人物","en":"People","order":1},"A1|Pronouns":{"zh":"代名詞","en":"Pronouns","order":99},"A1|Pronouns and quantity":{"zh":"代名詞與數量","en":"Pronouns and quantity","order":99},"A1|Pronouns and articles":{"zh":"代詞與冠詞","en":"Pronouns and articles","order":3},"A1|Leisure":{"zh":"休閒","en":"Leisure","order":9},"A1|Articles and quantity":{"zh":"冠詞與數量","en":"Articles and quantity","order":3},"A1|Verbs":{"zh":"動詞","en":"Verbs","order":7},"A1|Reflexive verbs":{"zh":"反身動詞","en":"Reflexive verbs","order":7},"A1|Noun gender and number":{"zh":"名詞性數","en":"Noun gender and number","order":3},"A1|Questions":{"zh":"問句","en":"Questions","order":99},"A1|Places":{"zh":"地點","en":"Places","order":5},"A1|Places and transport":{"zh":"地點與交通","en":"Places and transport","order":5},"A1|Sensations and health situations":{"zh":"感覺與健康情境","en":"Sensations and health situations","order":8},"A1|Descriptions":{"zh":"描述","en":"Descriptions","order":2},"A1|Numbers and arithmetic":{"zh":"數字運算","en":"Numbers and arithmetic","order":99},"A1|Travel and arrangements":{"zh":"旅行與安排","en":"Travel and arrangements","order":99},"A1|Daily actions":{"zh":"日常動作","en":"Daily actions","order":7},"A1|Dates and times":{"zh":"日期與時間","en":"Dates and times","order":10},"A1|Tenses":{"zh":"時態","en":"Tenses","order":99},"A1|Time":{"zh":"時間","en":"Time","order":10},"A1|Time and adverbs":{"zh":"時間與副詞","en":"Time and adverbs","order":10},"A1|Time and tenses":{"zh":"時間與時態","en":"Time and tenses","order":10},"A1|Formal communication":{"zh":"正式溝通","en":"Formal communication","order":99},"A1|Objects and shopping":{"zh":"物品與購物","en":"Objects and shopping","order":4},"A1|Present tense":{"zh":"現在式","en":"Present tense","order":1},"A1|Everyday nouns":{"zh":"生活名詞","en":"Everyday nouns","order":7},"A1|Everyday expressions":{"zh":"生活片語","en":"Everyday expressions","order":99},"A1|Work and arrangements":{"zh":"職場與安排","en":"Work and arrangements","order":12},"A1|Complex sentences":{"zh":"複句","en":"Complex sentences","order":99},"A1|Understanding information":{"zh":"資訊理解","en":"Understanding information","order":99},"A1|Money":{"zh":"金錢","en":"Money","order":4},"A1|Food and drink":{"zh":"飲食","en":"Food and drink","order":3},"A2|Agreement and pronouns":{"zh":"一致與代詞","en":"Agreement and pronouns","order":5},"A2|Pronouns":{"zh":"代名詞","en":"Pronouns","order":5},"A2|Pronouns and quantity":{"zh":"代名詞與數量","en":"Pronouns and quantity","order":6},"A2|Pronouns and commands":{"zh":"代詞與命令","en":"Pronouns and commands","order":5},"A2|Accommodation and services":{"zh":"住宿與服務","en":"Accommodation and services","order":9},"A2|Articles and quantity":{"zh":"冠詞與數量","en":"Articles and quantity","order":6},"A2|Sentence patterns":{"zh":"句型","en":"Sentence patterns","order":8},"A2|Cognates":{"zh":"同源字","en":"Cognates","order":99},"A2|Feelings and relationships":{"zh":"心情與人際","en":"Feelings and relationships","order":11},"A2|Sensations and the body":{"zh":"感覺與身體","en":"Sensations and the body","order":11},"A2|Narration":{"zh":"敘事","en":"Narration","order":2},"A2|Numbers and arithmetic":{"zh":"數字運算","en":"Numbers and arithmetic","order":99},"A2|Directions and transport":{"zh":"方位與交通","en":"Directions and transport","order":10},"A2|Travel and arrangements":{"zh":"旅行與安排","en":"Travel and arrangements","order":12},"A2|Tenses":{"zh":"時態","en":"Tenses","order":1},"A2|Time and adverbs":{"zh":"時間與副詞","en":"Time and adverbs","order":12},"A2|Comparison":{"zh":"比較","en":"Comparison","order":4},"A2|Special uses and false friends":{"zh":"特殊用法","en":"Special uses and false friends","order":1},"A2|Expressing feelings":{"zh":"表達感受","en":"Expressing feelings","order":11},"A2|Complex sentences":{"zh":"複句","en":"Complex sentences","order":7},"A2|Mood and tone":{"zh":"語氣","en":"Mood and tone","order":99},"A2|Requests and transactions":{"zh":"請求與交易","en":"Requests and transactions","order":10},"A2|Reported speech":{"zh":"轉述","en":"Reported speech","order":99},"A2|Past tenses":{"zh":"過去時態","en":"Past tenses","order":1},"B1|Pronouns":{"zh":"代名詞","en":"Pronouns","order":8},"B1|Clauses and voice":{"zh":"子句與語態","en":"Clauses and voice","order":1},"B1|Practical tasks and exam language":{"zh":"實務與考試","en":"Practical tasks and exam language","order":99},"B1|Work":{"zh":"工作","en":"Work","order":99},"B1|Tenses and narration":{"zh":"時態與敘事","en":"Tenses and narration","order":1},"B1|Future and conditional":{"zh":"未來與條件","en":"Future and conditional","order":2},"B1|Formal communication":{"zh":"正式溝通","en":"Formal communication","order":10},"B1|Workplace":{"zh":"職場","en":"Workplace","order":9},"B1|Workplace interaction":{"zh":"職場互動","en":"Workplace interaction","order":99},"B1|Complex sentences":{"zh":"複句","en":"Complex sentences","order":4},"B1|Complex clauses and modifiers":{"zh":"複句與修飾","en":"Complex clauses and modifiers","order":7},"B1|Voice":{"zh":"語態","en":"Voice","order":6},"B1|Mood and tone":{"zh":"語氣","en":"Mood and tone","order":2},"B1|Argumentation":{"zh":"論證","en":"Argumentation","order":11},"B1|Understanding information":{"zh":"資訊理解","en":"Understanding information","order":12},"B1|Reported speech":{"zh":"轉述","en":"Reported speech","order":5},"B2|Agreement and cohesion":{"zh":"一致與銜接","en":"Agreement and cohesion","order":7},"B2|Writing and synthesis":{"zh":"寫作與綜合","en":"Writing and synthesis","order":9},"B2|Tenses":{"zh":"時態","en":"Tenses","order":3},"B2|Tense and mood":{"zh":"時態與語氣","en":"Tense and mood","order":2},"B2|Social issues":{"zh":"社會議題","en":"Social issues","order":11},"B2|Workplace interaction":{"zh":"職場互動","en":"Workplace interaction","order":10},"B2|Complex sentences":{"zh":"複句","en":"Complex sentences","order":5},"B2|Voice, cause and effect":{"zh":"語態與因果","en":"Voice, cause and effect","order":6},"B2|Tone and stance":{"zh":"語氣與立場","en":"Tone and stance","order":1},"B2|Pragmatics and synthesis":{"zh":"語用與綜合","en":"Pragmatics and synthesis","order":12},"B2|Linking arguments":{"zh":"論證連接","en":"Linking arguments","order":8},"B2|Argument patterns":{"zh":"論述句型","en":"Argument patterns","order":99},"B2|Reporting and media":{"zh":"轉述與媒體","en":"Reporting and media","order":4}});

const LEVELS=['A0','A1','A2','B1','B2','C1','C2'];
const CLASS_DEFS=[
 ['alphabet','字母與發音','Letters & sounds'],['number','數字與運算','Numbers & arithmetic'],
 ['noun','名詞','Nouns'],['determiner','冠詞與限定詞','Articles & determiners'],
 ['pronoun','代名詞','Pronouns'],['adjective','形容詞','Adjectives'],['verb','動詞','Verbs'],
 ['adverb','副詞','Adverbs'],['preposition','介系詞','Prepositions'],['conjunction','連接詞','Conjunctions'],
 ['phrase','片語與固定搭配','Phrases & collocations'],['sentence','句型與完整句子','Patterns & sentences'],
 ['question','問句','Questions'],['other','其他','Other']
];
const CLASSES=Object.freeze(Object.fromEntries(CLASS_DEFS.map(([key,zh,en],order)=>[key,Object.freeze({key,zh,en,order,isPhrase:['phrase','sentence','question'].includes(key)})])));
const WORD_CLASS={'Alphabet / pronunciation':'alphabet','Number / operation':'number',Noun:'noun','Article / determiner':'determiner',Determiner:'determiner',Article:'determiner',Pronoun:'pronoun',Adjective:'adjective',Verb:'verb',Adverb:'adverb',Preposition:'preposition',Conjunction:'conjunction',Question:'question',Expression:'phrase',Phrase:'phrase','Phrase / sentence pattern':'phrase',Sentence:'sentence','Sentence pattern':'sentence'};
const collator=new Intl.Collator('fr',{numeric:true,sensitivity:'base'});
const fold=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase().trim();
const cleanWord=s=>fold(s).replace(/^(?:le |la |les |un |une |des |l')/,'').replace(/[.!?…]+$/g,'').trim();
const levelRank=l=>{const n=LEVELS.indexOf(l);return n<0?99:n};
const primaryUnit=e=>{const ids=[...new Set([...(e.unitIds||[]),...(e.unitId?[e.unitId]:[])])].filter(s=>/^(?:A0|A1|A2|B1|B2|C1|C2)-\d+$/.test(s));return ids.sort((a,b)=>levelRank(a.split('-')[0])-levelRank(b.split('-')[0])||Number(a.split('-')[1])-Number(b.split('-')[1]))[0]||''};
function classifyWord(e){
 let key=(CLASSES[e.studyClass]?e.studyClass:null)||POS_OVERRIDES[e.id]||WORD_CLASS[e.posEn]||WORD_CLASS[e.pos]||'other';
 // A full sentence/question is separated only inside a phrase-like source class.
 // A multiword noun, e.g. salle de bains, always remains a noun.
 if(key==='phrase'&&/\?\s*$/.test(e.fr||''))key='question';
 else if(key==='phrase'&&/[.!]\s*$/.test(e.fr||'')&&/\s/.test(String(e.fr||'').trim()))key='sentence';
 return CLASSES[key];
}
const isPhrase=e=>classifyWord(e).isPhrase;
const topic=(key,zh,en,order,value=0)=>({key,zh,en,order,value});
const BASICS={zero:0,un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,trente:30,quarante:40,cinquante:50,soixante:60,septante:70,huitante:80,nonante:90};
function frenchInteger(text){
 const words=fold(text).replace(/-/g,' ').replace(/\bquatre vingts?\b/g,'quatrevingt').split(/\s+/).filter(x=>x&&x!=='et');
 let total=0,part=0;if(!words.length)return null;
 for(const w of words){if(w==='quatrevingt')part+=80;else if(Object.prototype.hasOwnProperty.call(BASICS,w))part+=BASICS[w];else if(/^cents?$/.test(w))part=(part||1)*100;else if(w==='mille'){total+=(part||1)*1000;part=0}else if(/^millions?$/.test(w)){total+=(part||1)*1000000;part=0}else return null}
 return total+part;
}
function displayedNumber(s){
 const raw=String(s||'');const m=raw.match(/(?:^|[—→])\s*([+-]?\d(?:[\d \u00a0\u202f]*\d)?(?:[.,]\d+)?)(?=\s*(?:$|[—→%]))/);
 if(m)return Number(m[1].replace(/[ \u00a0\u202f]/g,'').replace(',','.'));
 return frenchInteger(raw);
}
const ORDINALS={'premier':1,'premiere':1,'deuxieme':2,'second':2,'seconde':2,'troisieme':3,'quatrieme':4,'cinquieme':5,'sixieme':6,'septieme':7,'huitieme':8,'neuvieme':9,'dixieme':10,'vingt et unieme':21};
function numberTopic(e){
 const fr=fold(e.fr), raw=String(e.fr||''),spoken=fold(e.say||''),prefix=fr.split('→')[0].trim();let m;
 if(['cardinal','cardinals'].includes(e.sequenceGroup)&&Number.isFinite(e.numericValue))return topic('cardinal','基數：由小到大','Cardinal numbers: ascending',0,e.numericValue);
 if(Number.isFinite(e.ordinalValue))return topic('ordinal','序數：第一、第二…','Ordinal numbers',10,e.ordinalValue);
 const explicit={decimal:['小數','Decimals',20],fraction:['分數','Fractions',30],percent:['百分比','Percentages',40],arithmetic:['四則運算：加、減、乘、除','Arithmetic: add, subtract, multiply, divide',50]};
 if(explicit[e.sequenceGroup]){const [zh,en,order]=explicit[e.sequenceGroup];return topic(e.sequenceGroup,zh,en,order,e.studyOrder??e.numericValue??0)}
 if((m=prefix.match(/^(\d{1,2})\s*h\s*(\d{1,2})/)))return topic('clock','時間讀法','Clock times',70,+m[1]*60 + +m[2]);
 if(/^le \d+(?:er|e)? /.test(prefix))return topic('date','日期讀法','Dates',80,Number(prefix.match(/\d+/)?.[0])||0);
 if(ORDINALS[fr]!==undefined)return topic('ordinal','序數：第一、第二…','Ordinal numbers',10,ORDINALS[fr]);
 if(/pour cent|%/.test(fr)){
  let v=Number((prefix.match(/[\d.,]+/)||[])[0]?.replace(',','.'));if(!Number.isFinite(v))v=frenchInteger(fr.replace(/pour cent.*$/,'').trim());
  return topic('percent','百分比','Percentages',40,v??Infinity);
 }
 const fractions={'un quart':.25,'un tiers':1/3,'un demi':.5,'la moitie':.5,'trois quarts':.75};
 if(fractions[fr]!==undefined)return topic('fraction','分數','Fractions',30,fractions[fr]);
 if(fr.includes('virgule')||/^[\d ]+,\d/.test(fr)){
  let v=displayedNumber(prefix);
  if(v==null){const parts=(spoken.includes('virgule')?spoken:fr).split('virgule').map(x=>x.trim());const left=frenchInteger(parts[0]);const right=frenchInteger(parts[1]);if(left!==null&&right!==null)v=Number(left+'.'+String(right));}
  return topic('decimal','小數','Decimals',20,v??Infinity);
 }
 if(/[+−×÷=]/.test(prefix)||['plus','moins','fois','divise par','egale'].includes(fr)){
  const op=/\+/.test(prefix)||fr==='plus'?0:/−/.test(prefix)||fr==='moins'?1:/×/.test(prefix)||fr==='fois'?2:/÷/.test(prefix)||fr==='divise par'?3:4;
  return topic('arithmetic','四則運算：加、減、乘、除','Arithmetic: add, subtract, multiply, divide',50,op*100000+( /[+−×÷=]/.test(prefix)?1000+Number(prefix.match(/\d+/)?.[0]||0):0));
 }
 let v=displayedNumber(raw);if(v==null)v=frenchInteger(fr);
 if(v!==null)return topic('cardinal','基數：由小到大','Cardinal numbers: ascending',0,v);
 if(/environ|moins de|plus de|dizaine|douzaine|dollars|personnes|total de/.test(fr))return topic('quantity','數量與概數','Quantities and approximations',60,({'une dizaine':10,'une douzaine':12,'moins de vingt':20,'un total de trente':30,'environ cinquante':50,'quatre-vingts dollars':80,'quatre-vingt-un dollars':81,'plus de cent':100,'deux cents personnes':200})[fr]??Infinity);
 return topic('math-terms','運算與數量詞彙','Arithmetic and quantity terms',55,0);
}
const ACCENTS=['à','â','ç','è','é','ê','ë','î','ï','ô','ù','û','ü','ÿ','œ','æ'];
function letterTopic(e){
 const raw=String(e.fr||'').trim();let m;
 if((m=raw.match(/^([A-Z])\s+([a-z])$/))&&m[1].toLowerCase()===m[2])return topic('alphabet','基本字母 A–Z','Basic alphabet A–Z',0,m[1].charCodeAt(0)-65);
 if((m=raw.match(/^([À-ÖØ-ÞŒÆ])\s+([à-öø-ÿœæ])$/)))return topic('accents','重音字母與合字','Accented letters and ligatures',10,ACCENTS.indexOf(m[2])<0?99:ACCENTS.indexOf(m[2]));
 if(e.spanishOnly||/espagnol/i.test(raw))return topic('spanish-letter','西文字母對照','Spanish letter comparison',90,0);
 const f=fold(raw),vowel=['e —','é —','è —','ê —','u —','ou —','eu —','au —','eau —','oi —'];
 const ix=vowel.map(fold).findIndex(x=>f.startsWith(x));
 if(ix>=0)return topic('vowel-spellings','母音與拼讀組合','Vowels and spelling patterns',20,ix);
 const nasals=['an —','on —','in —'];const nx=nasals.findIndex(x=>f.startsWith(x));if(nx>=0)return topic('nasals','鼻化母音','Nasal vowels',30,nx);
 if(/liaison|elision|accent stress|final consonants/i.test(f))return topic('connected-speech','連音、省音與節奏','Connected speech, elision and rhythm',50,['final consonants','elision','liaison','accent stress'].findIndex(x=>f.startsWith(x)));
 return topic('consonant-spellings','子音與拼讀組合','Consonants and spelling patterns',40,0);
}
const WEEKDAYS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const MONTHS=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
function wordTopic(e){
 const cls=classifyWord(e);if(cls.key==='alphabet')return letterTopic(e);if(cls.key==='number')return numberTopic(e);
 if(e.sequenceGroup==='months'&&Number.isFinite(e.monthNumber))return topic('months','月份：一月至十二月','Months: January to December',11.1,e.monthNumber);
 if(e.sequenceGroup==='seasons')return topic('seasons','四季','Seasons',11.2,e.studyOrder??e.calendarOrder??0);
 if(e.sequenceGroup==='holidays')return topic('holidays','節日：按年度順序','Holidays through the year',11.3,e.calendarOrder??e.studyOrder??0);
 const f=cleanWord(e.fr);if(WEEKDAYS.includes(f))return topic('weekdays','星期：週一至週日','Weekdays: Monday to Sunday',11,WEEKDAYS.indexOf(f));
 if(MONTHS.includes(f))return topic('months','月份：一月至十二月','Months: January to December',11.1,MONTHS.indexOf(f));
 const key=e.categoryEn||e.category||'Other',meta=TOPICS[(e.level||'')+'|'+key];
 // Known category rank is fixed across entries, so each group stays contiguous.
 return topic(key,meta?.zh||e.category||'其他',meta?.en||e.categoryEn||'Other',meta?.order??99,0);
}
const PRONOUNS=['je','tu','il','elle','on','nous','vous','ils','elles','me / m\'','te / t\'','se / s\'','le / l\'','la / l\'','les','lui','leur','y','en','moi','toi','lui-meme','elle-meme','moi-meme','toi-meme','eux-memes','celui-ci','celle-ci','ceux-ci','celles-ci','ceci','cela','ça','le (neutre)','le mien','la mienne','le leur','les votres'];
const DETERMINERS=['un','une','des','le','la',"l'",'les','du','de la',"de l'",'ce','cet','cette','ces','mon','ma','mes','ton','ta','tes','son','sa','ses','notre','nos','votre','vos','leur','leurs','quel','quelle','quels','quelles'];
const VERBS=['etre','avoir','aller','faire','pouvoir','vouloir','devoir','savoir','venir','prendre','dire','parler','aimer','habiter','travailler'];
function pedagogicalRank(e){
 const cls=classifyWord(e).key, t=wordTopic(e);if(cls==='alphabet'||cls==='number'||['weekdays','months','seasons','holidays'].includes(t.key))return t.value;
 if(Number.isFinite(e.studyOrder))return e.studyOrder;
 const f=fold(e.fr);let at=-1;
 if(cls==='pronoun')at=PRONOUNS.map(fold).indexOf(f);
 if(cls==='determiner')at=DETERMINERS.map(fold).indexOf(f);
 if(cls==='verb')at=VERBS.indexOf(f);
 if(at>=0)return at;
 const legacy=(e.oldIds||[]).map(Number).filter(Number.isFinite);return legacy.length?1000+Math.min(...legacy):1000000;
}
function compareWords(a,b){
 const ca=classifyWord(a),cb=classifyWord(b),ta=wordTopic(a),tb=wordTopic(b);
 return levelRank(a.level)-levelRank(b.level)||ca.order-cb.order||ta.order-tb.order||collator.compare(ta.key,tb.key)||pedagogicalRank(a)-pedagogicalRank(b)||collator.compare(cleanWord(a.lemma||a.fr),cleanWord(b.lemma||b.fr))||collator.compare(a.fr||'',b.fr||'')||String(a.id||'').localeCompare(String(b.id||''));
}
function wordGroup(e){
 const c=classifyWord(e),t=wordTopic(e),lv=e.level||'';
 return {key:[lv,c.key,t.key].join('|'),zh:[lv,c.zh,t.zh].filter(Boolean).join(' · '),en:[lv,c.en,t.en].filter(Boolean).join(' · '),level:lv,classKey:c.key,classZh:c.zh,classEn:c.en,topicKey:t.key,topicZh:t.zh,topicEn:t.en};
}
const REF_CLASSES={
 forms:[['noun','名詞','Nouns'],['determiner','冠詞與限定詞','Articles & determiners'],['adjective','形容詞','Adjectives'],['pronoun','代名詞','Pronouns'],['adverb','副詞','Adverbs'],['preposition','介系詞','Prepositions'],['number','數詞','Numerals'],['invariable','不變詞與詞性','Invariable words & word classes']],
 expressions:[['interaction','日常互動','Everyday interaction'],['daily','生活搭配','Daily collocations'],['time','時間表達','Time expressions'],['work','工作與安排','Work & arrangements'],['usage','結構與特殊用法','Structures & special usage'],['argument','觀點與論述','Views & arguments']]
};
const REF_ORDER=[
 'wf-noun-gender','wf-person-gender','wf-noun-plural','wf-noun-irregular-plural','wf-countable-context','wf-gender-changes-meaning','wf-nominalisation',
 'wf-articles','wf-demonstrative-determiners','wf-possessive-determiners','wf-partitive-negative','wf-interrogative-quel',
 'wf-adjective-agreement','wf-adjective-irregular','wf-bel-vieil','wf-color-agreement','wf-adjective-position',
 'wf-subject-tonic-pronouns','wf-object-pronouns','wf-y-en','wf-demonstrative-pronouns','wf-possessive-pronouns','wf-relative-basic','wf-relative-dont','wf-relative-lequel','wf-indefinite-pronouns',
 'wf-better-best','wf-adverb-derivation','wf-tout-functions','wf-preposition-contractions','wf-place-prepositions','wf-number-agreement','wf-ordinal-agreement','wf-invariable-classes',
 'exp-please','exp-excuse','exp-welcome','exp-agreement','exp-works','exp-suits','exp-no-worries','exp-completely','exp-anyway',
 'exp-need','exp-feel-like','exp-fear','exp-attention','exp-in-progress','exp-just-done','exp-since','exp-during','exp-ago','exp-as-progress',
 'exp-take-place','exp-ask-person','exp-implement','exp-reconsider','exp-identify-describe','exp-miss-person','exp-think-about','exp-opinion','exp-seem','exp-necessary','exp-better',
 'exp-actually','exp-indeed','exp-provided','exp-although','exp-in-vain','exp-given'
];
function referenceGroup(c,kind='forms'){
 const defs=REF_CLASSES[kind]||REF_CLASSES.forms,at=defs.findIndex(x=>x[0]===c.category),v=defs[at]||[c.category||'other','其他','Other'],lv=c.level||'';
 return {key:[lv,kind,v[0]].join('|'),zh:[lv,v[1]].filter(Boolean).join(' · '),en:[lv,v[2]].filter(Boolean).join(' · '),level:lv,classKey:v[0],classZh:v[1],classEn:v[2],topicKey:v[0],topicZh:v[1],topicEn:v[2],order:at<0?99:at};
}
function compareReferences(a,b,kind='forms'){
 const ga=referenceGroup(a,kind),gb=referenceGroup(b,kind),ia=REF_ORDER.indexOf(a.id),ib=REF_ORDER.indexOf(b.id);
 return levelRank(a.level)-levelRank(b.level)||ga.order-gb.order||collator.compare(ga.classKey,gb.classKey)||(ia<0?999:ia)-(ib<0?999:ib)||collator.compare(primaryUnit(a),primaryUnit(b))||String(a.id||'').localeCompare(String(b.id||''));
}
window.AtelierOrder=Object.freeze({classifyWord,isPhrase,compareWords,wordGroup,compareReferences,referenceGroup,primaryUnit,levelRank,numericValue:e=>numberTopic(e).value,classes:CLASSES});
})();
