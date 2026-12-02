import {pathToFileURL} from 'node:url'
import {routeMetadata,siteOrigin} from '../src/data/routeMetadata.js'
import {validateIndexNowKey} from './indexnow_verification.mjs'

const allowed=new Set(routeMetadata.map(route=>siteOrigin+route.pathname))
export function createIndexNowPayload(key,urls=[...allowed]) {
  validateIndexNowKey(key)
  if (!Array.isArray(urls) || urls.length===0) throw new Error('At least one canonical public route is required')
  for (const url of urls) if (!allowed.has(url)) throw new Error('IndexNow accepts only an explicit canonical public route')
  return {host:'bboy.agency',key,keyLocation:`${siteOrigin}/${key}.txt`,urlList:[...new Set(urls)]}
}

export async function submitIndexNow({key,urls,fetcher=fetch}) {
  const payload=createIndexNowPayload(key,urls)
  const verification=await fetcher(payload.keyLocation,{method:'GET',redirect:'error',signal:AbortSignal.timeout(15000)})
  if (verification.status!==200 || (await verification.text()).trim()!==key) throw new Error('Live IndexNow verification file is not available or does not match')
  const endpoint='https://api.indexnow.org/indexnow'
  const response=await fetcher(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify(payload),signal:AbortSignal.timeout(20000)})
  if (![200,202].includes(response.status)) throw new Error(`IndexNow did not accept the notification: HTTP ${response.status}`)
  return {endpoint,status:response.status,submittedUrls:payload.urlList.length,indexingConfirmed:false,meaning:response.status===202?'Notification received; verification or processing may still be pending.':'Notification received; crawling, indexing and ranking are not confirmed.'}
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  try {
    const key=process.env.PORTFOLIO_INDEXNOW_KEY
    if (process.argv.includes('--submit')) console.log(JSON.stringify(await submitIndexNow({key}),null,2))
    else {const payload=createIndexNowPayload(key);console.log(JSON.stringify({mode:'dry-run',host:payload.host,urls:payload.urlList},null,2))}
  } catch(error) {console.error(error.message);process.exitCode=1}
}
