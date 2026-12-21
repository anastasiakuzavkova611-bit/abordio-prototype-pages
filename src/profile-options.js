// Additional choices explicitly authorized by the user on 2026-12-05.
export const profileLanguages=['English','Русский','Nederlands','Français','Deutsch','Español','Italiano','Português','Polski','Türkçe','Українська','中文','日本語','한국어','العربية']
const regionNames=new Intl.DisplayNames(['en'],{type:'region'})
export const billingCountries=['PT','NL','FR','DE','ES','IT','GB','IE','BE','LU','AT','CH','SE','NO','DK','FI','PL','CZ','SK','HU','RO','BG','GR','HR','SI','EE','LV','LT','CY','MT','IS','US','CA','MX','BR','AR','AU','NZ','JP','KR','CN','IN','SG','TH','MY','ID','VN','AE','SA','TR','GE','AM','KZ','RU','UA','IL','ZA','EG','MA'].map(code=>regionNames.of(code)).sort((a,b)=>a.localeCompare(b,'en'))
