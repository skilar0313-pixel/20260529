let rainData = null;
const proxy = "https://api.allorigins.win/raw?url=";
const apiUrl = "https://wic.gov.taipei/OpenData/API/Rain/Get?stationNo=&loginId=open_rain&dataKey=85452C1D";

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 取得資料
  fetchData();
  
  // 每 1 分鐘自動更新一次
  setInterval(fetchData, 60000);
}

function fetchData() {
  // 使用代理伺服器抓取資料
  loadJSON(proxy + encodeURIComponent(apiUrl), (data) => {
    rainData = data;
    console.log("資料更新成功", data);
  }, (err) => {
    console.error("資料抓取失敗，可能是 API 暫時無回應或代理伺服器限制", err);
  });
}

function draw() {
  background(20, 30, 48); // 深藍色背景
  
  fill(255);
  textSize(24);
  text("台北市即時雨量觀測系統", 30, 50);
  
  textSize(14);
  fill(180);
  text("資料來源：台北市政府 Open Data (每 1 分鐘自動更新)", 30, 80);
  
  if (rainData) {
    let x = 30;
    let y = 120;
    let lineHeight = 30;
    
    for (let i = 0; i < rainData.length; i++) {
      let d = rainData[i];
      fill(100, 200, 255);
      text(`${d.stationName || '未知站點'}`, x, y);
      
      fill(255);
      text(`現在雨量: ${d.nowRain || 0} mm / 今日累積: ${d.dayRain || 0} mm`, x + 150, y);
      
      y += lineHeight;
      
      // 換欄處理，避免超出螢幕高度
      if (y > height - 50) {
        y = 120;
        x += 400;
      }
    }
  } else {
    text("資料讀取中...", 30, 120);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
