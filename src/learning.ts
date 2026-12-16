import{ranges}from'./ranges';
import type {Params} from './models';
export const KEY='engineer-in-5:v1';
export type Concept={firstCorrect:number;firstTotal:number;correct:number;attempts:number;hints:number;applications:number;last:string;mastery:number;due:string};
export type Answer={attempts:number;correct:boolean;hint:number;firstCorrect:boolean;value:string;recordedHints?:number};
export type Trial={at:string;params:Params;score:number;pass:boolean};
export type LessonProgress={stage:number;answers:Record<string,Answer>;experiments:string[];mission:boolean;trials:Trial[];seconds:number;complete?:string;feedback?:{difficulty:string;duration:string};advanced:boolean;params?:Params;scenarioPasses?:number[];waypoints?:{s:number;e:number}[];cpuDone?:boolean;routeDone?:boolean};
export type State={version:1;xp:number;rewarded?:string[];activity?:Record<string,number>;dates:string[];lessons:Record<number,LessonProgress>;concepts:Record<string,Concept>;settings:{theme:'dark'|'light';motion:boolean;goal:number;difficulty:'adaptive'|'standard'|'stretch'}};
export const fresh=():State=>({version:1,xp:0,rewarded:[],activity:{},dates:[],lessons:{},concepts:{},settings:{theme:'dark',motion:true,goal:5,difficulty:'adaptive'}});
export const empty=():LessonProgress=>({stage:0,answers:{},experiments:[],mission:false,trials:[],seconds:0,advanced:false});
export const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export function validate(x:unknown):State{
 if(!x||typeof x!=='object')throw Error('Not a progress file');const s=x as State;
 if(s.version!==1||!Number.isFinite(s.xp)||s.xp<0||!s.lessons||!s.concepts||!Array.isArray(s.dates)||!s.settings||!['dark','light'].includes(s.settings.theme)||typeof s.settings.motion!=='boolean'||!Number.isFinite(s.settings.goal)||!['adaptive','standard','stretch'].includes(s.settings.difficulty))throw Error('Unsupported or damaged progress file');
 for(const [id,p] of Object.entries(s.lessons)){if(+id<1||+id>100||!p||!Number.isInteger(p.stage)||p.stage<0||p.stage>7||!p.answers||!Array.isArray(p.experiments)||!Array.isArray(p.trials)||!Number.isFinite(p.seconds)||p.seconds<0)throw Error('Invalid lesson progress');if(p.params){for(const [k,v] of Object.entries(p.params)){const bound=ranges[+id]?.[k];if(!bound||!Number.isFinite(v)||v<bound[0]||v>bound[1])throw Error('Invalid simulation parameters');}}for(const t of p.trials){if(!t||!Number.isFinite(t.score)||!t.params||!t.at)throw Error('Invalid trial');for(const[k,v]of Object.entries(t.params)){const bound=ranges[+id]?.[k];if(!bound||!Number.isFinite(v)||v<bound[0]||v>bound[1])throw Error('Invalid trial parameters');}}for(const a of Object.values(p.answers)){if(!a||typeof a.correct!=='boolean'||!Number.isInteger(a.attempts)||a.attempts<0||!Number.isFinite(a.hint))throw Error('Invalid answer history');}}
 for(const c of Object.values(s.concepts))if(!c||!Number.isFinite(c.mastery)||c.mastery<0||c.mastery>100||!Number.isFinite(c.attempts)||!c.due)throw Error('Invalid concept history');
 return s;
}
export function load():State{try{return validate(JSON.parse(localStorage.getItem(KEY)||'null'));}catch{return fresh();}}
export function recordConcept(prev:Concept|undefined,correct:boolean,first:boolean,hints:number,now=new Date()):Concept{
 const p=prev||{firstCorrect:0,firstTotal:0,correct:0,attempts:0,hints:0,applications:0,last:'',mastery:0,due:''};
 const c={...p,attempts:p.attempts+1,correct:p.correct+Number(correct),firstTotal:p.firstTotal+Number(first),firstCorrect:p.firstCorrect+Number(first&&correct),hints:p.hints+hints,applications:p.applications+Number(correct),last:dateKey(now)};
 c.mastery=Math.round(Math.max(0,Math.min(100,(c.correct/c.attempts)*60+Math.min(4,c.applications)*10-Math.min(20,c.hints*3))));
 const days=correct?[1,3,7,14,30][Math.min(4,c.applications-1)]:0;
 const due=new Date(now);due.setDate(due.getDate()+days);c.due=dateKey(due);return c;
}
export function streak(dates:string[],now=new Date()):number{const set=new Set(dates);const d=new Date(now);if(!set.has(dateKey(d)))d.setDate(d.getDate()-1);let n=0;while(set.has(dateKey(d))){n++;d.setDate(d.getDate()-1);}return n;}
export function shouldStretch(p:LessonProgress,mode:State['settings']['difficulty'],previous?:LessonProgress){const a=Object.values(p.answers);return mode==='stretch'||(mode==='adaptive'&&previous?.feedback?.difficulty==='Too easy')||(mode==='adaptive'&&a.length>=4&&a.filter(x=>x.firstCorrect).length/a.length>=.8&&p.seconds<240);}
export const activeDelta=(last:number,now:number,lastInteraction:number,visible:boolean)=>visible&&now-lastInteraction<90000?Math.max(0,Math.min(5,(now-last)/1000)):0;
