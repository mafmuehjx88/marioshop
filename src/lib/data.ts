
import type { Game, Product, PlaceholderImage } from './types';

export const games: Game[] = [
  { id: 'mlbb', name: 'MLBB', image: 'https://i.ibb.co/R47v6TDX/8255033248d018b6c5f3d460b2deec16.jpg', bannerImage: 'https://i.ibb.co/NnNMr8gq/New-Project-85-E9-F449-A.png', needsServerId: true, needsUserIdentifier: true, userIdentifierLabel: 'User ID' },
  { id: 'pubg', name: 'PUBG', image: 'https://i.ibb.co/PsSM1JKc/new3589-516a74d6d701c86c007f668d7cf2891a.jpg', bannerImage: 'https://i.ibb.co/7NGpPr48/7ae05f485fd0725143225238a2ef1cc2.jpg', needsServerId: false, needsUserIdentifier: true, userIdentifierLabel: 'Player ID' },
  { id: 'hok', name: 'HOK', image: 'https://i.ibb.co/5hhj4bcP/01-JZ3-M7-A0-RHE0-XQTQKQX1-FXRJ5.jpg', bannerImage: 'https://i.ibb.co/k3yT8y4/HOK-Banner.jpg', needsServerId: false, needsUserIdentifier: true, userIdentifierLabel: 'Player ID' },
  { id: 'telegram', name: 'Telegram', image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg', bannerImage: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg', needsServerId: false, needsUserIdentifier: true, userIdentifierLabel: 'Telegram Link' },
  { id: 'tiktok', name: 'Tiktok', image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png', bannerImage: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png', needsServerId: false, needsUserIdentifier: true, userIdentifierLabel: 'Account/Post Link' },
  { id: 'mlbb-malaysia', name: 'MLBB Malaysia', image: 'https://i.ibb.co/zT3MJ1xb/01-JZ3-QCY00-XXN12-Z5-T9-P0-QSEJ0.jpg', bannerImage: 'https://i.ibb.co/NnNMr8gq/New-Project-85-E9-F449-A.png', needsServerId: true, needsUserIdentifier: true, userIdentifierLabel: 'User ID' },
  { id: 'mlbb-sg', name: 'MLBB SG', image: 'https://i.ibb.co/KPc6yJY/01-JZ3-QFBG0-ZYQ4-T0-F61-VS2-D2-WK.jpg', bannerImage: 'https://i.ibb.co/NnNMr8gq/New-Project-85-E9-F449-A.png', needsServerId: true, needsUserIdentifier: true, userIdentifierLabel: 'User ID' },
  { id: 'mlbb-php', name: 'MLBB Php', image: 'https://i.ibb.co/ZR4Z4qGq/01-JZ3-QE453-Z9-R7-YW4-Y2-M8-SGZJF.jpg', bannerImage: 'https://i.ibb.co/NnNMr8gq/New-Project-85-E9-F449-A.png', needsServerId: true, needsUserIdentifier: true, userIdentifierLabel: 'User ID' },
  { id: 'magic-chess', name: 'Magic Chess', image: 'https://i.ibb.co/DD00dL2p/01-JZ3-M8-W0-H1-SCZH8-DNM08-CMVBH.jpg', bannerImage: 'https://i.ibb.co/NnNMr8gq/New-Project-85-E9-F449-A.png', needsServerId: true, needsUserIdentifier: true, userIdentifierLabel: 'User ID' },
  { id: 'blood-strike', name: 'Blood Strike', image: 'https://i.ibb.co/gFtCWwsF/01-JZ3-KV10-C5-EZ5-BN4-JMTFEYXKV.jpg', bannerImage: 'https://i.ibb.co/L8T9Cns/blood-strike.jpg', needsServerId: false, needsUserIdentifier: true, userIdentifierLabel: 'Player ID' },
];

export const products: Product[] = [
  // Mobile Legends - New Data based on user request
  { id: 'twilight-pass', gameId: 'mlbb', name: 'Twilight Pass', category: 'pass', price: 32027, vipPrice: 32027, image: 'https://i.ibb.co/spGS17Wr/1760695899008.jpg' },
  { id: 'weekly-pass', gameId: 'mlbb', name: 'Weekly Pass', category: 'pass', price: 6100, vipPrice: 6100, image: 'https://i.ibb.co/wZypZFHg/e406adc7efb93d2994b8bfd30b0f25f0.jpg' },
  
  // Double Diamonds
  { id: '2x-50', gameId: 'mlbb', name: '50 (2x50) 💎', category: '2x', price: 3200, vipPrice: 3200, image: 'https://i.ibb.co/r2GCkBSt/1760334222477-bdd28040-0bd9-4dff-b748-ed7b1a0aecdd.png' },
  { id: '2x-150', gameId: 'mlbb', name: '150 (2x150) 💎', category: '2x', price: 9600, vipPrice: 9600, image: 'https://i.ibb.co/SXmLqPqp/1760334222447-c62c5300-1e1f-4f91-90f4-d677eeb054db.png' },
  { id: '2x-250', gameId: 'mlbb', name: '250 (2x250) 💎', category: '2x', price: 16000, vipPrice: 16000, image: 'https://i.ibb.co/GfBnfkwr/1760334222388-daa6d2f0-0249-4fa5-bb28-5ce48267c1d8.png' },
  { id: '2x-500', gameId: 'mlbb', name: '500 (2x500) 💎', category: '2x', price: 32000, vipPrice: 32000, image: 'https://i.ibb.co/GfBnfkwr/1760334222388-daa6d2f0-0249-4fa5-bb28-5ce48267c1d8.png' },

  // Normal Diamonds - Updated 
  { id: 'dm-86', gameId: 'mlbb', name: '86 💎', category: 'diamonds', price: 4850, vipPrice: 4850, image: 'https://i.ibb.co/GQfMfDhZ/1760335245898-e3d40beb-2e0d-473c-b9ff-be6c797666db.png' },
  { id: 'dm-172', gameId: 'mlbb', name: '172 💎', category: 'diamonds', price: 9700, vipPrice: 9700, image: 'https://i.ibb.co/GQfMfDhZ/1760335245898-e3d40beb-2e0d-473c-b9ff-be6c797666db.png' },
  { id: 'dm-257', gameId: 'mlbb', name: '257 💎', category: 'diamonds', price: 14000, vipPrice: 14000, image: 'https://i.ibb.co/GQfMfDhZ/1760335245898-e3d40beb-2e0d-473c-b9ff-be6c797666db.png' },
  { id: 'dm-344', gameId: 'mlbb', name: '344 💎', category: 'diamonds', price: 18980, vipPrice: 18980, image: 'https://i.ibb.co/8g3fNvzk/1760335245056-efd05219-8413-4d21-b8be-79d49af43c09.png' },
  { id: 'dm-429', gameId: 'mlbb', name: '429 💎', category: 'diamonds', price: 23900, vipPrice: 23900, image: 'https://i.ibb.co/8g3fNvzk/1760335245056-efd05219-8413-4d21-b8be-79d49af43c09.png' },
  { id: 'dm-514', gameId: 'mlbb', name: '514 💎', category: 'diamonds', price: 28850, vipPrice: 28850, image: 'https://i.ibb.co/nsJWJzSK/1760335244496-8ccf974b-354c-4832-a3f4-c194147570f5.png' },
  { id: 'dm-601', gameId: 'mlbb', name: '601 💎', category: 'diamonds', price: 33200, vipPrice: 33200, image: 'https://i.ibb.co/nsJWJzSK/1760335244496-8ccf974b-354c-4832-a3f4-c194147570f5.png' },
  { id: 'dm-706', gameId: 'mlbb', name: '706 💎', category: 'diamonds', price: 37500, vipPrice: 37500, image: 'https://i.ibb.co/SwpNnDqk/1760335244180-fc886416-22a7-4a63-9166-5e66419a58c4.png' },
  { id: 'dm-946', gameId: 'mlbb', name: '946 💎', category: 'diamonds', price: 52300, vipPrice: 52300, image: 'https://i.ibb.co/SwpNnDqk/1760335244180-fc886416-22a7-4a63-9166-5e66419a58c4.png' },
  { id: 'dm-1050', gameId: 'mlbb', name: '1050 💎', category: 'diamonds', price: 56813, vipPrice: 56813, image: 'https://i.ibb.co/SwpNnDqk/1760335244180-fc886416-22a7-4a63-9166-5e66419a58c4.png' },
  { id: 'dm-2100', gameId: 'mlbb', name: '2,100 💎', category: 'diamonds', price: 112000, vipPrice: 112000, image: 'https://i.ibb.co/BV24zqgV/1735899441907-5000or-More-MLBB-Diamonds.png' },
  { id: 'dm-3150', gameId: 'mlbb', name: '3,150 💎', category: 'diamonds', price: 167439, vipPrice: 167439, image: 'https://i.ibb.co/BV24zqgV/1735899441907-5000or-More-MLBB-Diamonds.png' },
  { id: 'dm-4200', gameId: 'mlbb', name: '4,200 💎', category: 'diamonds', price: 225252, vipPrice: 225252, image: 'https://i.ibb.co/BV24zqgV/1735899441907-5000or-More-MLBB-Diamonds.png' },


  // PUBG Mobile - Updated Prices with new VIP prices
  { id: 'pubg-60uc', gameId: 'pubg', name: '60 UC', category: 'UC', price: 3950, vipPrice: 3870, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-120uc', gameId: 'pubg', name: '120 UC', category: 'UC', price: 7900, vipPrice: 7740, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-180uc', gameId: 'pubg', name: '180 UC', category: 'UC', price: 11850, vipPrice: 11610, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-300uc', gameId: 'pubg', name: '300 UC', category: 'UC', price: 19750, vipPrice: 19350, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-360uc', gameId: 'pubg', name: '360 UC', category: 'UC', price: 23700, vipPrice: 23220, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-480uc', gameId: 'pubg', name: '480 UC', category: 'UC', price: 31600, vipPrice: 30960, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-660uc', gameId: 'pubg', name: '660 UC', category: 'UC', price: 40000, vipPrice: 38900, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-720uc', gameId: 'pubg', name: '720 UC', category: 'UC', price: 45000, vipPrice: 43590, image: 'https://i.ibb.co/hFxsWsVs/660-PUBG-UC.png' },
  { id: 'pubg-1800uc', gameId: 'pubg', name: '1800 UC', category: 'UC', price: 101000, vipPrice: 99500, image: 'https://i.ibb.co/8DW7Hp5L/3850-PUBG-UC.png' },
  { id: 'pubg-8100uc', gameId: 'pubg', name: '8100 UC', category: 'UC', price: 399000, vipPrice: 385249, image: 'https://i.ibb.co/KjqwNXDG/8100-PUBG-UC.png' },

  // HOK - New products with new images - CORRECTED
  { id: 'hok-weekly-pass', gameId: 'hok', name: 'Weekly Pass', category: 'pass', price: 4800, vipPrice: 4700, image: 'https://i.ibb.co/N6wPd81W/01-JR7-VH6-HGQ5-D2-AAXKQHRW5-AXJ.jpg' },
  { id: 'hok-16', gameId: 'hok', name: '16 Tokens', category: 'tokens', price: 830, vipPrice: 800, image: 'https://i.ibb.co/hN6Hxv5/01-JR7-VVWA8-RDNQXEXRANPWAXQ8.jpg' },
  { id: 'hok-80', gameId: 'hok', name: '80 Tokens', category: 'tokens', price: 4150, vipPrice: 4000, image: 'https://i.ibb.co/hN6Hxv5/01-JR7-VVWA8-RDNQXEXRANPWAXQ8.jpg' },
  { id: 'hok-240', gameId: 'hok', name: '240 Tokens', category: 'tokens', price: 12450, vipPrice: 12000, image: 'https://i.ibb.co/hN6Hxv5/01-JR7-VVWA8-RDNQXEXRANPWAXQ8.jpg' },
  { id: 'hok-400', gameId: 'hok', name: '400 Tokens', category: 'tokens', price: 20750, vipPrice: 20000, image: 'https://i.ibb.co/dwpNDvjD/01-JR7-W160-FQMJ9-XWWQ21-BFVXVX.jpg' },
  { id: 'hok-560', gameId: 'hok', name: '560 Tokens', category: 'tokens', price: 29050, vipPrice: 28000, image: 'https://i.ibb.co/dwpNDvjD/01-JR7-W160-FQMJ9-XWWQ21-BFVXVX.jpg' },
  { id: 'hok-830', gameId: 'hok', name: '830 Tokens', category: 'tokens', price: 41500, vipPrice: 40000, image: 'https://i.ibb.co/dwpNDvjD/01-JR7-W160-FQMJ9-XWWQ21-BFVXVX.jpg' },
  { id: 'hok-1245', gameId: 'hok', name: '1245 Tokens', category: 'tokens', price: 62250, vipPrice: 60000, image: 'https://i.ibb.co/dwpNDvjD/01-JR7-W160-FQMJ9-XWWQ21-BFVXVX.jpg' },

  // Magic Chess
  { id: 'mc-weekly-pass', gameId: 'magic-chess', name: 'Weekly Pass', category: 'pass', price: 7750, vipPrice: 7500, image: 'https://i.ibb.co/8LdWBpHk/01-K22-J717-V63320-EJDVGKFSGFQ.png' },
  { id: 'mc-2x-50', gameId: 'magic-chess', name: '50 (2x50) 💎', category: '2x', price: 3500, vipPrice: 3400, image: 'https://i.ibb.co/JRBs11pp/01-JMMXDE5-QCF7-YVS66-FMRR1-N31.png' },
  { id: 'mc-2x-150', gameId: 'magic-chess', name: '150 (2x150) 💎', category: '2x', price: 10500, vipPrice: 10200, image: 'https://i.ibb.co/JRBs11pp/01-JMMXDE5-QCF7-YVS66-FMRR1-N31.png' },
  { id: 'mc-2x-250', gameId: 'magic-chess', name: '250 (2x250) 💎', category: '2x', price: 17500, vipPrice: 17000, image: 'https://i.ibb.co/3971fSCL/01-JMMXM7-NRGJC8-FVHKKCVWCGEP.png' },
  { id: 'mc-2x-500', gameId: 'magic-chess', name: '500 (2x500) 💎', category: '2x', price: 35000, vipPrice: 34000, image: 'https://i.ibb.co/3971fSCL/01-JMMXM7-NRGJC8-FVHKKCVWCGEP.png' },
  { id: 'mc-dm-86', gameId: 'magic-chess', name: '86 💎', category: 'diamonds', price: 4950, vipPrice: 4800, image: 'https://i.ibb.co/JRBs11pp/01-JMMXDE5-QCF7-YVS66-FMRR1-N31.png' },
  { id: 'mc-dm-172', gameId: 'magic-chess', name: '172 💎', category: 'diamonds', price: 9900, vipPrice: 9600, image: 'https://i.ibb.co/JRBs11pp/01-JMMXDE5-QCF7-YVS66-FMRR1-N31.png' },
  { id: 'mc-dm-257', gameId: 'magic-chess', name: '257 💎', category: 'diamonds', price: 14850, vipPrice: 14400, image: 'https://i.ibb.co/3971fSCL/01-JMMXM7-NRGJC8-FVHKKCVWCGEP.png' },
  { id: 'mc-dm-344', gameId: 'magic-chess', name: '344 💎', category: 'diamonds', price: 19800, vipPrice: 19200, image: 'https://i.ibb.co/3971fSCL/01-JMMXM7-NRGJC8-FVHKKCVWCGEP.png' },
  { id: 'mc-dm-516', gameId: 'magic-chess', name: '516 💎', category: 'diamonds', price: 29700, vipPrice: 28800, image: 'https://i.ibb.co/3971fSCL/01-JMMXM7-NRGJC8-FVHKKCVWCGEP.png' },
  { id: 'mc-dm-706', gameId: 'magic-chess', name: '706 💎', category: 'diamonds', price: 40000, vipPrice: 38800, image: 'https://i.ibb.co/mr3J5Hrd/01-JMMXSN2-EYJQ06730-Q7-QWEN94.png' },
  { id: 'mc-dm-1354', gameId: 'magic-chess', name: '1354 💎', category: 'diamonds', price: 76500, vipPrice: 74000, image: 'https://i.ibb.co/mr3J5Hrd/01-JMMXSN2-EYJQ06730-Q7-QWEN94.png' },
  { id: 'mc-dm-1825', gameId: 'magic-chess', name: '1825 💎', category: 'diamonds', price: 99450, vipPrice: 96500, image: 'https://i.ibb.co/mr3J5Hrd/01-JMMXSN2-EYJQ06730-Q7-QWEN94.png' },

  // Telegram
  { id: 'telegram-premium-1y', gameId: 'telegram', name: 'Premium 1 Yrs', category: 'Premium', price: 118500, vipPrice: 115000, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-premium-3m', gameId: 'telegram', name: 'Premium 3 M', category: 'Premium', price: 49000, vipPrice: 47500, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-premium-6m', gameId: 'telegram', name: 'Premium 6 M', category: 'Premium', price: 65000, vipPrice: 63000, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-boost-3m', gameId: 'telegram', name: 'Ch/Gp boost 3M', category: 'Boost', price: 2200, vipPrice: 2000, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-boost-6m', gameId: 'telegram', name: 'Ch Boost 6M', category: 'Boost', price: 2700, vipPrice: 2500, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-subs-100', gameId: 'telegram', name: 'Subscribers(100)', category: 'Subscribers', price: 1800, vipPrice: 1500, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-subs-500', gameId: 'telegram', name: 'Subscribers(500)', category: 'Subscribers', price: 6200, vipPrice: 5800, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},
  { id: 'telegram-subs-1k', gameId: 'telegram', name: 'Subscribers(1K)', category: 'Subscribers', price: 12800, vipPrice: 12000, image: 'https://i.ibb.co/fVKbf2Bw/01-JZ3-RJE7-RGAM58-RVVTY8-GVBFW.jpg'},

  // Tiktok - New Data
  { id: 'tiktok-view-1k', gameId: 'tiktok', name: 'View 1K', category: 'Views', price: 200, vipPrice: 150, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-view-5k', gameId: 'tiktok', name: 'View 5K', category: 'Views', price: 900, vipPrice: 800, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-view-10k', gameId: 'tiktok', name: 'View 10K', category: 'Views', price: 1500, vipPrice: 1300, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-view-100k', gameId: 'tiktok', name: 'View 100K', category: 'Views', price: 2500, vipPrice: 2200, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  
  { id: 'tiktok-like-100', gameId: 'tiktok', name: 'Like 100', category: 'Likes', price: 199, vipPrice: 150, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-like-500', gameId: 'tiktok', name: 'Like 500', category: 'Likes', price: 980, vipPrice: 800, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-like-1k', gameId: 'tiktok', name: 'Like 1K', category: 'Likes', price: 1470, vipPrice: 1300, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-like-3k', gameId: 'tiktok', name: 'Like 3K', category: 'Likes', price: 4300, vipPrice: 4000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-like-5k', gameId: 'tiktok', name: 'Like 5K', category: 'Likes', price: 7300, vipPrice: 7000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-like-10k', gameId: 'tiktok', name: 'Like 10K', category: 'Likes', price: 13000, vipPrice: 12500, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  
  { id: 'tiktok-followers-100', gameId: 'tiktok', name: 'Followers(100)', category: 'Followers', price: 2600, vipPrice: 2400, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-followers-500', gameId: 'tiktok', name: 'Followers(500)', category: 'Followers', price: 12500, vipPrice: 12000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-followers-1k', gameId: 'tiktok', name: 'Followers(1K)', category: 'Followers', price: 25000, vipPrice: 24000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-followers-1usd', gameId: 'tiktok', name: 'Followers(1$)', category: 'Followers', price: 6900, vipPrice: 6500, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-followers-2usd', gameId: 'tiktok', name: 'Followers(2$)', category: 'Followers', price: 13800, vipPrice: 13000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-followers-3usd', gameId: 'tiktok', name: 'Followers(3$)', category: 'Followers', price: 21500, vipPrice: 21000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  
  { id: 'tiktok-promote-1', gameId: 'tiktok', name: 'Promote View(1$)', category: 'Promote', price: 6900, vipPrice: 6500, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-promote-2', gameId: 'tiktok', name: 'Promote View(2$)', category: 'Promote', price: 13800, vipPrice: 13000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
  { id: 'tiktok-promote-3', gameId: 'tiktok', name: 'Promote View(3$)', category: 'Promote', price: 20700, vipPrice: 20000, image: 'https://i.ibb.co/R4ZNmZ0N/01-JZ3-RW989-ZE3-EXHZVG7-BVQJ8-Z.png' },
];


interface StaticImages {
  [key: string]: PlaceholderImage;
}

export const staticImages: StaticImages = {
    'banner': {
        imageUrl: `https://i.ibb.co/rGbVtRFm/IMG-20251101-154555-872.jpg`,
        description: `Banner for the app`,
        imageHint: `game collage`
    },
    'logo': {
        imageUrl: `https://i.ibb.co/0RWt8y5F/file-00000000766072068c8048cd95f60c70.png`,
        description: `Logo image`,
        imageHint: `Z logo`
    },
    'zenith-logo': {
        imageUrl: `https://i.ibb.co/0RWt8y5F/file-00000000766072068c8048cd95f60c70.png`,
        description: `Zenith Logo`,
        imageHint: `Z logo`
    },
    'default-avatar': {
        imageUrl: `https://picsum.photos/seed/default-avatar/400/400`,
        description: `Default user avatar`,
        imageHint: `abstract avatar`
    },
    'legal-banner': {
        imageUrl: `https://picsum.photos/seed/legal/400/400`,
        description: `Banner for legal links`,
        imageHint: `customer service`
    },
    'how-to-use-guide-1': {
        imageUrl: `https://i.ibb.co/YTX1wcRr/IMG-20251103-215753-033.jpg`,
        description: `Guide on how to use the app - Step 1`,
        imageHint: `app tutorial`
    },
    'how-to-use-guide-2': {
        imageUrl: `https://i.ibb.co/dKj1Nqg/how-to-use-guide-2.jpg`,
        description: `Guide on how to use the app - Step 2`,
        imageHint: `app tutorial`
    },
    'how-to-use-guide-3': {
        imageUrl: `https://i.ibb.co/PNY5d7G/how-to-use-guide-3.jpg`,
        description: `Guide on how to use the app - Step 3`,
        imageHint: `app tutorial`
    },
    'event-popup': {
        imageUrl: 'https://i.ibb.co/rKMrG7Pc/New-Project-98-9533-A07.png',
        description: 'Event popup image with new design',
        imageHint: 'game event poster'
    },
    'popup-logo': {
        imageUrl: 'https://i.ibb.co/hCKjD0s/zenith-harrai-shop-logo.png',
        description: 'AT Game Store logo for the welcome popup',
        imageHint: 'shop logo'
    },
    'category-game': {
        imageUrl: 'https://i.ibb.co/zV6jTfhj/accountl.png',
        description: 'Category image for games',
        imageHint: 'gaming controller'
    },
    'category-other': {
        imageUrl: 'https://i.ibb.co/xq7LTZMn/other-architects-logo.jpg',
        description: 'Category image for other products',
        imageHint: 'logo'
    },
    'category-news': {
        imageUrl: 'https://i.ibb.co/C3wCYFt5/1762946804394.jpg',
        description: 'Category image for game news',
        imageHint: 'gaming character'
    },
    'carousel-1': {
        imageUrl: 'https://i.ibb.co/C3Kn6Qzv/6903870af3e7cf77ba40e1333b2e87e0.jpg',
        description: 'First promotional image for carousel',
        imageHint: 'epic game battle'
    },
    'carousel-2': {
        imageUrl: 'https://i.ibb.co/w2dSrNm/8f9bf7b5118f20449f2eac93c4ba74c0.jpg',
        description: 'Second promotional image for carousel',
        imageHint: 'new game character'
    }
}
