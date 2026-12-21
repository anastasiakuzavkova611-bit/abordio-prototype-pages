import {dietaryOptions} from '../../profile-model.js'
export const dietaryIconUrl=key=>new URL('../../assets/icons/dietary/'+key+'.svg',import.meta.url).href
export const dietaryIcons=dietaryOptions.map(([key])=>({id:'abordio:dietary:'+key,name:'dietary_'+key.replace(/[A-Z]/g,c=>'_'+c.toLowerCase())+'_outline_24',width:24,height:24,file:'dietary/'+key+'.svg'}))
