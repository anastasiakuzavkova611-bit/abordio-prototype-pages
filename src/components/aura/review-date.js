import {h} from './vdom.js';
import CardReviews from './generated/490-1613.js';
import ReviewSection from './generated/491-1656.js';

// Keep the imported composition, with the shared date slot in every status row.
function dates(tree,date){
 if(!tree||typeof tree!=='object')return tree;
 if(tree.props?.['data-name']==='Headline+badge')tree.children.push(h('small',{
  className:'review-date',style:"margin-left:auto;flex:none;white-space:nowrap;color:#7d7e7f;font:500 14px/20px 'PT Root UI',sans-serif;"
 },date));
 tree.children?.forEach(child=>dates(child,date));return tree;
}
export const ReviewCardWithDate=(props={})=>dates(CardReviews(props),props.date||'22 Oct 2026');
export const ReviewSectionWithDate=(props={})=>dates(ReviewSection(props),props.date||'22 Oct 2026');
