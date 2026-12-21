// Only the primary heading belongs to the sheet. Section headings and the
// navigation of full-screen forms keep their existing presentation.
export function centerSheetTitle(dialog){
 if(!dialog.classList.contains('standard-sheet'))return;
 const title=dialog.querySelector('h1,h2');
 if(!title)return;
 title.classList.add('aura-sheet-title');
 const row=title.parentElement;
 if(row.matches('header')&&row.parentElement===dialog)row.classList.add('aura-sheet-title-row');
}
