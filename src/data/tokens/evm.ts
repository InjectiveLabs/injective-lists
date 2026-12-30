import { symbolMeta } from './symbolMeta'
import { untaggedSymbolMeta } from './untaggedSymbolMeta'

export const devnetTokens = [
  {
    ...symbolMeta.USDC,
    address: 'erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a'
  }
]

export const testnetTokens = [
  {
    ...symbolMeta.INJ,
    symbol: 'DINJ',
    name: 'Demo INJ',
    address: 'erc20:0xe1c64DDE0A990ac2435B05DCdac869a17fE06Bd2'
  },
  {
    ...symbolMeta.USDT,
    symbol: 'DUSDT',
    name: 'Demo Tether',
    address: 'erc20:0x719fF496ddf37C56F2A958676f630f417a4084aa'
  },
  {
    ...symbolMeta.INJ,
    symbol: 'WINJ',
    name: 'Wrapped INJ',
    address: 'erc20:0x0000000088827d2d103ee2d9A6b781773AE03FfB'
  },
  {
    ...symbolMeta.USDC,
    address: 'erc20:0x0C382e685bbeeFE5d3d9C29e29E341fEE8E84C5d'
  },
  {
    ...untaggedSymbolMeta.Unknown,
    decimals: 18,
    symbol: 'erc20:0xD8F3573F6dC7bedD4C5246F2aAe90df47854A229',
    address: 'erc20:0xD8F3573F6dC7bedD4C5246F2aAe90df47854A229'
  }
]

export const mainnetTokens = [
  {
    ...symbolMeta.INJ,
    symbol: 'WINJ',
    name: 'Wrapped INJ',
    address: 'erc20:0x0000000088827d2d103ee2d9A6b781773AE03FfB'
  },
  {
    ...symbolMeta.USDC,
    address: 'erc20:0xa00C59fF5a080D2b954d0c75e46E22a0c371235a'
  },
  {
    ...symbolMeta.CULT,
    address: 'erc20:0xdEE6087768357313Bd724A28b8326D6656f2Be00'
  },
  {
    ...symbolMeta.DOJOFUN,
    address: 'erc20:0xe5970650A11F1bD3D713C55500111F5Fe090826C'
  },
  {
    ...symbolMeta.SPROUT,
    address: 'erc20:0x503f2A7bAc1E2ff2800Aa92EdB82abeF0bFA631E'
  },
  {
    ...symbolMeta.PIP,
    address: 'erc20:0x3856aB1462eF49A6cD2A861179a2f7f9f201C01A'
  },
  {
    ...symbolMeta.BALLZ,
    address: 'erc20:0x8004EE309a84dFa63500b33aE5e61B7a690a68D8'
  },
  {
    ...symbolMeta.INJIVA,
    address: 'erc20:0xc3dD627938376fFe1a0a11b1E8F9ab8B61D8ACcF'
  },
  {
    ...symbolMeta.KRW1,
    address: 'erc20:0xBEd095c1a5ddF9F9C221e1Cf24633080937bcFc7'
  }
]
