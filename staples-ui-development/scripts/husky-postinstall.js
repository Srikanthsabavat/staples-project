const { execSync } = require('child_process')
const fs = require('fs')
 
if (fs.existsSync('.git')) {
  try {
    execSync('npx husky', { stdio: 'inherit' })
  } catch (e) {
    console.log(e)
  }
}