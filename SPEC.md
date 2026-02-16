# XRPL DEX Trading Bot

A Node.js CLI tool that:
1. Connects to XRPL and monitors the built-in DEX
2. Tracks XRP/USD (via RLUSD or Bitstamp gateway) order book
3. Places limit orders based on configurable strategies
4. Supports grid trading (buy low, sell high in ranges)
5. Logs all trades to a JSON file
6. Shows real-time P&L

Non-custodial: user provides their own XRPL seed.
