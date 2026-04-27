// Camada de Dados - Persistência
let allProducts = [
    { id:1, name:"Samsung Galaxy S24 Ultra 512GB", price:6799.90, category:"celular", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ7TlC-bdloj1E8NnF-epyQv9CCXAhhcTSwCIvrqrhQIon7dJOfXUi7L_pAoI2JHcBJWHFNlYj0MOIjeNrA6ZMZoS2MYL25XMO-F9DUAA57szTNmmoZPmJcwsjUDpMNgd4OdSyBWRg&usqp=CAc" },
    { id:2, name:"iPhone 16 Pro Max 256GB", price:8999.90, category:"celular", img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTRBgmqMOMGVAQJI6Zse9O0ElhvDpwgZrYIYAL2Lq443ss50_bWgiIq2WS3jru9nX0gtC2qEjxY5RzuYYVUp-_rWl__nYC4_GT6Ru0D_5IGgiegPkL4AR29OmvtARDAUHL9ojPamA&usqp=CAc" },
    { id:3, name:"Smart TV Samsung 65\" QLED 4K", price:4299.00, category:"eletronico", img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTCOk642SWBGTVM_cWKicN1ZPXVz2yAK6D_fKZnoxJid0fmvvM4aMIMUweAyP46Vx5u8_nHMBwFCKe5jVZo3FmF_2yKabIAK1YGtN6c65mH73QkOPyVq5NjttkeHzSb12q_U5o7tku_Rw&usqp=CAc" },
    { id:4, name:"Notebook Lenovo IdeaPad i7 16GB", price:3899.90, category:"eletronico", img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSPy1VbQM69wZtZyFDCCFM8qh6L7ZDiT2XwJyvtx7gv78GFCaQwxtbz47vkI1OSq2KlOt6KVlxXz_IoZg9j2Pz_yaGXnNSPhjEnN8uMc5mgEAM1hnVkeVp208H25jEBEV8PWI6jNstSX2s&usqp=CAc" },
    { id:5, name:"AirPods Max Apple", price:3299.90, category:"eletronico", img:"https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQYdj2cQbnasbXunU3TZLZB-ZRtfEbENC1X-UoTPUAPNvNoMPBDuMqO8nr7jGgfKBey6CPZVdZJBh1d6eEa4U3ZBUGtVEhLbTmw4Iz5OFBL0iiaHu3UP-I3JDuXfNmNbxAY8_wuVg&usqp=CAc" },
    { id:6, name:"Jaqueta Jeans Masculina", price:229.90, category:"moda", img:"https://static.zattini.com.br/produtos/jaqueta-jeans-masculina-jack/06/P7E-0010-006/P7E-0010-006_zoom1.jpg?ts=1717721294&ims=544x" },
    { id:7, name:"Tênis Adidas Ultraboost", price:799.90, category:"moda", img:"https://static.netshoes.com.br/produtos/tenis-adidas-ultraboost-5-masculino/06/FB9-8787-006/FB9-8787-006_zoom2.jpg" }, // imagem base64 estava quebrada, usei uma válida
    { id:8, name:"Sofá Retrátil 3 Lugares Couro", price:1899.90, category:"casa", img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRLZiOJaszs4AXWz6_GSgDjvWFHbcusueEiC2jm_Cgdv9x4H4hkEbPFqIBAY1eLU5xkPRgb3tYosZzD_zoDKy1ump55cEnMtlCVzcebvLk&usqp=CAc" },
    { id:9, name:"Geladeira Frost Free 410L", price:2999.90, category:"eletro", img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSRHUe95vwpSvOUs_tDf0uuFjNh_aK7q_6pxpW2O0dNSWRN2VVEQMQBsHjTzjLvKrIyiSEVyo1aEKhN5kgwnIE4xsDom29pjFW80wccyxy2nNTjZKBbg7ZgREIiK-A9RotIDb6621bO&usqp=CAc" },
    { id:10, name:"Air Fryer Philips 6.2L", price:599.90, category:"eletro", img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSk36jml1td6iy5cuEwPi6CjAJyb8sYPABDB2GY5g4WQpmNIwazzoHBe5oMwMM3KejIcnaZ87F4HR5f1dhMn74NS8uts_pWsX0kuE6jnmi0X9rmTqqP2l_Skya4DaPwfGki-Tw-gg&usqp=CAc" },
    { id:11, name:"Perfume Dior Sauvage 100ml", price:699.90, category:"beleza", img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRVkysyoa5aUhYHcudfhbudTbzIxDWvSbDLUmK1U3tEtG8d2Vk1yAQyEqsy0VScokg9hrTSZFMnaKGKXaTNk6dYPlOlCE5Q5fNam19G0-i1FZZ9h1cjvrnihSn0qT71Dm1-9kl58w&usqp=CAc" },
    { id:12, name:"Bola de Futebol Nike", price:149.90, category:"esporte", img:"https://images.tcdn.com.br/img/img_prod/1233679/bola_de_futebol_pitch_branco_nike_9937_1_4a51da01dd029dee95e6d4902775f736.jpg" }
];

let cart = [];
let favorites = [];
let currentCategory = 'all';