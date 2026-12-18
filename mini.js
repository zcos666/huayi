function portrait(mini,id,wave=0,front=false){
 const wide=front?1.48:1.14;
 let f=worldFrame({p:[0,-4,front?1.4:1.23],at:[0,0,front?1.304:.875],fov:front?16.6:17.6,fixH:true},3.926,.72);
 pose(f,id,[0,0,0],front?PI+.644:-.148,{turn:front?-.242:.344,wave});
 return mini.draw(f,front?360:362,front?360:584)
}
