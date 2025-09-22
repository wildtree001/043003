const { app, BrowserWindow } = require('electron')
const path = require('path')

const isDev = process.env.NODE_ENV === 'development' || process.env.VITE_DEV_SERVER_URL

let win
const fs = require('fs');
const iconPath = path.join(__dirname, '../public/icons/logo.png');
console.log('图标路径:', iconPath);
console.log('文件是否存在:', fs.existsSync(iconPath) ? '是' : '否'); // 检查文件是否存在

async function createWindow() {
  win = new BrowserWindow({
    width: 450,
    height: 600,
    icon: path.join(__dirname, '../public/icons/icon.ico'),
    webPreferences: {
      // icon: path.join(__dirname, '../public/icons/logo.png'),
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    },
    show: false // 先不显示，等加载完成后再显示
  })

  // 开发模式
  if (isDev) {
    const devUrl = process.env.VITE_DEV_SERVER_URL || 'http://localhost:3000'
    console.log('Loading dev URL:', devUrl)
    win.loadURL(devUrl)    
    // 监听页面加载错误
    win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
      console.error('Failed to load:', errorDescription, validatedURL)
    })
    
    win.webContents.on('did-finish-load', () => {
      console.log('Page loaded successfully')
      win.show() // 加载完成后显示窗口
    })
  } else {
    // 生产模式
    // 在打包后的应用中，dist 文件会被包含在 app.asar 中
    const appPath = app.getAppPath()
    console.log('App path:', appPath)
    
    // 尝试不同的路径
    const possiblePaths = [
      path.join(__dirname, 'dist', 'index.html'),
      path.join(appPath, 'dist', 'index.html'),
      path.join(process.resourcesPath, 'app.asar', 'dist', 'index.html')
    ]
    
    let loaded = false
    for (const indexPath of possiblePaths) {
      try {
        console.log('Trying to load:', indexPath)
        await win.loadFile(indexPath)
        console.log('Successfully loaded production file from:', indexPath)
        loaded = true
        break
      } catch (error) {
        console.log('Failed to load from:', indexPath, error.message)
      }
    }
    
    if (!loaded) {
      // 如果所有路径都失败，显示错误页面
      const errorHtml = `
        <h1>Failed to load application</h1>
        <p>App path: ${appPath}</p>
        <p>__dirname: ${__dirname}</p>
        <p>process.resourcesPath: ${process.resourcesPath}</p>
        <p>Tried paths:</p>
        <ul>
          ${possiblePaths.map(p => `<li>${p}</li>`).join('')}
        </ul>
      `
      win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(errorHtml))
    }
    
    win.webContents.on('did-fail-load', (event, errorCode, errorDescription, validatedURL) => {
      console.error('Failed to load production file:', errorDescription, validatedURL)
    })
    
    win.webContents.on('did-finish-load', () => {
      console.log('Production page loaded successfully')
      win.show() // 加载完成后显示窗口
    })
  }
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})


