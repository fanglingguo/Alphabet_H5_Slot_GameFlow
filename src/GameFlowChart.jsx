import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Plus, Trash2, Download, Upload, Edit3, Move, ZoomIn, ZoomOut, Maximize2,
         ListChecks, X, ChevronDown, ChevronRight, ChevronLeft, FolderInput } from 'lucide-react';

// ──────────────────────────────────────────────────────────
//  製作 Checklist：依照規格文件分頁結構整理
//  狀態：todo / doing / done
// ──────────────────────────────────────────────────────────
const INITIAL_CHECKLIST = [
  { group: '通用規格 - 手機共用操作', items: [
    { id: 'c1', text: '直/橫向螢幕適配', status: 'todo' },
    { id: 'c2', text: '單指拖曳/捏合縮放手勢', status: 'todo' },
    { id: 'c3', text: '長按觸發資訊提示', status: 'todo' },
    { id: 'c4', text: '震動回饋 (押注/中獎)', status: 'todo' },
  ]},
  { group: '通用規格 - UI 操作', items: [
    { id: 'c10', text: 'Spin / Auto Spin 按鈕', status: 'todo' },
    { id: 'c11', text: '押注金額切換 +/-', status: 'todo' },
    { id: 'c12', text: '快速旋轉 Turbo 切換', status: 'todo' },
    { id: 'c13', text: '靜音 / 音效 / 音量設定', status: 'todo' },
    { id: 'c14', text: '設定面板 (語系/速度/特效)', status: 'todo' },
    { id: 'c15', text: 'Help 規則頁開啟', status: 'todo' },
    { id: 'c16', text: '歷史紀錄頁開啟', status: 'todo' },
  ]},
  { group: '通用規格 - Full Screen', items: [
    { id: 'c20', text: '全螢幕進入/退出按鈕', status: 'todo' },
    { id: 'c21', text: '橫螢幕全螢幕版面', status: 'todo' },
  ]},
  { group: '通用規格 - Buy Feature', items: [
    { id: 'c30', text: 'Buy Feature 入口按鈕', status: 'todo' },
    { id: 'c31', text: 'Buy Feature 介面 (價格 75×Bet)', status: 'todo' },
    { id: 'c32', text: 'Super Buy Feature 介面', status: 'todo' },
    { id: 'c33', text: '購買確認彈窗 (二次確認)', status: 'todo' },
    { id: 'c34', text: '購買後扣款動畫', status: 'todo' },
    { id: 'c35', text: '購買後保留狀態進入 Free Game', status: 'todo' },
  ]},
  { group: '通用規格 - OP Jackpot', items: [
    { id: 'c40', text: 'OP Jackpot 觸發判定 (1+ Scatter 隨機)', status: 'todo' },
    { id: 'c41', text: '12 個幣面板呈現', status: 'todo' },
    { id: 'c42', text: '選幣翻面演出', status: 'todo' },
    { id: 'c43', text: '集滿 3 同幣判定 (Grand/Major/Minor/Mini)', status: 'todo' },
    { id: 'c44', text: 'Grand / Major 押注門檻判定', status: 'todo' },
    { id: 'c45', text: 'Minor / Mini 隨押注變動顯示', status: 'todo' },
    { id: 'c46', text: 'Linked Progressive 連線同步', status: 'todo' },
    { id: 'c47', text: 'Jackpot 中獎大圖演出', status: 'todo' },
  ]},
  { group: '基本遊戲 (Base Game)', items: [
    { id: 'c50', text: '轉軸 3×4×5×5×4×3 排版', status: 'todo' },
    { id: 'c51', text: '左→右相鄰中獎判定', status: 'todo' },
    { id: 'c52', text: '最多 3600 Ways 計算', status: 'todo' },
    { id: 'c53', text: '中獎符號高亮 / 連線描繪', status: 'todo' },
    { id: 'c54', text: 'Eliminate 消除特色 (中獎符號消失)', status: 'todo' },
    { id: 'c55', text: '金框於消除回合保留邏輯', status: 'todo' },
    { id: 'c56', text: '符號掉落補位動畫', status: 'todo' },
    { id: 'c57', text: '倍率 x1 → x2048 (12 級)', status: 'todo' },
    { id: 'c58', text: '連消倍率 ×2 累積', status: 'todo' },
    { id: 'c59', text: 'Wild (WW1) 替代邏輯', status: 'todo' },
    { id: 'c60', text: 'Special Wild (WW2) 整轉軸擴展', status: 'todo' },
    { id: 'c61', text: 'WW2 覆蓋 Scatter 雙重作用', status: 'todo' },
    { id: 'c62', text: '金框只出現於轉軸 3、4', status: 'todo' },
    { id: 'c63', text: '中獎組合含金框 → 變身 Wild', status: 'todo' },
  ]},
  { group: '免費遊戲 (Free Game)', items: [
    { id: 'c70', text: '3 Scatter 觸發 10 Free Spins', status: 'todo' },
    { id: 'c71', text: '每多 1 Scatter +2 Spins', status: 'todo' },
    { id: 'c72', text: '再次 Retrigger 邏輯', status: 'todo' },
    { id: 'c73', text: '最高 50 Spins 上限', status: 'todo' },
    { id: 'c74', text: '免費遊戲倍率 x8 ~ x2048 (9 級)', status: 'todo' },
    { id: 'c75', text: 'Free Game 進場轉場', status: 'todo' },
    { id: 'c76', text: 'Free Game 退場結算大圖', status: 'todo' },
    { id: 'c77', text: '剩餘次數面板顯示', status: 'todo' },
    { id: 'c78', text: '使用觸發時的押注設定', status: 'todo' },
  ]},
  { group: 'Help / 規則頁', items: [
    { id: 'c80', text: 'PAYTABLE 賠率表', status: 'todo' },
    { id: 'c81', text: 'Special Symbol 介紹 (Wild/Scatter/Golden)', status: 'todo' },
    { id: 'c82', text: 'Base Game / Free Game 規則', status: 'todo' },
    { id: 'c83', text: 'OP Jackpot 規則', status: 'todo' },
    { id: 'c84', text: 'Buy Feature 規則', status: 'todo' },
    { id: 'c85', text: 'Game Rules 通用規則', status: 'todo' },
    { id: 'c86', text: 'Max Win 上限說明 (10000×)', status: 'todo' },
    { id: 'c87', text: 'Game Info / 免責聲明', status: 'todo' },
  ]},
  { group: '畫面資訊', items: [
    { id: 'c90', text: '餘額 / 押注 / 贏分顯示', status: 'todo' },
    { id: 'c91', text: '當前倍率顯示', status: 'todo' },
    { id: 'c92', text: 'Jackpot 累積金額顯示', status: 'todo' },
    { id: 'c93', text: '訊息提示條 (中獎/狀態)', status: 'todo' },
  ]},
  { group: 'Loading 載入', items: [
    { id: 'c100', text: '入場 Loading 動畫', status: 'todo' },
    { id: 'c101', text: '進度條 / 載入百分比', status: 'todo' },
    { id: 'c102', text: '品牌 Logo 淡入', status: 'todo' },
    { id: 'c103', text: '背景音樂啟動', status: 'todo' },
  ]},
  { group: '彩金演出 (Big Win)', items: [
    { id: 'c110', text: 'Big Win / Mega Win / Epic Win 分級', status: 'todo' },
    { id: 'c111', text: '金幣噴發特效', status: 'todo' },
    { id: 'c112', text: '累計獎金跳分動畫', status: 'todo' },
    { id: 'c113', text: '達 10000× 上限提示', status: 'todo' },
  ]},
  { group: 'Jumbo Recap', items: [
    { id: 'c120', text: '大獎回顧面板', status: 'todo' },
    { id: 'c121', text: '中獎組合明細列表', status: 'todo' },
    { id: 'c122', text: '總贏分結算', status: 'todo' },
  ]},
  { group: 'Combination 組合', items: [
    { id: 'c130', text: 'Maximum Ways 中獎判定', status: 'todo' },
    { id: 'c131', text: '同符號最高獎金為主', status: 'todo' },
    { id: 'c132', text: '不同組合獎金相加', status: 'todo' },
    { id: 'c133', text: '獲獎/未獲獎示意圖', status: 'todo' },
  ]},
  { group: '歷史紀錄', items: [
    { id: 'c140', text: '近 N 局結果列表', status: 'todo' },
    { id: 'c141', text: '單局明細展開', status: 'todo' },
    { id: 'c142', text: '時間 / 押注 / 贏分欄位', status: 'todo' },
    { id: 'c143', text: '斷線重連結果保留', status: 'todo' },
  ]},
];

// ──────────────────────────────────────────────────────────
//  根據企劃 HELP 規則建立的初始節點
//  類型：start / process / decision / feature / end / present (表演)
//  mode: 'both' = 兩種檢視都顯示, 'detail' = 只在詳細模式顯示
// ──────────────────────────────────────────────────────────
const INITIAL_NODES = [
  { id: 'n1',  mode: 'both', type: 'start',    x: 560, y: 40,   w: 200, h: 70,  label: '開始遊戲', desc: '進入老虎機' },
  { id: 'n2',  mode: 'both', type: 'process',  x: 560, y: 150,  w: 200, h: 80,  label: '選擇押注金額', desc: 'Bet Option\n(可解鎖 Grand/Major)' },
  { id: 'n3',  mode: 'both', type: 'decision', x: 560, y: 270,  w: 220, h: 90,  label: '是否購買特色？', desc: 'Buy Feature\n75 × Total Bet' },
  { id: 'n4',  mode: 'both', type: 'process',  x: 880, y: 290,  w: 200, h: 70,  label: '直接進入 Free Game', desc: '保留遊戲狀態' },
  { id: 'n5',  mode: 'both', type: 'process',  x: 280, y: 390,  w: 220, h: 80,  label: '基本遊戲轉動 3×4×5×5×4×3', desc: 'Base Game Spin\n最多 3600 Ways\nGolden 只出現於轉軸 3、4' },
  { id: 'n6',  mode: 'both', type: 'decision', x: 280, y: 510,  w: 220, h: 90,  label: '是否中獎？', desc: '左至右相鄰連線\n最高獎金為主' },

  // 消除流程：先判斷中獎組合是否含金框
  { id: 'n7',   mode: 'both', type: 'decision', x: 40,  y: 640,  w: 240, h: 100, label: '中獎組合含金框？', desc: 'Golden Symbol\n是否在中獎連線中' },
  { id: 'n7a',  mode: 'both', type: 'feature',  x: -240,y: 780,  w: 240, h: 110, label: '金框變身 Wild', desc: 'Golden → WW1 或 WW2\nWW2 擴展整個轉軸\n覆蓋 Scatter 時雙重作用' },
  { id: 'n7b',  mode: 'both', type: 'feature',  x: 40,  y: 780,  w: 240, h: 100, label: '消除中獎符號', desc: '中獎符號消失\n(金框於此回合保留)\n上方符號補位' },
  { id: 'n8',   mode: 'both', type: 'feature',  x: 320, y: 780,  w: 240, h: 100, label: '倍率累積 ×2', desc: '12 級 x1→x2048\n每次連消 ×2\n所有獎金套用倍率' },
  { id: 'n9',   mode: 'both', type: 'decision', x: 320, y: 920,  w: 240, h: 90,  label: '是否仍有新中獎？', desc: '無新組合 → 結束消除' },

  // Scatter 與特色
  { id: 'n10', mode: 'both', type: 'decision', x: 620, y: 510,  w: 220, h: 90,  label: '出現 Scatter？', desc: '判斷觸發特色' },
  { id: 'n11', mode: 'both', type: 'feature',  x: 880, y: 500,  w: 220, h: 110, label: 'OP Jackpot 特色', desc: '1+ Scatter 隨機觸發\n12 個幣選 3 同 = 中獎\nGrand/Major/Minor/Mini' },
  { id: 'n12', mode: 'both', type: 'feature',  x: 880, y: 640,  w: 220, h: 110, label: 'Free Game 特色', desc: '3 Scatter → 10 Free Spins\n每多 1 個 +2 Spins\n倍率 x8 ~ x2048\n最高 50 Spins' },
  { id: 'n13', mode: 'both', type: 'process',  x: 620, y: 660,  w: 220, h: 80,  label: '結算單局獎金', desc: '所有中獎組合相加' },
  { id: 'n14', mode: 'both', type: 'decision', x: 620, y: 800,  w: 220, h: 90,  label: '達 10000× 押注上限？', desc: '到頂則本局結束\n剩餘特色失效' },
  { id: 'n15', mode: 'both', type: 'end',      x: 620, y: 940,  w: 220, h: 70,  label: '結束本局 / 派彩', desc: '回到選擇押注' },

  // ── 詳細模式：表演 / 轉場 / 面板 ──────────────────────
  { id: 'd1',  mode: 'detail', type: 'present', x: 800, y: 40,   w: 240, h: 80,  label: '🎬 入場 Loading', desc: '載入動畫\n品牌 Logo 淡入\n背景音樂啟動' },
  { id: 'd2',  mode: 'detail', type: 'present', x: 280, y: 280,  w: 240, h: 80,  label: '🎛 押注面板表現', desc: '面板滑入\n金額切換按鈕反饋\n門檻金額閃光提示' },
  { id: 'd3',  mode: 'detail', type: 'present', x: 880, y: 180,  w: 240, h: 90,  label: '🛒 Buy Feature 確認彈窗', desc: '彈窗 Pop\n顯示扣款金額\n二次確認按鈕' },
  { id: 'd4',  mode: 'detail', type: 'present', x: 40,  y: 390,  w: 220, h: 90,  label: '🎰 轉軸啟動表演', desc: '拉桿/Spin 鈕反饋\n轉軸開始旋轉音效\n停輪節奏：左→右' },
  { id: 'd5',  mode: 'detail', type: 'present', x: 40,  y: 510,  w: 220, h: 90,  label: '✨ 中獎連線高亮', desc: '中獎符號發光\n中獎線描繪\n獎金跳分動畫' },
  { id: 'd6',  mode: 'detail', type: 'present', x: -480,y: 780,  w: 220, h: 100, label: '🌟 金框變身演出', desc: '金框爆光特效\nWW2：整轉軸覆蓋動畫\nSpecial Wild 音效' },
  { id: 'd7',  mode: 'detail', type: 'present', x: 40,  y: 920,  w: 240, h: 100, label: '⬇ 消除掉落表演', desc: '中獎符號爆裂消失\n上方符號重力下落\n補位反彈緩動' },
  { id: 'd8',  mode: 'detail', type: 'present', x: 600, y: 920,  w: 240, h: 100, label: '🔥 倍率升級表演', desc: '倍率數字翻動\n畫面震動\n連消 Combo 提示文字' },
  { id: 'd9',  mode: 'detail', type: 'present', x: 1140,y: 380,  w: 240, h: 100, label: '🎁 Scatter 觸發表演', desc: 'Scatter 全螢幕特寫\n觸發提示橫幅\n進入特色音樂切換' },
  { id: 'd10', mode: 'detail', type: 'present', x: 1140,y: 500,  w: 240, h: 110, label: '💎 OP Jackpot 轉場面板', desc: '黑場過場\nJackpot 介面滑入\n12 個幣排列動畫\n選幣翻面演出' },
  { id: 'd11', mode: 'detail', type: 'present', x: 1140,y: 640,  w: 240, h: 110, label: '🎆 Free Game 轉場面板', desc: '全螢幕轉場特效\n免費次數倒數面板\n背景與音樂切換\n結束時總獎金大圖' },
  { id: 'd12', mode: 'detail', type: 'present', x: 880, y: 800,  w: 220, h: 90,  label: '🏆 大獎表演 (Big Win)', desc: 'Big / Mega / Epic Win 分級\n金幣噴發\n累計獎金跳分' },
  { id: 'd13', mode: 'detail', type: 'present', x: 360, y: 1080, w: 240, h: 90,  label: '📊 結算面板', desc: '本局總贏分顯示\n餘額更新動畫\n返回押注狀態' },
];

const INITIAL_EDGES = [
  // 主流程（兩種模式都顯示）
  { id: 'e1',  mode: 'both', from: 'n1',  to: 'n2',  label: '' },
  { id: 'e2',  mode: 'both', from: 'n2',  to: 'n3',  label: '' },
  { id: 'e3',  mode: 'both', from: 'n3',  to: 'n5',  label: '否' },
  { id: 'e4',  mode: 'both', from: 'n3',  to: 'n4',  label: '是' },
  { id: 'e5',  mode: 'both', from: 'n4',  to: 'n12', label: '' },
  { id: 'e6',  mode: 'both', from: 'n5',  to: 'n6',  label: '' },
  { id: 'e7',  mode: 'both', from: 'n6',  to: 'n7',  label: '是 (中獎)' },
  { id: 'e8',  mode: 'both', from: 'n6',  to: 'n10', label: '否' },
  { id: 'e9a', mode: 'both', from: 'n7',  to: 'n7a', label: '是 (含金框)' },
  { id: 'e9b', mode: 'both', from: 'n7a', to: 'n7b', label: '變身完成' },
  { id: 'e9c', mode: 'both', from: 'n7',  to: 'n7b', label: '否' },
  { id: 'e10', mode: 'both', from: 'n7b', to: 'n8',  label: '消除完成' },
  { id: 'e11', mode: 'both', from: 'n8',  to: 'n9',  label: '' },
  { id: 'e12', mode: 'both', from: 'n9',  to: 'n6',  label: '是 (再次判斷)' },
  { id: 'e13', mode: 'both', from: 'n9',  to: 'n10', label: '否' },
  { id: 'e14', mode: 'both', from: 'n10', to: 'n11', label: '1+ Scatter (隨機)' },
  { id: 'e15', mode: 'both', from: 'n10', to: 'n12', label: '3+ Scatter' },
  { id: 'e16', mode: 'both', from: 'n10', to: 'n13', label: '無' },
  { id: 'e17', mode: 'both', from: 'n11', to: 'n13', label: '' },
  { id: 'e18', mode: 'both', from: 'n12', to: 'n13', label: '結束 Free Game' },
  { id: 'e19', mode: 'both', from: 'n13', to: 'n14', label: '' },
  { id: 'e20', mode: 'both', from: 'n14', to: 'n15', label: '' },
  { id: 'e21', mode: 'both', from: 'n15', to: 'n2',  label: '下一局' },

  // 詳細模式：表演 / 轉場 / 面板的銜接
  { id: 'd_e1',  mode: 'detail', from: 'n1',  to: 'd1',  label: '播放' },
  { id: 'd_e2',  mode: 'detail', from: 'd1',  to: 'n2',  label: '進入主畫面' },
  { id: 'd_e3',  mode: 'detail', from: 'n2',  to: 'd2',  label: '面板呈現' },
  { id: 'd_e4',  mode: 'detail', from: 'n3',  to: 'd3',  label: '是 → 彈窗' },
  { id: 'd_e5',  mode: 'detail', from: 'd3',  to: 'n4',  label: '確認' },
  { id: 'd_e6',  mode: 'detail', from: 'n5',  to: 'd4',  label: '轉軸表現' },
  { id: 'd_e7',  mode: 'detail', from: 'n6',  to: 'd5',  label: '中獎高亮' },
  { id: 'd_e8',  mode: 'detail', from: 'd5',  to: 'n7',  label: '判斷金框' },
  { id: 'd_e9',  mode: 'detail', from: 'n7a', to: 'd6',  label: '變身演出' },
  { id: 'd_e10', mode: 'detail', from: 'd6',  to: 'n7b', label: '完成' },
  { id: 'd_e11', mode: 'detail', from: 'n7b', to: 'd7',  label: '掉落表演' },
  { id: 'd_e12', mode: 'detail', from: 'd7',  to: 'n8',  label: '結束' },
  { id: 'd_e13', mode: 'detail', from: 'n8',  to: 'd8',  label: '倍率升級' },
  { id: 'd_e14', mode: 'detail', from: 'd8',  to: 'n9',  label: '完成' },
  { id: 'd_e15', mode: 'detail', from: 'n10', to: 'd9',  label: '是 → 觸發' },
  { id: 'd_e16', mode: 'detail', from: 'd9',  to: 'd10', label: 'Jackpot' },
  { id: 'd_e17', mode: 'detail', from: 'd9',  to: 'd11', label: 'Free Game' },
  { id: 'd_e18', mode: 'detail', from: 'd10', to: 'n11', label: '進入功能' },
  { id: 'd_e19', mode: 'detail', from: 'd11', to: 'n12', label: '進入功能' },
  { id: 'd_e20', mode: 'detail', from: 'n13', to: 'd12', label: '達標時' },
  { id: 'd_e21', mode: 'detail', from: 'd12', to: 'n14', label: '結束表演' },
  { id: 'd_e22', mode: 'detail', from: 'n15', to: 'd13', label: '結算面板' },
  { id: 'd_e23', mode: 'detail', from: 'd13', to: 'n2',  label: '下一局' },
];

const TYPE_STYLES = {
  start:    { fill: '#1a4d3a', stroke: '#52d4a3', text: '#d6fbe9', shape: 'pill'   },
  end:      { fill: '#4d1a1a', stroke: '#ff6b6b', text: '#ffd6d6', shape: 'pill'   },
  process:  { fill: '#1a2a4d', stroke: '#6ea8ff', text: '#dce8ff', shape: 'rect'   },
  decision: { fill: '#4d3d1a', stroke: '#ffc857', text: '#fff1cc', shape: 'diamond'},
  feature:  { fill: '#3d1a4d', stroke: '#c77dff', text: '#f0d6ff', shape: 'rect'   },
  present:  { fill: '#1a3d4d', stroke: '#5edcf0', text: '#d6f4fb', shape: 'rect'   },
};

// 簡易 CSV 解析（支援雙引號逃逸） → 取第一個非空欄位作為清單項
const parseCsvFirstColumn = (csv) => {
  const rows = [];
  let row = [], cell = '', inQuote = false;
  for (let i = 0; i < csv.length; i++) {
    const c = csv[i];
    if (inQuote) {
      if (c === '"' && csv[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') inQuote = false;
      else cell += c;
    } else {
      if (c === '"') inQuote = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
      else if (c === '\r') { /* skip */ }
      else cell += c;
    }
  }
  if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }

  // 規則：取每列第一個有實際內容的欄位作為項目；過濾掉空白、純圖片標記、#REF! 等
  const items = [];
  const seen = new Set();
  for (const r of rows) {
    const text = (r.find(x => x && x.trim().length > 0) || '').trim();
    if (!text) continue;
    if (text.startsWith('#REF') || text.startsWith('http') || text.length > 80) continue;
    if (seen.has(text)) continue;
    seen.add(text);
    items.push(text);
  }
  return items;
};

// 取得節點某邊的連接點
const getAnchor = (node, side) => {
  const { x, y, w, h } = node;
  switch (side) {
    case 'top':    return { x: x + w / 2, y };
    case 'bottom': return { x: x + w / 2, y: y + h };
    case 'left':   return { x,             y: y + h / 2 };
    case 'right':  return { x: x + w,      y: y + h / 2 };
    default:       return { x: x + w / 2,  y: y + h / 2 };
  }
};

// 自動選擇兩節點間最近的邊
const pickAnchors = (a, b) => {
  const sides = ['top', 'bottom', 'left', 'right'];
  let best = { d: Infinity, a: null, b: null };
  for (const sa of sides) {
    for (const sb of sides) {
      const pa = getAnchor(a, sa);
      const pb = getAnchor(b, sb);
      const d = Math.hypot(pa.x - pb.x, pa.y - pb.y);
      if (d < best.d) best = { d, a: pa, b: pb, sa, sb };
    }
  }
  return best;
};

// 產生彎曲連線路徑
const buildPath = (a, b, sa, sb) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const horiz = sa === 'left' || sa === 'right';
  const c1 = horiz
    ? { x: a.x + dx * 0.5, y: a.y }
    : { x: a.x,             y: a.y + dy * 0.5 };
  const c2 = (sb === 'left' || sb === 'right')
    ? { x: b.x - dx * 0.5, y: b.y }
    : { x: b.x,             y: b.y - dy * 0.5 };
  return `M ${a.x} ${a.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`;
};

export default function GameFlowChart() {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [edges, setEdges] = useState(INITIAL_EDGES);
  const [viewMode, setViewMode] = useState('simple'); // 'simple' | 'detail'
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);
  const [showChecklist, setShowChecklist] = useState(false);
  const [showImport, setShowImport] = useState(true);
  const [sheetUrl, setSheetUrl] = useState('');
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState(null);
  const [openGroups, setOpenGroups] = useState(() =>
    Object.fromEntries(INITIAL_CHECKLIST.map(g => [g.group, true])));
  const [selected, setSelected] = useState(null);
  const [editing, setEditing] = useState(null);     // {id, field}
  const [connecting, setConnecting] = useState(null); // sourceId
  const [view, setView] = useState({ x: 0, y: 0, scale: 0.75 });
  const [drag, setDrag] = useState(null);
  const [pan, setPan] = useState(null);
  const svgRef = useRef(null);

  // ── 視窗座標 → SVG 內部座標 ─────────────────────────
  const toCanvas = useCallback((clientX, clientY) => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: (clientX - rect.left - view.x) / view.scale,
      y: (clientY - rect.top  - view.y) / view.scale,
    };
  }, [view]);

  // ── 依檢視模式過濾要顯示的節點 / 邊 ─────────────
  const isVisible = (m) => m === 'both' || (viewMode === 'detail' && m === 'detail') || (viewMode === 'simple' && m === 'simple');
  const visibleNodes = nodes.filter(n => isVisible(n.mode));
  const visibleNodeIds = new Set(visibleNodes.map(n => n.id));
  const visibleEdges = edges.filter(e =>
    isVisible(e.mode) && visibleNodeIds.has(e.from) && visibleNodeIds.has(e.to)
  );

  // ── 取得指標座標（同時支援 mouse 與 touch） ─────
  const getPointer = (e) => {
    if (e.touches && e.touches.length > 0) {
      return { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY };
    }
    if (e.changedTouches && e.changedTouches.length > 0) {
      return { clientX: e.changedTouches[0].clientX, clientY: e.changedTouches[0].clientY };
    }
    return { clientX: e.clientX, clientY: e.clientY };
  };

  // ── 雙指距離（pinch zoom 用） ───────────────────
  const pinchRef = useRef(null);
  const longPressRef = useRef(null);

  // ── 拖曳節點 ────────────────────────────────────
  const onNodeStart = (e, id) => {
    if (e.type === 'mousedown' && e.button !== 0) return;
    e.stopPropagation();
    const p = getPointer(e);
    const node = nodes.find(n => n.id === id);
    const { x, y } = toCanvas(p.clientX, p.clientY);
    setDrag({ id, offsetX: x - node.x, offsetY: y - node.y });
    setSelected(id);
    // 觸控長按 → 開啟編輯
    if (e.type === 'touchstart') {
      const startX = p.clientX, startY = p.clientY;
      longPressRef.current = setTimeout(() => {
        setEditing({ id, field: 'label' });
        setDrag(null);
      }, 550);
      // 移動超過 8px 取消長按
      const cancelOnMove = (ev) => {
        const pp = getPointer(ev);
        if (Math.hypot(pp.clientX - startX, pp.clientY - startY) > 8) {
          clearTimeout(longPressRef.current);
          longPressRef.current = null;
          window.removeEventListener('touchmove', cancelOnMove);
        }
      };
      window.addEventListener('touchmove', cancelOnMove, { passive: true });
      window.addEventListener('touchend', () => {
        clearTimeout(longPressRef.current);
        longPressRef.current = null;
        window.removeEventListener('touchmove', cancelOnMove);
      }, { once: true });
    }
  };

  // ── 平移畫布 / 雙指縮放 ──────────────────────────
  const onCanvasStart = (e) => {
    // 雙指：開始 pinch
    if (e.touches && e.touches.length === 2) {
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const cx = (t1.clientX + t2.clientX) / 2;
      const cy = (t1.clientY + t2.clientY) / 2;
      pinchRef.current = { dist, scale: view.scale, cx, cy, vx: view.x, vy: view.y };
      setPan(null);
      return;
    }
    if (e.type === 'mousedown' && e.button !== 0) return;
    if (connecting) { setConnecting(null); return; }
    setSelected(null);
    const p = getPointer(e);
    setPan({ x: p.clientX - view.x, y: p.clientY - view.y });
  };

  const onPointerMove = (e) => {
    // 雙指縮放
    if (pinchRef.current && e.touches && e.touches.length === 2) {
      e.preventDefault();
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const ratio = dist / pinchRef.current.dist;
      const newScale = Math.max(0.3, Math.min(2.5, pinchRef.current.scale * ratio));
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const mx = pinchRef.current.cx - rect.left;
      const my = pinchRef.current.cy - rect.top;
      const scaleRatio = newScale / pinchRef.current.scale;
      setView({
        x: mx - (mx - pinchRef.current.vx) * scaleRatio,
        y: my - (my - pinchRef.current.vy) * scaleRatio,
        scale: newScale,
      });
      return;
    }
    if (drag) {
      if (e.cancelable) e.preventDefault();
      const p = getPointer(e);
      const { x, y } = toCanvas(p.clientX, p.clientY);
      setNodes(ns => ns.map(n =>
        n.id === drag.id ? { ...n, x: x - drag.offsetX, y: y - drag.offsetY } : n
      ));
    } else if (pan) {
      if (e.cancelable) e.preventDefault();
      const p = getPointer(e);
      setView(v => ({ ...v, x: p.clientX - pan.x, y: p.clientY - pan.y }));
    }
  };

  const onPointerEnd = () => {
    setDrag(null);
    setPan(null);
    pinchRef.current = null;
  };

  useEffect(() => {
    const move = (e) => onPointerMove(e);
    const up = () => onPointerEnd();
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    // touch 事件需 passive: false 才能 preventDefault
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', up);
    window.addEventListener('touchcancel', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
      window.removeEventListener('touchcancel', up);
    };
  });

  // ── 滾輪縮放 ─────────────────────────────────────
  const onWheel = (e) => {
    e.preventDefault();
    const delta = -e.deltaY * 0.001;
    const newScale = Math.max(0.3, Math.min(2.5, view.scale + delta));
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    // 以游標為中心縮放
    const scaleRatio = newScale / view.scale;
    setView({
      x: mx - (mx - view.x) * scaleRatio,
      y: my - (my - view.y) * scaleRatio,
      scale: newScale,
    });
  };

  // ── 節點操作 ─────────────────────────────────────
  const addNode = () => {
    const id = 'n' + Date.now();
    const { x, y } = toCanvas(window.innerWidth / 2, 200);
    const mode = viewMode === 'detail' ? 'detail' : 'both';
    setNodes(ns => [...ns, {
      id, mode, type: 'process', x: x - 100, y: y - 35,
      w: 200, h: 70, label: '新節點', desc: '雙擊編輯',
    }]);
    setSelected(id);
  };

  const deleteSelected = () => {
    if (!selected) return;
    setNodes(ns => ns.filter(n => n.id !== selected));
    setEdges(es => es.filter(e => e.from !== selected && e.to !== selected));
    setSelected(null);
  };

  const cycleType = (id) => {
    const order = ['start', 'process', 'decision', 'feature', 'present', 'end'];
    setNodes(ns => ns.map(n => {
      if (n.id !== id) return n;
      const i = order.indexOf(n.type);
      return { ...n, type: order[(i + 1) % order.length] };
    }));
  };

  const startConnect = (id) => setConnecting(id);

  const finishConnect = (targetId) => {
    if (connecting && connecting !== targetId) {
      const id = 'e' + Date.now();
      const mode = viewMode === 'detail' ? 'detail' : 'both';
      setEdges(es => [...es, { id, mode, from: connecting, to: targetId, label: '' }]);
    }
    setConnecting(null);
  };

  const updateNodeText = (id, field, value) => {
    setNodes(ns => ns.map(n => n.id === id ? { ...n, [field]: value } : n));
  };

  const deleteEdge = (id) => setEdges(es => es.filter(e => e.id !== id));

  const updateEdgeLabel = (id, value) => {
    setEdges(es => es.map(e => e.id === id ? { ...e, label: value } : e));
  };

  // ── 匯出 / 匯入 JSON ─────────────────────────────
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges, checklist }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'game_flow.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.nodes && data.edges) {
          setNodes(data.nodes);
          setEdges(data.edges);
        }
        if (data.checklist) setChecklist(data.checklist);
      } catch (err) { window.alert('JSON 格式錯誤'); }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const fitView = () => setView({ x: 30, y: 20, scale: 0.6 });

  // ── Checklist 操作 ───────────────────────────────
  const cycleStatus = (groupName, itemId) => {
    const order = ['todo', 'doing', 'done'];
    setChecklist(cl => cl.map(g => g.group !== groupName ? g : {
      ...g,
      items: g.items.map(it => it.id !== itemId ? it : {
        ...it, status: order[(order.indexOf(it.status) + 1) % order.length]
      })
    }));
  };
  const toggleGroup = (g) => setOpenGroups(s => ({ ...s, [g]: !s[g] }));
  const addChecklistItem = (groupName) => {
    const id = 'c' + Date.now();
    setChecklist(cl => cl.map(g => g.group !== groupName ? g : {
      ...g, items: [...g.items, { id, text: '新項目', status: 'todo' }]
    }));
  };
  const updateChecklistText = (groupName, itemId, text) => {
    setChecklist(cl => cl.map(g => g.group !== groupName ? g : {
      ...g, items: g.items.map(it => it.id !== itemId ? it : { ...it, text })
    }));
  };
  const deleteChecklistItem = (groupName, itemId) => {
    setChecklist(cl => cl.map(g => g.group !== groupName ? g : {
      ...g, items: g.items.filter(it => it.id !== itemId)
    }));
  };
  const addGroup = () => {
    const name = window.prompt('新分組名稱：');
    if (!name) return;
    if (checklist.some(g => g.group === name)) { window.alert('已有同名分組'); return; }
    setChecklist(cl => [...cl, { group: name, items: [] }]);
    setOpenGroups(s => ({ ...s, [name]: true }));
  };
  const deleteGroup = (groupName) => {
    if (!window.confirm(`確定刪除分組「${groupName}」及其所有項目？`)) return;
    setChecklist(cl => cl.filter(g => g.group !== groupName));
  };

  // ── 從 Google Sheet 匯入清單 ──────────────────────
  // 雙策略：先嘗試直連 Google（在某些網域 CORS 可通）
  // 失敗則改用 /api/sheet 代理（部署到 Vercel 時自動啟用）
  const importFromSheet = async () => {
    setImporting(true);
    setImportMsg(null);
    try {
      const m = sheetUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
      if (!m) throw new Error('無法辨識試算表連結，請確認連結格式正確');
      const sheetId = m[1];

      // 統一抓取：先試直連，失敗自動轉代理
      const fetchSmart = async (directUrl, proxyParams) => {
        // 1. 嘗試直連
        try {
          const r = await fetch(directUrl, { mode: 'cors' });
          if (r.ok) return await r.text();
        } catch (e) { /* CORS 失敗，往下走 */ }
        // 2. 嘗試代理
        const proxyUrl = `/api/sheet?id=${encodeURIComponent(sheetId)}&${proxyParams}`;
        const r2 = await fetch(proxyUrl);
        if (!r2.ok) {
          let errText = '';
          try { errText = (await r2.json()).error || ''; } catch (e) {}
          throw new Error(errText || `讀取失敗 (${r2.status})`);
        }
        return await r2.text();
      };

      // 取分頁清單
      let sheetNames = [];
      try {
        const listText = await fetchSmart(
          `https://spreadsheets.google.com/feeds/worksheets/${sheetId}/public/basic?alt=json`,
          'sheet=__list__'
        );
        const listJson = JSON.parse(listText);
        sheetNames = (listJson.feed?.entry || []).map(e => e.title?.$t).filter(Boolean);
      } catch (err) {
        // 取不到分頁清單沒關係，後面用第一個分頁兜底
      }

      const newGroups = [];

      if (sheetNames.length > 0) {
        for (const name of sheetNames) {
          try {
            const csv = await fetchSmart(
              `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`,
              `sheet=${encodeURIComponent(name)}`
            );
            const items = parseCsvFirstColumn(csv);
            if (items.length > 0) {
              newGroups.push({
                group: name,
                items: items.map((t, i) => ({
                  id: 'imp_' + Date.now() + '_' + i + '_' + Math.random().toString(36).slice(2, 6),
                  text: t,
                  status: 'todo',
                })),
              });
            }
          } catch (err) { /* 單一分頁失敗就跳過 */ }
        }
      }

      // 後備：若分頁清單抓不到，至少匯入第一個分頁
      if (newGroups.length === 0) {
        const csv = await fetchSmart(
          `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`,
          'sheet='
        );
        const items = parseCsvFirstColumn(csv);
        if (items.length === 0) throw new Error('該試算表沒有可匯入的內容（或共用權限不正確）');
        newGroups.push({
          group: '匯入清單',
          items: items.map((t, i) => ({
            id: 'imp_' + Date.now() + '_' + i,
            text: t, status: 'todo',
          })),
        });
      }

      // 合併或取代：以分組名稱為 key 取代，新分組附加在後面
      setChecklist(cl => {
        const map = new Map(cl.map(g => [g.group, g]));
        for (const g of newGroups) map.set(g.group, g);
        return Array.from(map.values());
      });
      setOpenGroups(s => {
        const next = { ...s };
        for (const g of newGroups) next[g.group] = true;
        return next;
      });

      const totalImported = newGroups.reduce((s, g) => s + g.items.length, 0);
      setImportMsg({
        type: 'ok',
        text: `成功匯入 ${newGroups.length} 個分頁，共 ${totalImported} 個項目`,
      });
    } catch (err) {
      setImportMsg({ type: 'error', text: err.message || '匯入失敗' });
    } finally {
      setImporting(false);
    }
  };

  // 統計
  const totalItems = checklist.reduce((s, g) => s + g.items.length, 0);
  const doneItems = checklist.reduce((s, g) =>
    s + g.items.filter(it => it.status === 'done').length, 0);
  const doingItems = checklist.reduce((s, g) =>
    s + g.items.filter(it => it.status === 'doing').length, 0);

  // ── 渲染節點形狀 ─────────────────────────────────
  const renderNode = (n) => {
    const s = TYPE_STYLES[n.type];
    const isSel = selected === n.id;
    const isConnSrc = connecting === n.id;

    let shape;
    if (s.shape === 'pill') {
      shape = (
        <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={n.h / 2} ry={n.h / 2}
              fill={s.fill} stroke={isSel ? '#fff' : s.stroke}
              strokeWidth={isSel ? 3 : 2} />
      );
    } else if (s.shape === 'diamond') {
      const cx = n.x + n.w / 2, cy = n.y + n.h / 2;
      const pts = `${cx},${n.y} ${n.x + n.w},${cy} ${cx},${n.y + n.h} ${n.x},${cy}`;
      shape = (
        <polygon points={pts} fill={s.fill}
                 stroke={isSel ? '#fff' : s.stroke}
                 strokeWidth={isSel ? 3 : 2} />
      );
    } else {
      shape = (
        <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={10} ry={10}
              fill={s.fill} stroke={isSel ? '#fff' : s.stroke}
              strokeWidth={isSel ? 3 : 2} />
      );
    }

    return (
      <g key={n.id}
         onMouseDown={(e) => onNodeStart(e, n.id)}
         onTouchStart={(e) => onNodeStart(e, n.id)}
         onClick={(e) => { e.stopPropagation(); if (connecting) finishConnect(n.id); }}
         onDoubleClick={(e) => { e.stopPropagation(); setEditing({ id: n.id, field: 'label' }); }}
         style={{ cursor: drag ? 'grabbing' : 'grab' }}>
        {isConnSrc && (
          <rect x={n.x - 6} y={n.y - 6} width={n.w + 12} height={n.h + 12}
                rx={14} fill="none" stroke="#52d4a3" strokeWidth={2}
                strokeDasharray="6 4">
            <animate attributeName="stroke-dashoffset" from="0" to="20" dur="0.6s" repeatCount="indefinite" />
          </rect>
        )}
        {shape}
        <text x={n.x + n.w / 2} y={n.y + 24} textAnchor="middle"
              fill={s.text} fontSize="14" fontWeight="700"
              style={{ pointerEvents: 'none', userSelect: 'none' }}>
          {n.label}
        </text>
        {n.desc && n.desc.split('\n').map((line, i) => (
          <text key={i} x={n.x + n.w / 2} y={n.y + 44 + i * 14} textAnchor="middle"
                fill={s.text} fontSize="11" opacity="0.85"
                style={{ pointerEvents: 'none', userSelect: 'none' }}>
            {line}
          </text>
        ))}
      </g>
    );
  };

  // ── 渲染邊 ────────────────────────────────────────
  const renderEdge = (e) => {
    const a = visibleNodes.find(n => n.id === e.from);
    const b = visibleNodes.find(n => n.id === e.to);
    if (!a || !b) return null;
    const { a: pa, b: pb, sa, sb } = pickAnchors(a, b);
    const path = buildPath(pa, pb, sa, sb);
    const mx = (pa.x + pb.x) / 2;
    const my = (pa.y + pb.y) / 2;
    return (
      <g key={e.id}>
        <path d={path} fill="none" stroke="#7a8aa8" strokeWidth={2}
              markerEnd="url(#arrow)" />
        {e.label && (
          <g onClick={(ev) => { ev.stopPropagation(); setEditing({ id: e.id, field: 'edge' }); }}
             style={{ cursor: 'pointer' }}>
            <rect x={mx - e.label.length * 5 - 8} y={my - 11}
                  width={e.label.length * 10 + 16} height={22} rx={11}
                  fill="#0d1424" stroke="#3a4663" strokeWidth={1} />
            <text x={mx} y={my + 4} textAnchor="middle" fill="#dce4f5"
                  fontSize="11" fontWeight="600"
                  style={{ pointerEvents: 'none', userSelect: 'none' }}>
              {e.label}
            </text>
          </g>
        )}
      </g>
    );
  };

  // ── 編輯彈窗 ─────────────────────────────────────
  const EditPanel = () => {
    if (!editing) return null;
    if (editing.field === 'edge') {
      const ed = edges.find(x => x.id === editing.id);
      if (!ed) return null;
      return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                        bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-2xl z-50 w-80">
          <div className="text-amber-300 font-bold mb-3 text-sm tracking-wider">編輯連線標籤</div>
          <input autoFocus value={ed.label}
                 onChange={(ev) => updateEdgeLabel(ed.id, ev.target.value)}
                 className="w-full bg-slate-800 text-slate-100 border border-slate-600 rounded px-3 py-2 text-sm" />
          <div className="flex gap-2 mt-4 justify-end">
            <button onClick={() => { deleteEdge(ed.id); setEditing(null); }}
                    className="px-3 py-1.5 text-xs bg-red-900 hover:bg-red-800 text-red-100 rounded">
              刪除連線
            </button>
            <button onClick={() => setEditing(null)}
                    className="px-3 py-1.5 text-xs bg-slate-700 hover:bg-slate-600 text-slate-100 rounded">
              完成
            </button>
          </div>
        </div>
      );
    }
    const node = nodes.find(n => n.id === editing.id);
    if (!node) return null;
    return (
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      bg-slate-900 border border-slate-700 rounded-xl p-5 shadow-2xl z-50 w-96">
        <div className="text-amber-300 font-bold mb-3 text-sm tracking-wider">編輯節點</div>
        <label className="block text-xs text-slate-400 mb-1">標題</label>
        <input value={node.label}
               onChange={(ev) => updateNodeText(node.id, 'label', ev.target.value)}
               className="w-full bg-slate-800 text-slate-100 border border-slate-600 rounded px-3 py-2 text-sm mb-3" />
        <label className="block text-xs text-slate-400 mb-1">說明 (用換行分多行)</label>
        <textarea value={node.desc} rows={3}
                  onChange={(ev) => updateNodeText(node.id, 'desc', ev.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-600 rounded px-3 py-2 text-sm mb-3" />
        <label className="block text-xs text-slate-400 mb-1">類型</label>
        <select value={node.type}
                onChange={(ev) => updateNodeText(node.id, 'type', ev.target.value)}
                className="w-full bg-slate-800 text-slate-100 border border-slate-600 rounded px-3 py-2 text-sm mb-3">
          <option value="start">開始 (start)</option>
          <option value="process">流程 (process)</option>
          <option value="decision">判斷 (decision)</option>
          <option value="feature">特色 (feature)</option>
          <option value="present">表演 (present)</option>
          <option value="end">結束 (end)</option>
        </select>
        <label className="block text-xs text-slate-400 mb-1">顯示於</label>
        <select value={node.mode || 'both'}
                onChange={(ev) => updateNodeText(node.id, 'mode', ev.target.value)}
                className="w-full bg-slate-800 text-slate-100 border border-slate-600 rounded px-3 py-2 text-sm">
          <option value="both">兩種模式都顯示</option>
          <option value="simple">只在簡易模式顯示</option>
          <option value="detail">只在詳細模式顯示</option>
        </select>
        <div className="flex justify-end mt-4">
          <button onClick={() => setEditing(null)}
                  className="px-4 py-1.5 text-xs bg-amber-700 hover:bg-amber-600 text-amber-50 rounded">
            完成
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-screen bg-slate-950 text-slate-100 relative overflow-hidden"
         style={{ fontFamily: '"Noto Sans TC", "PingFang TC", system-ui, sans-serif' }}>
      {/* 標題列 */}
      <div className="absolute top-0 left-0 right-0 z-30 px-5 py-3 bg-slate-900/80 backdrop-blur border-b border-slate-800
                      flex items-center justify-between">
        <div>
          <div className="text-amber-300 font-bold tracking-widest text-sm">SLOT GAME · FLOW EDITOR</div>
          <div className="text-slate-400 text-xs mt-0.5">根據企劃 HELP 規則自動建構，可拖曳/編輯/連線</div>
        </div>
        <div className="flex gap-2 items-center">
          {/* 檢視模式切換 */}
          <div className="flex bg-slate-800 rounded p-0.5 mr-1">
            <button onClick={() => setViewMode('simple')}
                    className={`px-3 py-1 text-xs rounded transition ${
                      viewMode === 'simple'
                        ? 'bg-amber-600 text-amber-50 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'}`}>
              簡易流程
            </button>
            <button onClick={() => setViewMode('detail')}
                    className={`px-3 py-1 text-xs rounded transition ${
                      viewMode === 'detail'
                        ? 'bg-cyan-600 text-cyan-50 font-semibold'
                        : 'text-slate-400 hover:text-slate-200'}`}>
              詳細表演
            </button>
          </div>
          <button onClick={addNode}
                  className="flex items-center gap-1 px-3 py-1.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-100 text-xs rounded">
            <Plus size={14} /> 新增節點
          </button>
          <button onClick={() => selected && startConnect(selected)} disabled={!selected}
                  className="flex items-center gap-1 px-3 py-1.5 bg-sky-900 hover:bg-sky-800 disabled:opacity-40 text-sky-100 text-xs rounded">
            <Move size={14} /> 連線
          </button>
          <button onClick={() => selected && setEditing({ id: selected, field: 'label' })} disabled={!selected}
                  className="flex items-center gap-1 px-3 py-1.5 bg-amber-900 hover:bg-amber-800 disabled:opacity-40 text-amber-100 text-xs rounded">
            <Edit3 size={14} /> 編輯
          </button>
          <button onClick={() => selected && cycleType(selected)} disabled={!selected}
                  className="flex items-center gap-1 px-3 py-1.5 bg-violet-900 hover:bg-violet-800 disabled:opacity-40 text-violet-100 text-xs rounded">
            切換樣式
          </button>
          <button onClick={deleteSelected} disabled={!selected}
                  className="flex items-center gap-1 px-3 py-1.5 bg-red-900 hover:bg-red-800 disabled:opacity-40 text-red-100 text-xs rounded">
            <Trash2 size={14} /> 刪除
          </button>
          <div className="w-px h-6 bg-slate-700 mx-1" />
          <div className="w-px h-6 bg-slate-700 mx-1" />
          <button onClick={() => setShowChecklist(s => !s)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-cyan-900 hover:bg-cyan-800 text-cyan-100 text-xs rounded">
            <ListChecks size={14} /> 製作清單
            <span className="ml-1 px-1.5 py-0.5 bg-cyan-950 rounded text-[10px] font-bold">
              {doneItems}/{totalItems}
            </span>
          </button>
          <button onClick={exportJSON}
                  className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded">
            <Download size={14} /> 匯出
          </button>
          <label className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs rounded cursor-pointer">
            <Upload size={14} /> 匯入
            <input type="file" accept="application/json" onChange={importJSON} className="hidden" />
          </label>
        </div>
      </div>

      {/* 縮放控制 */}
      <div className="absolute right-4 bottom-4 z-30 flex flex-col gap-1 bg-slate-900/80 backdrop-blur border border-slate-800 rounded-lg p-1">
        <button onClick={() => setView(v => ({ ...v, scale: Math.min(2.5, v.scale + 0.1) }))}
                className="p-1.5 hover:bg-slate-800 rounded"><ZoomIn size={16} /></button>
        <button onClick={() => setView(v => ({ ...v, scale: Math.max(0.3, v.scale - 0.1) }))}
                className="p-1.5 hover:bg-slate-800 rounded"><ZoomOut size={16} /></button>
        <button onClick={fitView}
                className="p-1.5 hover:bg-slate-800 rounded"><Maximize2 size={16} /></button>
        <div className="text-[10px] text-slate-400 text-center pt-1 border-t border-slate-700">
          {Math.round(view.scale * 100)}%
        </div>
      </div>

      {/* 圖例 */}
      <div className="absolute left-4 bottom-4 z-30 bg-slate-900/80 backdrop-blur border border-slate-800 rounded-lg p-3 text-[11px]">
        <div className="text-slate-400 mb-2 tracking-wider font-bold">節點類型</div>
        {Object.entries(TYPE_STYLES).map(([k, v]) => (
          <div key={k} className="flex items-center gap-2 mb-1">
            <span className="inline-block w-4 h-4 rounded" style={{ background: v.fill, border: `2px solid ${v.stroke}` }} />
            <span className="text-slate-300 capitalize">{k}</span>
          </div>
        ))}
        <div className="text-slate-500 mt-2 pt-2 border-t border-slate-700 text-[10px] leading-relaxed">
          桌機：雙擊節點編輯 / 滾輪縮放<br/>
          手機：長按節點編輯 / 雙指縮放<br/>
          選中後按「連線」再點目標節點
        </div>
      </div>

      {/* 連線中提示 */}
      {connecting && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-30
                        bg-emerald-900/90 border border-emerald-500 px-4 py-2 rounded-full
                        text-emerald-100 text-sm">
          點擊目標節點以建立連線，或點空白處取消
        </div>
      )}

      {/* 主畫布 */}
      <svg ref={svgRef}
           className="w-full h-full cursor-grab"
           onMouseDown={onCanvasStart}
           onTouchStart={onCanvasStart}
           onWheel={onWheel}
           style={{ background: 'radial-gradient(ellipse at center, #0e1729 0%, #060912 100%)',
                    touchAction: 'none' }}>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5"
                  markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#a8b5d4" />
          </marker>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1a2238" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <g transform={`translate(${view.x},${view.y}) scale(${view.scale})`}>
          {visibleEdges.map(renderEdge)}
          {visibleNodes.map(renderNode)}
        </g>
      </svg>

      <EditPanel />

      {/* Checklist 全螢幕面板 */}
      {showChecklist && (
        <div className="absolute inset-0 z-40 bg-slate-950 flex flex-col">
          {/* 頂部：返回 + 標題 + 進度 */}
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/80 backdrop-blur
                          flex items-center justify-between gap-3">
            <button onClick={() => setShowChecklist(false)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700
                               text-slate-200 text-xs rounded-md transition">
              <ChevronLeft size={14} /> 返回流程圖
            </button>
            <div className="flex-1 min-w-0">
              <div className="text-cyan-300 font-bold tracking-wider text-sm flex items-center gap-2">
                <ListChecks size={16} /> 製作清單
              </div>
              <div className="text-slate-400 text-[11px] mt-0.5 hidden sm:block">
                依規格分頁分類 · 點 checkbox 切換狀態
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-400">完成率</div>
              <div className="text-emerald-400 font-mono font-bold text-sm">
                {Math.round((doneItems / Math.max(1, totalItems)) * 100)}%
              </div>
            </div>
          </div>

          {/* 進度條 */}
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/40">
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>整體進度</span>
              <span>
                <span className="text-emerald-400 font-bold">{doneItems}</span>
                <span className="text-slate-500"> 完成 / </span>
                <span className="text-amber-400">{doingItems}</span>
                <span className="text-slate-500"> 進行中 / </span>
                <span>{totalItems}</span>
                <span className="text-slate-500"> 總數</span>
              </span>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden flex">
              <div className="h-full bg-emerald-500 transition-all"
                   style={{ width: `${(doneItems / Math.max(1, totalItems)) * 100}%` }} />
              <div className="h-full bg-amber-500 transition-all"
                   style={{ width: `${(doingItems / Math.max(1, totalItems)) * 100}%` }} />
            </div>
          </div>

          {/* 檔案匯入區塊 */}
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/30">
            <button onClick={() => setShowImport(s => !s)}
                    className="w-full flex items-center justify-between text-left">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs tracking-wider">
                <FolderInput size={14} /> 檔案匯入
              </div>
              {showImport ? <ChevronDown size={14} className="text-slate-500" />
                          : <ChevronRight size={14} className="text-slate-500" />}
            </button>
            {showImport && (
              <div className="mt-3 p-3 rounded-lg border border-slate-700 bg-slate-900/60">
                <div className="text-[11px] text-slate-300 mb-2 font-semibold tracking-wider">
                  HELP 文件 (GOOGLE SHEETS)
                </div>
                <div className="text-[10px] text-slate-400 leading-relaxed mb-3 px-2 py-1.5
                                bg-slate-950/60 rounded border border-slate-800">
                  <span className="text-cyan-400">ⓘ</span> 試算表須設為「
                  <span className="text-cyan-300 font-semibold">知道連結的人可以檢視</span>」
                  <div className="text-slate-500 mt-0.5">
                    (共用 → 一般存取權 → 知道連結的任何人)
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    value={sheetUrl}
                    onChange={(e) => setSheetUrl(e.target.value)}
                    placeholder="https://docs.google.com/spreadsheets/d/..."
                    className="flex-1 bg-slate-950 text-slate-100 border border-slate-700
                               rounded px-3 py-2 text-xs font-mono
                               focus:outline-none focus:border-amber-500"
                  />
                  <button onClick={importFromSheet} disabled={importing || !sheetUrl}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-500 disabled:opacity-40
                                     disabled:cursor-not-allowed text-amber-50 text-xs font-bold
                                     rounded flex items-center gap-1.5 whitespace-nowrap">
                    {importing ? '讀取中…' : <>📥 匯入</>}
                  </button>
                </div>
                {importMsg && (
                  <div className={`mt-2 text-[11px] px-2 py-1.5 rounded ${
                    importMsg.type === 'error'
                      ? 'bg-red-950/60 text-red-300 border border-red-900'
                      : 'bg-emerald-950/60 text-emerald-300 border border-emerald-900'
                  }`}>
                    {importMsg.text}
                  </div>
                )}
                <div className="text-[10px] text-slate-500 mt-2 leading-relaxed">
                  匯入後會依分頁名稱建立分組，每個分頁第一欄的非空文字會成為清單項目。
                  <br />也可使用工具列「匯入」上傳之前匯出的 JSON。
                </div>
              </div>
            )}
          </div>

          {/* 清單列表 */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto">
            {checklist.map(group => {
              const gDone = group.items.filter(i => i.status === 'done').length;
              const isOpen = openGroups[group.group];
              return (
                <div key={group.group} className="border-b border-slate-800/50">
                  <button onClick={() => toggleGroup(group.group)}
                          className="w-full px-4 py-2.5 flex items-center justify-between
                                     hover:bg-slate-900/50 text-left">
                    <div className="flex items-center gap-2">
                      {isOpen ? <ChevronDown size={14} className="text-slate-500" />
                              : <ChevronRight size={14} className="text-slate-500" />}
                      <span className="text-slate-200 text-xs font-semibold tracking-wide">
                        {group.group}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        group.items.length > 0 && gDone === group.items.length
                          ? 'bg-emerald-900 text-emerald-200'
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {gDone}/{group.items.length}
                      </span>
                      <button onClick={(ev) => { ev.stopPropagation(); deleteGroup(group.group); }}
                              className="text-slate-600 hover:text-red-400 transition"
                              title="刪除整組">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-2">
                      {group.items.map(it => {
                        const colors = {
                          todo:  { box: 'border-slate-600 bg-transparent',     text: 'text-slate-300', deco: '' },
                          doing: { box: 'border-amber-500 bg-amber-500/20',    text: 'text-amber-100', deco: '' },
                          done:  { box: 'border-emerald-500 bg-emerald-500',   text: 'text-slate-500', deco: 'line-through' },
                        }[it.status];
                        return (
                          <div key={it.id}
                               className="group flex items-start gap-2 px-4 py-1.5 hover:bg-slate-900/50">
                            <button onClick={() => cycleStatus(group.group, it.id)}
                                    title="點擊切換 待辦/進行中/完成"
                                    className={`mt-0.5 shrink-0 w-4 h-4 rounded border-2 ${colors.box}
                                                flex items-center justify-center transition`}>
                              {it.status === 'done' && (
                                <svg viewBox="0 0 16 16" className="w-3 h-3 text-white">
                                  <path d="M3 8 L7 12 L13 4" stroke="currentColor" strokeWidth="2.5"
                                        fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                              {it.status === 'doing' && (
                                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                              )}
                            </button>
                            <input
                              value={it.text}
                              onChange={(e) => updateChecklistText(group.group, it.id, e.target.value)}
                              className={`flex-1 bg-transparent text-xs ${colors.text} ${colors.deco}
                                          focus:outline-none focus:bg-slate-900 rounded px-1`}
                            />
                            <button onClick={() => deleteChecklistItem(group.group, it.id)}
                                    className="opacity-0 group-hover:opacity-100 text-slate-600 hover:text-red-400 transition"
                                    title="刪除">
                              <X size={12} />
                            </button>
                          </div>
                        );
                      })}
                      <button onClick={() => addChecklistItem(group.group)}
                              className="ml-9 mt-1 text-[11px] text-slate-500 hover:text-cyan-400
                                         flex items-center gap-1">
                        <Plus size={11} /> 新增項目
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* 新增分組 */}
            <div className="p-4">
              <button onClick={addGroup}
                      className="w-full px-3 py-2 border-2 border-dashed border-slate-700
                                 hover:border-cyan-500 hover:text-cyan-400 text-slate-500
                                 text-xs rounded transition flex items-center justify-center gap-1">
                <Plus size={12} /> 新增分組
              </button>
            </div>
            <div className="h-8" />
            </div>
          </div>

          {/* 底部圖例 */}
          <div className="px-4 py-2 border-t border-slate-800 text-[10px] text-slate-500
                          flex items-center justify-center gap-4 bg-slate-900/40">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded border-2 border-slate-600" /> 待辦
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded border-2 border-amber-500 bg-amber-500/20
                               flex items-center justify-center">
                <span className="w-1 h-1 bg-amber-400 rounded-full" />
              </span> 進行中
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded border-2 border-emerald-500 bg-emerald-500" /> 完成
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
