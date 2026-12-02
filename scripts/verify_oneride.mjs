import { resolve } from 'node:path'
import { verifyProtectedRoutes } from './frozen_oneride.mjs'
console.log(JSON.stringify(await verifyProtectedRoutes(resolve(process.argv[2] || 'dist-search'))))
