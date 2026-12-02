import {lstat,writeFile} from 'node:fs/promises'
import {join} from 'node:path'

export function validateIndexNowKey(key) {
  if (typeof key !== 'string' || !/^[a-f0-9]{32}$/.test(key)) throw new Error('Invalid IndexNow verification key')
}

export async function writeIndexNowVerification(outputDir,key) {
  if (!key) return {enabled:false}
  validateIndexNowKey(key)
  const directory=await lstat(outputDir)
  if (!directory.isDirectory() || directory.isSymbolicLink()) throw new Error('IndexNow output must be a real generated directory')
  await writeFile(join(outputDir,`${key}.txt`),key,{encoding:'utf8',flag:'wx'})
  return {enabled:true}
}
