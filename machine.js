// Each rule is [next state, symbol to write, head movement].
const rules = {};
function rule(q,s,n,w,d){rules[q+':'+s]=[n,w,d];}
for(const s of ['X','Y']) rule('scan',s,'scan',s,1);
rule('scan','0','seek1','X',1); rule('scan','1','seek0','Y',1);
rule('scan','_','accept','_',0);
for(const [q,target,mark] of [['seek1','1','Y'],['seek0','0','X']]){
 for(const s of ['0','1','X','Y']) rule(q,s,s===target?'back':q,s===target?mark:s,s===target?-1:1);
 rule(q,'_','reject','_',0);
}
for(const s of ['0','1','X','Y']) rule('back',s,'back',s,-1);
rule('back','_','scan','_',1);
class Machine {
 constructor(input){if(/[^01]/.test(input))throw Error('Only 0 and 1 are allowed.');this.tape=new Map([...input].map((s,i)=>[i,s]));this.input=input;this.head=0;this.state='scan';this.steps=0;this.history=[];}
 read(i=this.head){return this.tape.get(i)??'_';}
 get done(){return ['accept','reject'].includes(this.state);}
 step(){if(this.done)return;const s=this.read(),q=this.state,h=this.head;const [n,w,d]=rules[q+':'+s];this.tape.set(h,w);this.head+=d;this.state=n;this.steps++;this.history.push({step:this.steps,q,s,n,w,d,h});}
 run(){while(!this.done)this.step();return this.state;}
}
if(typeof module!=='undefined')module.exports={Machine,rules};
