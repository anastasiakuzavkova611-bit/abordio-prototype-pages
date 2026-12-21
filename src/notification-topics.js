export const notificationTopics = [
  {id:'bookings',title:'Bookings',icon:'booking',types:['booking','replacement','cancellation','refund']},
  {id:'offers',title:'Discounts and offers',icon:'discount',types:['discount']},
  {id:'recommendations',title:'Recommendations',icon:'recommendation',types:['recommendation','collection']},
  {id:'reviews',title:'Reviews',icon:'review',types:['review']},
]

export function groupNotifications(items, readIds) {
  return notificationTopics.map(topic=>{
    const messages=items.filter(item=>topic.types.includes(item.type))
      .sort((a,b)=>(b.sentAt||0)-(a.sentAt||0))
    return {...topic,messages,latest:messages[0],unread:messages.filter(item=>!readIds.has(item.id)).length}
  }).filter(topic=>topic.messages.length)
}

// Persist the time a legacy/demo message first arrives in this local inbox.
// Actual event timestamps always take precedence over this receipt metadata.
export function receiveNotifications(items,received,now=Date.now()) {
  return items.map(item=>{
    if(Number.isFinite(item.sentAt)&&item.sentAt>0)return item
    if(!Number.isFinite(received[item.id])||received[item.id]<=0)received[item.id]=now
    return {...item,sentAt:received[item.id]}
  })
}

export function notificationTime(sentAt,now=Date.now()) {
  if(!Number.isFinite(sentAt)||sentAt<=0)return ''
  const date=new Date(sentAt)
  const zone={timeZone:'Europe/Amsterdam'}
  return now-sentAt<24*60*60*1000
    ? new Intl.DateTimeFormat('en-GB',{...zone,hour:'2-digit',minute:'2-digit'}).format(date)
    : new Intl.DateTimeFormat('en-GB',{...zone,day:'2-digit',month:'2-digit'}).format(date)
}

export function notificationTimeline(items){
  const days=new Map(),zone={timeZone:'Europe/Amsterdam'};
  for(const item of [...items].sort((a,b)=>(a.sentAt||0)-(b.sentAt||0))){
    const valid=Number.isFinite(item.sentAt)&&item.sentAt>0,date=valid?new Date(item.sentAt):null;
    const key=date?new Intl.DateTimeFormat('en-CA',zone).format(date):'unknown';
    if(!days.has(key))days.set(key,{key,label:date?new Intl.DateTimeFormat('en-GB',{...zone,day:'numeric',month:'long',year:'numeric'}).format(date):'',messages:[]});
    days.get(key).messages.push(item);
  }
  return [...days.values()];
}
export const notificationClock=sentAt=>Number.isFinite(sentAt)&&sentAt>0?new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Amsterdam',hour:'2-digit',minute:'2-digit'}).format(new Date(sentAt)):'';
