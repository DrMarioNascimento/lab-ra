import {copyFile, mkdir, readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'

// Firebase CLI restricts rules to its configuration directory. Copy the exact
// repository rules into an ignored runtime directory; never alter their policy.
const source = new URL('../../deriva-jornada-source/firebase/firestore.rules', import.meta.url)
const directory = new URL('./.emulator/', import.meta.url)
await mkdir(directory, {recursive:true})
await copyFile(source, new URL('firestore.rules', directory))
console.log('Regras de referência copiadas; SHA-256 ' + createHash('sha256').update(await readFile(source)).digest('hex'))
