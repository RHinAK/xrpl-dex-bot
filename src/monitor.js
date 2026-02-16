#!/usr/bin/env node
import { Client } from 'xrpl'

const MAINNET = 'wss://xrplcluster.com'

async function monitor() {
  console.log('🔍 XRPL DEX Monitor — Connecting...')
  const client = new Client(MAINNET)
  await client.connect()
  console.log('✅ Connected\n')

  // XRP/USD order book (Bitstamp gateway)
  const USD_ISSUER = 'rvYAfWj5gh67oV6fW32ZzP3Aw4Eubs59B'
  
  const asks = await client.request({
    command: 'book_offers',
    taker_pays: { currency: 'XRP' },
    taker_gets: { currency: 'USD', issuer: USD_ISSUER },
    limit: 5,
  })

  const bids = await client.request({
    command: 'book_offers',
    taker_pays: { currency: 'USD', issuer: USD_ISSUER },
    taker_gets: { currency: 'XRP' },
    limit: 5,
  })

  console.log('📈 XRP/USD Order Book (Bitstamp)')
  console.log('='.repeat(50))
  
  console.log('\n🔴 ASKS (Selling XRP)')
  for (const o of (asks.result.offers || []).slice(0, 5)) {
    const xrp = typeof o.TakerPays === 'string' ? parseInt(o.TakerPays) / 1e6 : parseFloat(o.TakerPays.value)
    const usd = typeof o.TakerGets === 'string' ? parseInt(o.TakerGets) / 1e6 : parseFloat(o.TakerGets.value)
    console.log(`  $${(usd/xrp).toFixed(4)} | ${xrp.toFixed(2)} XRP`)
  }

  console.log('\n🟢 BIDS (Buying XRP)')
  for (const o of (bids.result.offers || []).slice(0, 5)) {
    const usd = typeof o.TakerPays === 'string' ? parseInt(o.TakerPays) / 1e6 : parseFloat(o.TakerPays.value)
    const xrp = typeof o.TakerGets === 'string' ? parseInt(o.TakerGets) / 1e6 : parseFloat(o.TakerGets.value)
    console.log(`  $${(usd/xrp).toFixed(4)} | ${xrp.toFixed(2)} XRP`)
  }

  const info = await client.request({ command: 'server_info' })
  const ledger = info.result.info.validated_ledger
  console.log(`\n📊 Ledger #${ledger?.seq} | Fee: ${ledger?.base_fee_xrp} XRP`)

  await client.disconnect()
}

monitor().catch(console.error)
