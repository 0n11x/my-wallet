// ==========================================
// SETTINGS.JS - Standalone Settings & Fees Module
// ==========================================

const DEFAULT_FEE_SETTINGS = {
  commissionPct: 0.25,     // 0.25% Broker Commission
  vatPct: 12,              // 12% VAT on Commission
  clearingPct: 0.01,       // 0.01% Clearing Fee
  psePct: 0.005,           // 0.005% PSE Transaction Fee
  sellTaxPct: 0.6,         // 0.6% Stock Transaction Tax (Sell)
  divRegTaxPct: 10,        // 10% Dividend Tax (Regular Account)
  divPeraTaxPct: 0         // 0% Dividend Tax (PERA+ Account)
};

function getFeeSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('app_fee_settings_v1'));
    return { ...DEFAULT_FEE_SETTINGS, ...(saved || {}) };
  } catch (e) {
    return { ...DEFAULT_FEE_SETTINGS };
  }
}

// 1. Automatically inject the Settings Screen Overlay into the page
document.addEventListener('DOMContentLoaded', () => {
  const settingsHTML = `
    <div id="settingsScreen" style="display:none; position:fixed; inset:0; z-index:9999; background:var(--bg-body, #f1f5f9); color:var(--text-main, #0f172a); overflow-y:auto; padding:20px 16px 40px;">
      <div style="max-width:480px; margin:0 auto;">
        
        <!-- Top Header with Close Button -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <h2 style="margin:0; font-size:20px; font-weight:800;">⚙️ Settings</h2>
          <button onclick="closeSettingsScreen()" style="background:rgba(148,163,184,0.2); border:none; border-radius:12px; padding:8px 14px; font-weight:700; font-size:13px; color:inherit; cursor:pointer;">
            ✕ Close
          </button>
        </div>

        <!-- Category Button: Fees -->
        <button onclick="toggleFeeSettingsPanel()" style="width:100%; display:flex; justify-content:space-between; align-items:center; padding:16px; border-radius:16px; border:1px solid rgba(148,163,184,0.3); background:var(--bg-card, #ffffff); color:inherit; font-weight:700; font-size:15px; cursor:pointer; margin-bottom:12px;">
          <span>💸 Trading & Dividend Fees</span>
          <span id="feePanelArrow">▼</span>
        </button>

        <!-- Expandable Fees Editor Panel -->
        <div id="feeSettingsPanel" style="display:none; background:var(--bg-card, #ffffff); border:1px solid rgba(148,163,184,0.3); border-radius:16px; padding:16px; margin-bottom:16px;">
          
          <div style="font-weight:800; font-size:12px; color:#16a34a; text-transform:uppercase; margin-bottom:10px;">Buy & Sell Stock Fees</div>
          
          <div class="form-group" style="margin-bottom:10px;">
            <label style="font-size:12px; font-weight:600;">Broker Commission (%)</label>
            <input type="number" step="0.0001" id="setCommPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label style="font-size:12px; font-weight:600;">VAT on Commission (%)</label>
            <input type="number" step="0.01" id="setVatPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label style="font-size:12px; font-weight:600;">Clearing Fee (%)</label>
            <input type="number" step="0.0001" id="setClearingPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label style="font-size:12px; font-weight:600;">PSE Transaction Fee (%)</label>
            <input type="number" step="0.0001" id="setPsePct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>
          <div class="form-group" style="margin-bottom:16px;">
            <label style="font-size:12px; font-weight:600;">Stock Transaction Tax - Sell Only (%)</label>
            <input type="number" step="0.001" id="setSellTaxPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>

          <div style="font-weight:800; font-size:12px; color:#16a34a; text-transform:uppercase; margin-bottom:10px; border-top:1px solid rgba(148,163,184,0.25); padding-top:12px;">Dividend Taxes</div>

          <div class="form-group" style="margin-bottom:10px;">
            <label style="font-size:12px; font-weight:600;">Regular Account Dividend Tax (%)</label>
            <input type="number" step="0.01" id="setDivRegTaxPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>
          <div class="form-group" style="margin-bottom:16px;">
            <label style="font-size:12px; font-weight:600;">PERA+ Account Dividend Tax (%)</label>
            <input type="number" step="0.01" id="setDivPeraTaxPct" style="width:100%; padding:10px; border-radius:10px; border:1px solid rgba(148,163,184,0.4);">
          </div>

          <div style="display:flex; gap:8px;">
            <button onclick="resetFeeSettings()" style="flex:1; padding:12px; border-radius:12px; border:1px solid rgba(148,163,184,0.4); background:transparent; color:inherit; font-weight:700; font-size:13px; cursor:pointer;">
              Reset Default
            </button>
            <button onclick="saveFeeSettings()" style="flex:2; padding:12px; border-radius:12px; border:none; background:#16a34a; color:#ffffff; font-weight:700; font-size:14px; cursor:pointer;">
              Save Fee Settings
            </button>
          </div>
        </div>

        <!-- Future settings buttons can be added right below here! -->
        <!-- Future settings buttons can be added right below here! -->
      
	  <!-- Category Button: Backup & Restore -->
        <button onclick="toggleBackupPanel()" style="width:100%; display:flex; justify-content:space-between; align-items:center; padding:16px; border-radius:16px; border:1px solid rgba(148,163,184,0.3); background:var(--bg-card, #ffffff); color:inherit; font-weight:700; font-size:15px; cursor:pointer; margin-bottom:12px;">
          <span>💾 Backup & Restore Data</span>
          <span id="backupPanelArrow">▼</span>
        </button>

        <!-- Expandable Backup & Restore Panel -->
        <div id="backupDataPanel" style="display:none; background:var(--bg-card, #ffffff); border:1px solid rgba(148,163,184,0.3); border-radius:16px; padding:16px; margin-bottom:16px;">
          <div style="font-weight:800; font-size:12px; color:#2563eb; text-transform:uppercase; margin-bottom:8px;">Save or Load Portfolio</div>
          <p style="font-size:13px; line-height:1.4; margin:0 0 14px 0; opacity:0.85;">
            Download a backup file of all your wallets, stocks, cards, expenses, and history to your phone, or restore from a previous backup.
          </p>
          
          <div style="display:flex; gap:8px;">
            <button onclick="exportAppBackup()" style="flex:1; padding:12px; border-radius:12px; border:none; background:#2563eb; color:#ffffff; font-weight:700; font-size:13px; cursor:pointer;">
              ⬇️ Download Backup
            </button>
            <button onclick="document.getElementById('importBackupInput').click()" style="flex:1; padding:12px; border-radius:12px; border:1px solid rgba(148,163,184,0.4); background:transparent; color:inherit; font-weight:700; font-size:13px; cursor:pointer;">
              ⬆️ Restore Backup
            </button>
          </div>
          <input type="file" id="importBackupInput" accept=".json" style="display:none;" onchange="importAppBackup(event)">
        </div>

        <!-- Category Button: Reset All Data -->
        <button onclick="toggleResetPanel()" style="width:100%; display:flex; justify-content:space-between; align-items:center; padding:16px; border-radius:16px; border:1px solid rgba(239,68,68,0.4); background:var(--bg-card, #ffffff); color:#ef4444; font-weight:700; font-size:15px; cursor:pointer; margin-bottom:12px;">
          <span>⚠️ Reset All Data (Start from Zero)</span>
          <span id="resetPanelArrow">▼</span>
        </button>

        <!-- Expandable Reset Confirmation Panel -->
        <div id="resetDataPanel" style="display:none; background:var(--bg-card, #ffffff); border:1px solid rgba(239,68,68,0.4); border-radius:16px; padding:16px; margin-bottom:16px;">
          <div style="font-weight:800; font-size:12px; color:#ef4444; text-transform:uppercase; margin-bottom:8px;">Danger Zone</div>
          <p style="font-size:13px; line-height:1.4; margin:0 0 14px 0; opacity:0.85;">
            This will permanently delete <strong>all wallets, stocks, cards/debts, expenses, and transaction history</strong> so you can start again from zero. Your fee settings will be kept.
          </p>
          <button onclick="executeFullAppReset()" style="width:100%; padding:12px; border-radius:12px; border:none; background:#ef4444; color:#ffffff; font-weight:700; font-size:14px; cursor:pointer;">
            🗑️ Delete Everything & Start From Zero
          </button>
        </div>


      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', settingsHTML);
});

// 2. Open / Close / Toggle Functions
function openSettingsScreen() {
  // Remove active/show classes instead of setting inline display: none
  document.querySelectorAll('.dropdown-menu').forEach(el => {
    el.classList.remove('show', 'open', 'active');
    el.style.display = '';
  });
  loadFeeInputs();
  document.getElementById('settingsScreen').style.display = 'block';
}

function closeSettingsScreen() {
  document.getElementById('settingsScreen').style.display = 'none';
  if (typeof renderApp === 'function') renderApp();
}

function toggleFeeSettingsPanel() {
  const panel = document.getElementById('feeSettingsPanel');
  const arrow = document.getElementById('feePanelArrow');
  const isHidden = panel.style.display === 'none';
  panel.style.display = isHidden ? 'block' : 'none';
  arrow.textContent = isHidden ? '▲' : '▼';
}

function loadFeeInputs() {
  const s = getFeeSettings();
  document.getElementById('setCommPct').value = s.commissionPct;
  document.getElementById('setVatPct').value = s.vatPct;
  document.getElementById('setClearingPct').value = s.clearingPct;
  document.getElementById('setPsePct').value = s.psePct;
  document.getElementById('setSellTaxPct').value = s.sellTaxPct;
  document.getElementById('setDivRegTaxPct').value = s.divRegTaxPct;
  document.getElementById('setDivPeraTaxPct').value = s.divPeraTaxPct;
}

function saveFeeSettings() {
  if (!confirm("Are you sure you want to apply and save these new fee rates for future Buy, Sell, and Dividend transactions?")) {
    return;
  }
  const updated = {
    commissionPct: parseFloat(document.getElementById('setCommPct').value) || 0,
    vatPct: parseFloat(document.getElementById('setVatPct').value) || 0,
    clearingPct: parseFloat(document.getElementById('setClearingPct').value) || 0,
    psePct: parseFloat(document.getElementById('setPsePct').value) || 0,
    sellTaxPct: parseFloat(document.getElementById('setSellTaxPct').value) || 0,
    divRegTaxPct: parseFloat(document.getElementById('setDivRegTaxPct').value) || 0,
    divPeraTaxPct: parseFloat(document.getElementById('setDivPeraTaxPct').value) || 0
  };
  localStorage.setItem('app_fee_settings_v1', JSON.stringify(updated));
  alert("Fee settings saved! These rates will now apply to your trades and dividends.");
  if (typeof updateTradeSummary === 'function') updateTradeSummary();
}

function resetFeeSettings() {
  if (!confirm("Reset all fee rates back to default?")) return;
  localStorage.setItem('app_fee_settings_v1', JSON.stringify(DEFAULT_FEE_SETTINGS));
  loadFeeInputs();
  if (typeof updateTradeSummary === 'function') updateTradeSummary();
}

// 3. Override Fee Calculations Dynamically for Buy, Sell, and Dividends
function calculateTradeFees(tradeValue, type) {
  const s = getFeeSettings();
  const commission = tradeValue * (s.commissionPct / 100);
  const vat = commission * (s.vatPct / 100);
  const clearingFee = tradeValue * (s.clearingPct / 100);
  const pseFee = tradeValue * (s.psePct / 100);
  const salesTax = (type === 'SELL') ? (tradeValue * (s.sellTaxPct / 100)) : 0;

  return Number((commission + vat + clearingFee + pseFee + salesTax).toFixed(2));
}

function updateTradeSummary() {
  const type = (document.getElementById('tradeType').value || '').toUpperCase();
  const divGroup = document.getElementById('divAccountGroup');
  const summaryBox = document.getElementById('stockSummaryBox');
  const s = getFeeSettings();

  // Keep button labels synced with saved dividend tax settings
  const btnReg = document.getElementById('btnDivRegular');
  const btnPera = document.getElementById('btnDivPera');
  if (btnReg) btnReg.textContent = `Regular Account (${s.divRegTaxPct}%)`;
  if (btnPera) btnPera.textContent = `PERA+ Account (${s.divPeraTaxPct}%)`;

  if (summaryBox) summaryBox.style.display = 'block';
  if (divGroup) divGroup.style.display = (type === 'DIV') ? 'block' : 'none';

  const price = parseFloat(document.getElementById('tradePrice').value) || 0;
  const qty = parseFloat(document.getElementById('tradeQty').value) || 0;
  const gross = Number((price * qty).toFixed(2));

  let fees = 0;
  let total = 0;

  if (type === 'DIV') {
    const accType = document.getElementById('divAccountType').value || 'REGULAR';
    const taxPct = (accType === 'REGULAR') ? s.divRegTaxPct : s.divPeraTaxPct;
    fees = Number((gross * (taxPct / 100)).toFixed(2));
    total = Number((gross - fees).toFixed(2));

    document.getElementById('calcLabelGross').textContent = 'Gross Dividends';
    document.getElementById('calcLabelFees').textContent = `Fees (${taxPct}%)`;
    document.getElementById('calcLabelTotal').textContent = 'Total Net Dividend';
  } else {
    fees = (type === 'BUY' || type === 'SELL') ? calculateTradeFees(gross, type) : 0;
    total = Number((gross + fees).toFixed(2));

    document.getElementById('calcLabelGross').textContent = 'Trade Value';
    document.getElementById('calcLabelFees').textContent = 'Fees';
    document.getElementById('calcLabelTotal').textContent = 'Total Price';
  }

  document.getElementById('calcTradeValue').textContent = formatMoney(gross, "PHP");
  document.getElementById('calcFees').textContent = formatMoney(fees, "PHP");
  document.getElementById('calcTotalPrice').textContent = formatMoney(total, "PHP");
}

// 4. Reset All App Data Functions
function toggleResetPanel() {
  const panel = document.getElementById('resetDataPanel');
  const arrow = document.getElementById('resetPanelArrow');
  const isHidden = panel.style.display === 'none';
  panel.style.display = isHidden ? 'block' : 'none';
  arrow.textContent = isHidden ? '▲' : '▼';
}

function executeFullAppReset() {
  const firstConfirm = confirm(
    "⚠️ WARNING: This will permanently delete ALL your wallets, stocks, cards/debts, expenses, and transaction history.\n\nAre you sure you want to start from zero?"
  );
  if (!firstConfirm) return;

  // 1. Clear all global arrays & variables in memory so nothing is left
  if (typeof wallets !== 'undefined') wallets.length = 0;
  if (typeof accounts !== 'undefined') accounts.length = 0;
  if (typeof stocks !== 'undefined') stocks.length = 0;
  if (typeof savedStocks !== 'undefined') savedStocks.length = 0;
  if (typeof cards !== 'undefined') cards.length = 0;
  if (typeof debts !== 'undefined') debts.length = 0;
  if (typeof expenses !== 'undefined') expenses.length = 0;
  if (typeof history !== 'undefined') history.length = 0;
  if (typeof transactions !== 'undefined') transactions.length = 0;
  if (typeof txHistory !== 'undefined') txHistory.length = 0;
  if (typeof stockSnapshots !== 'undefined') stockSnapshots.length = 0;

  // Reset stock cash / remaining fund to 0
  if (typeof stockCash !== 'undefined') stockCash = 0;

  // 2. Call renderApp() FIRST so your main script saves the empty arrays ([])
  // This stops your app from recreating default wallets on reload!
  if (typeof renderApp === 'function') {
    renderApp();
  }

  // 3. Close Settings and alert the user
  closeSettingsScreen();
  alert("All wallets, stocks, cards, expenses, and history have been deleted. Starting fresh from zero!");
}

// 5. Backup & Restore Functions
function toggleBackupPanel() {
  const panel = document.getElementById('backupDataPanel');
  const arrow = document.getElementById('backupPanelArrow');
  const isHidden = panel.style.display === 'none';
  panel.style.display = isHidden ? 'block' : 'none';
  arrow.textContent = isHidden ? '▲' : '▼';
}

function exportAppBackup() {
  try {
    // Collect everything saved in localStorage
    const backupData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      backupData[key] = localStorage.getItem(key);
    }

    const jsonString = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    // Create a dated filename like portfolio-backup-2026-12-13.json
    const today = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-backup-${today}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (err) {
    alert("Failed to create backup file: " + err.message);
  }
}

function importAppBackup(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!confirm("⚠️ Restoring a backup will overwrite your current data on this device. Continue?")) {
    event.target.value = '';
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      if (typeof importedData !== 'object' || importedData === null) {
        throw new Error("Invalid backup file format.");
      }

      // Restore all keys into localStorage
      localStorage.clear();
      Object.keys(importedData).forEach(key => {
        localStorage.setItem(key, importedData[key]);
      });

      alert("✅ Backup restored successfully! Reloading your dashboard...");
      location.reload();
    } catch (err) {
      alert("❌ Could not restore backup. Please make sure you selected a valid .json backup file.");
    }
  };
  reader.readAsText(file);
}

