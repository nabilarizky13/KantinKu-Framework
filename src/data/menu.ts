import { MenuItem } from "../types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m1",
    name: "Nasi Goreng Spesial",
    price: 25000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCy_AHgByT_JH7kxtr_pRraT7TTr4QW_KOqP-P5h7KLfcGhL4rKJ3UybGfg5AGd3bMe67b_m_pqhUzCRilOwcEOIXC0M1PRbwr6Zhm5WKRR8CL_NLhRNUjfG5IReftI30zwrIbxANgaYEBGCAtS-D6gd1HT23xtH2E6Ed9coHP4FHC6PN-He3PE37sSOenQdP--P_5Bhhy4N8hJ0Gkq5iITZzTYYcFDwCtPUWxT9hMidkBipqZUYWpFAe5APTM6RgQogZ1htNP5VTBQ",
    category: "populer",
    tagText: "🔥 Terlaris",
    tagBg: "bg-amber-100 text-amber-800 border border-amber-200",
    description: "Nasi goreng khas nusantara dengan telur mata sapi setengah matang, irisan timun segar, dan taburan bawang merah goreng renyah.",
    rating: 4.8,
    estimatedTime: 12
  },
  {
    id: "m2",
    name: "Mie Ayam Bakso",
    price: 18000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlt6TVTNxz7Ato8s3Lru_a630sWvTbRGTjM1xD8s_flUENJ5iSbbCwRO8wkUkvhU5pcEU6UvW4q3eVge7Fp-gAnw90dVzDBQSf4EbrdzyjdDUKuwh2SngTuj5-SRpgoHhUT5rZ-ldn6FVT2qxrw5WzydxLvuaxEJRiwbwN2DnLg3v-QlHhxWNM6-1j4vuPGTQNE_VYPyp_VYswgxAEDVvvnBVyr4QETofbSLIx9Imi93rZfFLC_q433C8kOfmGzCV_3dTf1z0qNw20",
    category: "populer",
    tagText: "✨ Favorit",
    tagBg: "bg-emerald-100 text-emerald-800 border border-emerald-200",
    description: "Mie gandum kuning kenyal dengan daging ayam gurih bumbu kecap, sawi hijau segar, bakso sapi premium, serta kuah kaldu hangat.",
    rating: 4.7,
    estimatedTime: 10
  },
  {
    id: "m3",
    name: "Soto Betawi Daging",
    price: 30000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUzXkouzy8_MlmugU-nWQYgfgPkFCxnwrH6ILBeZcHoPjRO7P5LlKR8CMsnJq0mNXxsQUov7clAYde_420ONqyAgRWsyCtx-B4EDZCPTY9Gt0kN1mQb_bM8SKLNXFVb9P1fhG_O6xQ9R_4I5tdjP35X68xQbCxKtXas6mkezWvAEQTrLUlyq3_Zk9-L5sKPiO86fuIN9OGehPcIhO1X7f6VhderHLZUwL2N3-zs_QAW3NrO9CvEO6sIayYCF2hmTB4obsIFDPkPDEA",
    category: "populer",
    tagText: "🍲 Hangat",
    tagBg: "bg-red-100 text-red-800 border border-red-200",
    description: "Soto bersantan susu gurih legendaris khas Jakarta dengan potongan daging sapi empuk, kentang, tomat, emping melinjo, dan jeruk limau.",
    rating: 4.9,
    estimatedTime: 15
  },
  {
    id: "m4",
    name: "Sate Ayam Madura",
    price: 22000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXxywRyG9snyzPX8Ztr14TmxXhif7He3r4eyHkzFi5HSVMlP-45sRmlBwaRdqSOBapedKAqd8sCvQAgtiS72chrYzErHOKCUm0Jx2AXoL9-JqVFuVIyOCbe1Cqj_FSvhQ5NbvJglSzxDUgG9Y2JzvEzIddhYDzwTrdWK_VwoqBQVcsJlCpHQ2S_8znu8e75evzWJLD_6LBq9ijDTazFRgWutyd-p1Do_iC4GAAYB5aqYWw8u36siSRp96H8lxOZsGLjwIqCBkk7Bpt",
    category: "populer",
    tagText: "🔥 Terlaris",
    tagBg: "bg-amber-100 text-amber-800 border border-amber-200",
    description: "10 tusuk sate ayam empuk panggang dengan saus kacang legit gurih khas Madura, dilengkapi taburan bawang merah renyah.",
    rating: 4.8,
    estimatedTime: 15
  },
  {
    id: "m5",
    name: "Gado-Gado Betawi",
    price: 15000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4qbyMPnGJyct3YlfFxN4UrV86MPkWFMa9Bv_JciW8wlYZ4GuQC-dXRy0jlB01vKkHpCkhhztCbIPNvc_7Ur6p6vWokSjZ8SZykE8leLF18LQjLISWGX8sNhW8yF8PhLZPOjabGHJuHiP_x-My2UuZ9eLR14oBbe2LWWcTkKD3HUOj_dE9CVVeEr_6HGpducNS1WKpS4qB0WNXdZplFFG_crD-qo2PCa98Mb2B1Ga9fqvx7nKi83fS_UAhoy_u_iTL0AFdDMdsgvyd",
    category: "sehat",
    tagText: "🥗 Sehat",
    tagBg: "bg-green-100 text-green-800 border border-green-200",
    description: "Perpaduan sayuran kukus segar (kangkung, kacang panjang, kecambah), tahu tempe goreng, telur rebus, disiram saus kacang kental legendaris.",
    rating: 4.6,
    estimatedTime: 8
  },
  {
    id: "m6",
    name: "Martabak Telur",
    price: 20000,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKIcOXcnVZ47tA3EvIQVJVgUGa3YmBrc1k7vBKQWWb6gkS-7uVosuVxi4tEHR_MV7KV1J4k2zeGhtOxk_L_HbVjZRG5pIs0IlMX_hFhCLs7snnGrEYSB4psyVC387ihY4SJs6FP6JGw5CW5F1Qeu-QJoqek5lJyNyv1oHAvDwms8K6Cowya3fzQkz8GRra3Yl6QwfRJsq33r2IRBAv6X5E20r3gHDRB3xODZFQObzE1OSWci6iMroH1soYz1xxuIRVdQwORfkuCAb4",
    category: "snack",
    tagText: "🥐 Snack",
    tagBg: "bg-purple-100 text-purple-800 border border-purple-200",
    description: "Martabak asin gurih berkulit renyah dengan isian telur bebek kocok, daging sapi cincang, dan daun bawang gurih melimpah.",
    rating: 4.7,
    estimatedTime: 10
  },
  {
    id: "m7",
    name: "Es Teh Manis Selasih",
    price: 5000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=600",
    category: "minuman",
    tagText: "🍹 Segar",
    tagBg: "bg-cyan-100 text-cyan-800 border border-cyan-200",
    description: "Seduhan teh melati tradisional dingin manis segar dengan limpahan biji selasih berkhasiat.",
    rating: 4.9,
    estimatedTime: 3
  },
  {
    id: "m8",
    name: "Es Jeruk Peras",
    price: 7000,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=600",
    category: "minuman",
    tagText: "🍊 Vitamin C",
    tagBg: "bg-orange-100 text-orange-800 border border-orange-200",
    description: "Perasan jeruk manis segar asli pilihan dengan es batu, manis alami pas pelepas dahaga.",
    rating: 4.8,
    estimatedTime: 4
  }
];

export const CATEGORIES = [
  { id: "all", label: "Semua" },
  { id: "populer", label: "Populer" },
  { id: "murmer", label: "Murmer" }, // Price <= 18000
  { id: "sehat", label: "Sehat" },
  { id: "minuman", label: "Minuman" },
  { id: "snack", label: "Snack" }
];
