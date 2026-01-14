const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 214,
    height: 228,
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    frame: false, 
    transparent: true,
    backgroundColor: '#00000000', // Transparent background
    webPreferences: {
      contextIsolation: true
    }
  });

  win.loadFile(path.join(__dirname, "index.html"));
  
  // Open DevTools to debug (comment out this line in production)
  // win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});