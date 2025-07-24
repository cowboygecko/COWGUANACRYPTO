// Global trading functions for simulated trading panel
window.submitTrade = function() {
  const symbol = document.getElementById('tradeSymbol')?.value || 'NASDAQ:AAPL';
  const quantity = parseFloat(document.getElementById('quantity')?.value) || 1;
  const side = document.getElementById('side')?.value || 'BUY';
  const statusDiv = document.getElementById('tradeStatus');

  if (!symbol || quantity <= 0) {
    if (statusDiv) {
      statusDiv.innerHTML = '<div style="color: red; margin-top: 10px;">❌ Invalid trade parameters</div>';
    }
    return;
  }

  // Show pending status
  if (statusDiv) {
    statusDiv.innerHTML = '<div style="color: orange; margin-top: 10px;">🔄 Executing trade...</div>';
  }

  // Simulate trade execution
  setTimeout(() => {
    const simulatedPrice = (Math.random() * 1000 + 100).toFixed(2);
    const trade = {
      id: Date.now().toString(),
      symbol: symbol,
      side: side,
      quantity: quantity,
      price: parseFloat(simulatedPrice),
      timestamp: new Date().toLocaleString(),
      status: 'FILLED'
    };

    // Save to server
    fetch('/api/save-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        wallet: 'trading_demo',
        chain: 'simulation',
        trade: trade
      })
    }).then(response => {
      if (response.ok) {
        if (statusDiv) {
          statusDiv.innerHTML = `
            <div style="color: green; margin-top: 10px; padding: 10px; border: 1px solid #00ffa3; background: rgba(0, 255, 163, 0.1); border-radius: 4px;">
              ✅ <strong>Trade Executed!</strong><br>
              ${side} ${quantity} ${symbol} at $${simulatedPrice}<br>
              <small>Time: ${trade.timestamp}</small>
            </div>
          `;
        }
      } else {
        if (statusDiv) {
          statusDiv.innerHTML = '<div style="color: red; margin-top: 10px;">❌ Trade failed to save</div>';
        }
      }
    }).catch(error => {
      console.error('Trade submission error:', error);
      if (statusDiv) {
        statusDiv.innerHTML = '<div style="color: red; margin-top: 10px;">❌ Network error</div>';
      }
    });
  }, 1000); // 1 second delay to simulate execution time
};

// Auto-update symbol based on current selection
window.updateTradeSymbol = function(tokenName) {
  const symbolMap = {
    'SOL/USDT': 'BINANCE:SOLUSDT',
    'BTC/USDT': 'BINANCE:BTCUSDT',
    'ETH/USDT': 'BINANCE:ETHUSDT',
    'XRP/USDT': 'BINANCE:XRPUSDT',
    'DOGE/USDT': 'BINANCE:DOGEUSDT',
    'ADA/USDT': 'BINANCE:ADAUSDT',
    'Sheriff\'s Badge': 'BINANCE:BTCUSDT',
    'Cowboy Boots': 'BINANCE:ETHUSDT',
    'Golden Lasso': 'BINANCE:XRPUSDT',
    'Wild Stallion': 'BINANCE:DOGEUSDT',
    'Desert Cactus': 'BINANCE:ADAUSDT',
    'Outlaw\'s Bounty': 'BINANCE:SOLUSDT'
  };
  
  const symbol = symbolMap[tokenName] || 'NASDAQ:AAPL';
  const symbolInput = document.getElementById('tradeSymbol');
  if (symbolInput) {
    symbolInput.value = symbol;
  }
};