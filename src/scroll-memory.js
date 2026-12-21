// Keep both vertical pages and horizontal carousels at their previous position.
export function captureScroll(root){
  if(!root)return [];
  return [root,...root.querySelectorAll('*')].flatMap(node=>{
    if(!node.scrollTop&&!node.scrollLeft)return [];
    const path=[];let child=node;
    while(child!==root){path.unshift([...child.parentElement.children].indexOf(child));child=child.parentElement}
    return [{path,top:node.scrollTop,left:node.scrollLeft}];
  });
}
export function restoreScroll(root,positions=[]){
  // Shared chrome must be in place before resolving saved DOM paths and ranges.
  if(root?.dispatchEvent&&typeof CustomEvent==='function')root.dispatchEvent(new CustomEvent('prototype-before-scroll-restore',{bubbles:true}));
  for(const {path,top,left} of positions){let node=root;for(const i of path)node=node?.children[i];if(node){node.scrollTop=top;node.scrollLeft=left}}
}
