/**
 * Rebuilds public/videos from src/assets (hero slides + contact CTA).
 * Run: npm run setup:hero-videos
 * Run: node scripts/setup-hero-videos.mjs --only=2,3
 */
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dest = path.join(root, 'public', 'videos')
const ffmpeg = require('@ffmpeg-installer/ffmpeg').path

/** 1080×1920 upright portrait → 1920×1080 landscape center cover-crop (no rotation) */
const PORTRAIT_COVER_CROP =
  'scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080'

const SOURCES = [
  {
    id: 1,
    input: path.join(root, 'src', 'assets', 'hero-video-1.mov'),
    output: path.join(dest, 'hero-slide-1.mp4'),
    poster: path.join(dest, 'hero-poster-1.jpg'),
    posterSeek: '00:00:02',
    /** 720×1280 MOV — tested upright */
    filter: 'transpose=2,scale=1920:-2',
  },
  {
    id: 2,
    input: path.join(root, 'src', 'assets', 'hero-video-2.mp4'),
    output: path.join(dest, 'hero-slide-2.mp4'),
    poster: path.join(dest, 'hero-poster-2.jpg'),
    posterSeek: '00:00:02',
    filter: PORTRAIT_COVER_CROP,
  },
  {
    id: 3,
    input: path.join(root, 'src', 'assets', 'plan-your-visit-placeholder.mp4'),
    output: path.join(dest, 'hero-slide-3.mp4'),
    poster: path.join(dest, 'hero-poster-3.jpg'),
    posterSeek: '00:00:01',
    filter: PORTRAIT_COVER_CROP,
  },
  {
    id: 'cta',
    input: path.join(root, 'src', 'assets', 'end.mov'),
    output: path.join(dest, 'contact-cta.mp4'),
    poster: path.join(dest, 'contact-cta-poster.jpg'),
    posterSeek: '00:00:01',
    /** Already 1920×1080 landscape */
    filter: 'scale=1280:-2',
  },
]

function parseOnlyArg() {
  const onlyArg = process.argv.find((arg) => arg.startsWith('--only='))
  if (!onlyArg) return null
  return onlyArg
    .slice('--only='.length)
    .split(',')
    .map((part) => (part === 'cta' ? 'cta' : Number(part)))
}

function run(args) {
  execFileSync(ffmpeg, args, { stdio: 'inherit' })
}

function encodeLandscape(input, output, filter) {
  console.log(`Encoding ${path.basename(input)} → ${path.basename(output)}`)
  run([
    '-y',
    '-noautorotate',
    '-i',
    input,
    '-vf',
    filter,
    '-c:v',
    'libx264',
    '-preset',
    'fast',
    '-crf',
    '22',
    '-an',
    '-movflags',
    '+faststart',
    output,
  ])
}

const only = parseOnlyArg()
const selected = only
  ? SOURCES.filter((source) => only.includes(source.id))
  : SOURCES

if (selected.length === 0) {
  console.error('No matching sources for --only filter')
  process.exit(1)
}

for (const { input, output, poster, posterSeek, filter } of selected) {
  encodeLandscape(input, output, filter)
  run(['-y', '-i', output, '-ss', posterSeek, '-vframes', '1', poster])
}

console.log('Videos ready in public/videos/')
