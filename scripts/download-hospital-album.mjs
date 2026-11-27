import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs"

const raw = readFileSync(process.argv[2], "utf8")
const data = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1))
const urls = [...new Set(data.urls.map((url) => url.split("=")[0]))]
const output = ".catalog-cache/hospital-album-full"
mkdirSync(output, { recursive: true })
console.log(`Found ${urls.length} unique album images`)
writeFileSync(`${output}/manifest.json`, JSON.stringify(urls, null, 2))
for (let start = 0; start < urls.length; start += 8) {
  await Promise.all(urls.slice(start, start + 8).map(async (url, offset) => {
    const index = start + offset
    if (existsSync(`${output}/${index}.jpg`)) return
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const response = await fetch(`${url}=s1600-no`, { signal: AbortSignal.timeout(60000) })
        if (!response.ok) throw new Error(`Photo ${index}: HTTP ${response.status}`)
        writeFileSync(`${output}/${index}.jpg`, Buffer.from(await response.arrayBuffer()))
        return
      } catch (error) {
        if (attempt === 2) throw error
      }
    }
  }))
  console.log(`Downloaded ${Math.min(start + 8, urls.length)}/${urls.length}`)
}
writeFileSync(`${output}/manifest.json`, JSON.stringify(urls, null, 2))