// Pending operations have no confirmed booking yet, so use their operation ID.
export function recoveryPaymentNotice(draft, restaurants) {
  if(draft?.phase!=='payment_pending'||!draft.operation?.id||!restaurants[draft.details?.restaurant])return null;
  const paid=Boolean(draft.operation.payload?.paid);
  return {id:'payment-check-'+draft.operation.id,type:'booking',recoveryPayment:true,recoveryId:draft.id,paid,
    restaurant:draft.details.restaurant,title:paid?'Checking your payment':'Checking your booking',
    summary:restaurants[draft.details.restaurant].name,sentAt:draft.operation.submittedAt||draft.updatedAt};
}
