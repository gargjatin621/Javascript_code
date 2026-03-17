
//importing functions 
import {greet} from './modules.js';
greet("jatin");


//importing variables 
import {name , id } from "./modules.js"
console.log(name);
console.log(id);


//importing default variables 
import x from "./modules.js";
console.log(x.browser);
console.log(x.headless);

//importing all using *
import * as Objectname from "./modules.js";
console.log(Objectname.name);


//dynamic import 