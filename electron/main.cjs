/* eslint-disable */
const { app, BrowserWindow } = require('electron')
const path = require('path')

let apiProcess = null

// 1. 自动启动网易云 API 后端服务 (3002 端口)
function startApiServer() {
  try {
    // 优先尝试直接在 Electron 内部启动 API
    const special = require('NeteaseCloudMusicApi/server')
    special.serveNcmApi({ port: 3002 })
    console.log('API 服务在 3002 端口启动成功')
  } catch (err) {
    // 备用方案：通过子进程唤起 API
    const { spawn } = require('child_process')
    apiProcess = spawn('npx', ['NeteaseCloudMusicApi'], {
      env: { ...process.env, PORT: '3002' },
      shell: true
    })
  }
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
      accelerator: 'software-only',
      webgl: false
    }
  })

  // 2. 自动判断是开发环境还是打包好的客户端
  if (!app.isPackaged) {
    // 开发环境：连接 Vite 本地热更新服务
    try {
      const elePath = path.join(__dirname, '../node_modules/electron')
      require('electron-reload')('../', {
        electron: require(elePath)
      })
    } catch (e) {}

    mainWindow.loadURL('http://localhost:4132') // 请确保端口与你 vite 的启动端口一致
    mainWindow.webContents.openDevTools()
  } else {
    // 打包后的生产环境：直接加载打包出来的 index.html
    mainWindow.loadFile(path.resolve(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(() => {
  startApiServer() // 软件启动时开启 API
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('will-quit', () => {
  if (apiProcess) {
    apiProcess.kill()
  }
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})
