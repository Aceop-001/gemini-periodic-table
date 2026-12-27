const fs = require('node:fs')
fs.mkdirSync('dist/assets', { recursive: true })
fs.cpSync('assets/specimens', 'dist/assets/specimens', { recursive: true })
for (const file of ['index.html', 'assets/cupid.mp3', 'assets/not-cute-anymore.mp3', 'assets/safari.mp3', 'assets/parano.mp3']) {
  fs.copyFileSync(file, 'dist/' + file)
}
