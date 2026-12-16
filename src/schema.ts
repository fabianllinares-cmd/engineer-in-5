import type {Params} from './models';
export type Control={key:string;label:string;unit:string;min:number;max:number;step:number;options?:string[]};
export type Question={id:string;concept:string;prompt:string;answer:number;unit?:string;choices?:string[];hint:string;why:string;tolerance?:number};
export type Experiment={title:string;task:string;key:string;target:number;explain:string};
export type Lesson={day:number;title:string;discipline:string;icon:string;mystery:string;concepts:{name:string;text:string}[];equation:string;defaults:Params;controls:Control[];experiments:Experiment[];questions:Question[];mission:string;applications:string[];assumptions:string;solution:Params;advanced:Question;source:string[]};
