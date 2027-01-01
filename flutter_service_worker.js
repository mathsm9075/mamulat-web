'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter.js": "76f08d47ff9f5715220992f993002504",
"index.html": "b0b198402fa49b2ef6a677a27b09b985",
"/": "b0b198402fa49b2ef6a677a27b09b985",
"favicon.png": "20d977b408ef014f34f1e4dcab6a1ffe",
"pdfjs/pdf.worker.min.js": "ae711001a509aa68eadcb8c6ff01f44b",
"pdfjs/LICENSE": "2ee41112a44fe7014dce33e26468ba93",
"pdfjs/pdf.min.js": "83a5f3ccf6437e764de5c78027ae449d",
"version.json": "8fef6960a84041156fb38c8543e4d6fc",
"manifest.json": "5a16287715952031f8c150aa7a006616",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"assets/AssetManifest.json": "514aae3ffd97c6d0a7f9482cf2b476bc",
"assets/fonts/MaterialIcons-Regular.otf": "78c7bca631e0812fa489ee3b13b083fe",
"assets/AssetManifest.bin": "79a5e7438c0897b45d06b17575163e74",
"assets/FontManifest.json": "a24f8c2a706e3210159a6ff060008e06",
"assets/NOTICES": "bac3f82eb06fd61a97d51679453f5178",
"assets/assets/fonts/NotoSansArabic-600.ttf": "603b449e96b638bfb42be2e7e49c7e05",
"assets/assets/fonts/LibreBaskerville-400.ttf": "d9b20c81feab6d13ff58b9b7d5488e6d",
"assets/assets/fonts/Nastaliq-400.ttf": "c36c97a3e8b2af5538451cf550693e4a",
"assets/assets/fonts/ScheherazadeNew-400.ttf": "73ce0bfa7f87096b7ef41359f7dc01c3",
"assets/assets/fonts/OpenSans-400.ttf": "bd422c3b13258ea45e5c311e0ebe9617",
"assets/assets/fonts/Lateef-700.ttf": "73e4b59ee29a6ab20465dbd9caf8efb4",
"assets/assets/fonts/Lateef-400.ttf": "a351f584bec52c836571b04acf2964cf",
"assets/assets/fonts/NotoSansArabic-400.ttf": "49aaac8afa446f7e8b91d82da4038cf1",
"assets/assets/fonts/Inter-400.ttf": "a32ace5dba8400232b84bc017dcc38ef",
"assets/assets/fonts/Inter-700.ttf": "c59d7314123c3b770bfbbd994215805c",
"assets/assets/fonts/Nastaliq-700.ttf": "1244b1d1318d60104b1a7b7d8efe7c2e",
"assets/assets/fonts/LibreBaskerville-700.ttf": "9733f2eed3d1ee53e37eb4a57c445603",
"assets/assets/fonts/NotoSans-400.ttf": "4f84da30a6dcf13f992568d10f1cb546",
"assets/assets/fonts/NotoNaskhArabic-600.ttf": "498bd943a1b5e1902748d30344b3ea39",
"assets/assets/fonts/Sora-500.ttf": "7e9981e796cb95439c9eaeabb90c32d2",
"assets/assets/fonts/NotoNaskhArabic-500.ttf": "9ce76efc9a3b8f2f4fe5e8512a735a84",
"assets/assets/fonts/Roboto-700.ttf": "3338a205f8d26019661a2656308f8b8f",
"assets/assets/fonts/Sora-700.ttf": "70f3e46389212759a053d50d52f170a6",
"assets/assets/fonts/NotoSans-700.ttf": "c33920b676f6f25714a7f3fb19e6c7eb",
"assets/assets/fonts/Sora-600.ttf": "ac768db6178f000efbbdaa0c5fef9b66",
"assets/assets/fonts/NotoNaskhArabic-700.ttf": "8350120e29844edd6bd6a842fda55754",
"assets/assets/fonts/Gulzar-400.ttf": "e0b18d2bd5f69bd705bd71a8a6ac82c7",
"assets/assets/fonts/Lato-700.ttf": "26af1ab89ca07c82f244395a9849e150",
"assets/assets/fonts/NotoNaskhArabic-400.ttf": "d1bac535bc92b84e1b0fdefaf95d88ea",
"assets/assets/fonts/Roboto-400.ttf": "dd44e0fc642bcee526f88d872435dcbb",
"assets/assets/fonts/NotoSansArabic-700.ttf": "426c80e110cc4fa8fcec8316457bc1e4",
"assets/assets/fonts/OpenSans-700.ttf": "4d6cc5be18956d4e92272cb5b7efb0ef",
"assets/assets/fonts/Lato-400.ttf": "c5c3b9b91ff2c85ab6dcf666f5d852b0",
"assets/assets/fonts/ScheherazadeNew-700.ttf": "5c334a21e5a7e4f3c633079d997abd64",
"assets/assets/wall/asr_dome.jpg": "ad1efe7cfe9d33b2fc0eb5d835285a37",
"assets/assets/wall/ishraq_minaret.jpg": "0f500711a39b85f4d1804507edb2f0f9",
"assets/assets/wall/ishraq_umbrellas.jpg": "27234f02fa58aeebcf6cd3f5fb088573",
"assets/assets/wall/isha_inside.jpg": "b42cc1c0a4468ff21de208f2f684bacc",
"assets/assets/wall/zuhr_green_dome.jpg": "0040b1416617dec832eb63c56884a5e7",
"assets/assets/wall/isha_chandelier.jpg": "4373d1ad8b541648b0b08cda8dcd0fe4",
"assets/assets/wall/zuhr_makkah_tower.jpg": "3532366f407a17a7561dc273ce9b9a7d",
"assets/assets/wall/maghrib_golden.jpg": "1d39e6ea44721166a141a651b15e6994",
"assets/assets/wall/fajr_white_domes.jpg": "5c7a373e80762413424c45945ea39738",
"assets/assets/wall/asr_domes_lamp.jpg": "e504d556f9c82c9866349003f7567e63",
"assets/assets/wall/zuhr_courtyard.jpg": "b3705f264c1f08a5bc7afa2e86efc1f6",
"assets/assets/wall/fajr_makkah_kaaba.jpg": "7dd5a2e917cc28820cbfe0735dd7b169",
"assets/assets/malfoozat/t_chhariyan.webp": "ad8d77b1f25631ee7a99632221c9f8be",
"assets/assets/malfoozat/a3_driver.webp": "86fe3e32e04768096c28dd45ff614d86",
"assets/assets/malfoozat/h_khat.webp": "b484c9f4b9d74ccb78deb3b7a9b8d27c",
"assets/assets/malfoozat/h_baqi.webp": "778310e2162553119bd102859623c774",
"assets/assets/malfoozat/k_khankhanan.webp": "6f93b08631235c673e10d2984f85f51f",
"assets/assets/malfoozat/h_baat.webp": "2f0443795a96337d28fde7f8b8442fe5",
"assets/assets/malfoozat/n_badshah.webp": "1d5177eeba1b73be9fb0c8b9581bff51",
"assets/assets/malfoozat/m2_naqshband_kutta.webp": "2a7ee65fa73d077792f454214aaec3f8",
"assets/assets/malfoozat/k_har_niamat.webp": "93fbea44cfcb563f8cb15480170972dc",
"assets/assets/malfoozat/m2_mushtaba.webp": "1f4570a8bbc9024c929188a38090347e",
"assets/assets/malfoozat/a2_islah_nafs.webp": "90a1e4fa0036e4b281332204485b0968",
"assets/assets/malfoozat/t_kubra.webp": "de463ca420b38bd753aa05ea30bee76b",
"assets/assets/malfoozat/b_ghora.webp": "0706614afcd58147ffb080c00a9ab694",
"assets/assets/malfoozat/a3_qurb.webp": "9824838d5e7b06f70f93f0cd75b5b386",
"assets/assets/malfoozat/a2_zikr_barkat.webp": "4a26896ce5b33881fdc24c772c245f52",
"assets/assets/malfoozat/k_khanqah.webp": "c2dec089d922602c7dcf52c0bea4bae1",
"assets/assets/malfoozat/b_sajda.webp": "153dcf2fb4679d22bc4ac023aa8c2cd7",
"assets/assets/malfoozat/k_himmat.webp": "60b78edb857159af26e030f49bb43634",
"assets/assets/malfoozat/t_waiz.webp": "4d57abe8e3ed5efdcc916ab638b9fbef",
"assets/assets/malfoozat/n_rozi.webp": "a0a7f29a06e5efeb7f0a7114b4a05048",
"assets/assets/malfoozat/n_aaj_kaam.webp": "daf4d5a84d3ac438991171f24db29de6",
"assets/assets/malfoozat/a2_hasad.webp": "b299a208714843979d583d36cef3f4f5",
"assets/assets/malfoozat/a2_barzakh.webp": "4a4ebbe315c8d64c3c80efc291d18a61",
"assets/assets/malfoozat/u_khas_namaz.webp": "66461fff2bbd1a97092f75b6e2ab8f2a",
"assets/assets/malfoozat/h_kifayat.webp": "89ea0934eb3ec847b568d2060d626e87",
"assets/assets/malfoozat/m2_darwaza.webp": "644b5536c37bc07727227eebc8a83b36",
"assets/assets/malfoozat/h_jamaat_dua.webp": "9a6cd4121ab92a03111096d15dbd794e",
"assets/assets/malfoozat/t2_qayamat.webp": "144cdfc2029fa2a7f04dec5b6c87ff21",
"assets/assets/malfoozat/a_namaz.webp": "f5bf84655e0e9f2c7a00f6ef03d69f54",
"assets/assets/malfoozat/n_auqat.webp": "febfd777b8fb68769f582c559c133c22",
"assets/assets/malfoozat/n_khalwat.webp": "a6a201464cbb8821f198493511cd4095",
"assets/assets/malfoozat/k_falooda.webp": "30bb149a48c9966747c1e740fb56b187",
"assets/assets/malfoozat/n_ghiza.webp": "6ea891f71e4c5032fac1f6a37177f039",
"assets/assets/malfoozat/a2_ittiba_shariat.webp": "46bf2666c090b2515e7810d5ab3089b7",
"assets/assets/malfoozat/h_jangal.webp": "ce540e3d0dc67e7d1184b550c20026b0",
"assets/assets/malfoozat/m_jhoot.webp": "642947c61929e41d6926b1eb48d3631b",
"assets/assets/malfoozat/a2_nuzool.webp": "75e14bba914bccb987e9e3d606269908",
"assets/assets/malfoozat/a3_etidal.webp": "b71138c3db7459c8487d7b6b6de56f54",
"assets/assets/malfoozat/t2_rumi.webp": "ba98437073eb5d3b14948e8673d10367",
"assets/assets/malfoozat/t_chapati.webp": "011bd26ebc22bcc7eb598e1b8350d5a2",
"assets/assets/malfoozat/u_maal.webp": "7c7a53e379296633cfd67c472740d819",
"assets/assets/malfoozat/t2_bank.webp": "0ef90925b670c86833d2b3144c535d68",
"assets/assets/malfoozat/a3_machhli.webp": "c0742fad590318d9213bc1d9d0649a4a",
"assets/assets/malfoozat/b_kutta.webp": "4e61656d01737daf2492201a39283be4",
"assets/assets/malfoozat/h_suitcase.webp": "b215f30bdea22d6bdc9f9af578bef307",
"assets/assets/malfoozat/a3_jauhar.webp": "66efdad285b1fb7aab14eae4d69d7e0f",
"assets/assets/malfoozat/h_zewar.webp": "d5bb77836f9431557a80846a726bd043",
"assets/assets/malfoozat/t_safa.webp": "82c9ee4030b91a2c0e19a47148b325b7",
"assets/assets/malfoozat/k_qana.webp": "8bdd3caf077ceb29e8ec9f975c55c0ba",
"assets/assets/malfoozat/n_ahmad_bishr.webp": "57f70d67f587de0e05181e786cabaff2",
"assets/assets/malfoozat/n_falak.webp": "8ce331884a3e86eb37cc7cdddeac7821",
"assets/assets/malfoozat/t2_mardan.webp": "9147995b2988760d0d9ce00770b461fe",
"assets/assets/malfoozat/t_ek_bartan.webp": "a68978199a9fd665196a8ca40becde25",
"assets/assets/malfoozat/h_charpai.webp": "89531046f65148403ea0dc0227e642d5",
"assets/assets/malfoozat/k_akhlaq.webp": "9815b6a0596ab8b5490f32b761903ebc",
"assets/assets/malfoozat/a3_ibad.webp": "4d4d6729b7f52b5fa2b85773e178b30c",
"assets/assets/malfoozat/t2_charpai.webp": "669c72916b682999fa2ea48e1a8bb5c9",
"assets/assets/malfoozat/n_pani_par.webp": "cb257c489281eedc2e53985f8589c021",
"assets/assets/malfoozat/k_asbab.webp": "b7979f9816ab51a6cda08c20b849cf03",
"assets/assets/malfoozat/k_paani.webp": "dfe88c723a776f081e695c9f972ad1c2",
"assets/assets/malfoozat/t2_junaid2.webp": "f98440517c803ca07e9fe3c072776e6b",
"assets/assets/malfoozat/b_nigrani.webp": "c01933ae3cf8490fec603285324c49b8",
"assets/assets/malfoozat/a3_tosha.webp": "f3eb80ba2c6c4819fa8ad30acad7e05f",
"assets/assets/malfoozat/b_aafiyat.webp": "53b6e3d8b116684ae71bd5e899ae2a90",
"assets/assets/malfoozat/t2_majalis.webp": "f1dcfbfcbedcc9ae1ea4cd4ce4296af4",
"assets/assets/malfoozat/m2_maqsood.webp": "edba6c272d74f0459369f74beb7de001",
"assets/assets/malfoozat/b_khana.webp": "2d00c46abb23413d0e5743771a7f09da",
"assets/assets/malfoozat/a_takabbur.webp": "b3e86ef0c18bebfa5c738a78f6377600",
"assets/assets/malfoozat/t_ata_shah.webp": "8231163eeac3cea1ffb05e0dfa3945c8",
"assets/assets/malfoozat/h_lakri.webp": "089132173ca744ce1d427fc33c568e0e",
"assets/assets/malfoozat/u_dunya.webp": "4505c59f870273768fab9603ddad48e8",
"assets/assets/malfoozat/h_aghraz.webp": "4b748be152a3af3e42b3114805f836f7",
"assets/assets/malfoozat/u_sabr.webp": "985812fa526e8c4952972b58f2a21899",
"assets/assets/malfoozat/m2_tanki.webp": "ced8e227b17cf681ee4d5f400d4afdf3",
"assets/assets/malfoozat/k_aabroo.webp": "198af34b76300946f091a5e363c8bca8",
"assets/assets/malfoozat/k_malang.webp": "f9338806755069e620e0193f2eacfa75",
"assets/assets/malfoozat/a2_shaitani_ilqa.webp": "a7860f2963281da17d03f30241b72bf4",
"assets/assets/malfoozat/n_dost.webp": "5da815e569cb97b42daea77379326d6d",
"assets/assets/malfoozat/m2_bukhar.webp": "519ae941e2e7ba8c70866eef6bb8cc19",
"assets/assets/malfoozat/h_sawal.webp": "99612488f0b8f4b058f4cc484194ada7",
"assets/assets/malfoozat/u_chaukanna.webp": "fd5d94564beab4af02dea2734148a199",
"assets/assets/malfoozat/m_sufi.webp": "b212ab2bb7facae69f84e1f67cd6d2fd",
"assets/assets/malfoozat/a2_iman_soorat.webp": "c5f9a663e4138ee52ea46a2ea3cb4b82",
"assets/assets/malfoozat/u_nadani.webp": "7a89c6302d0e85ca3ce1e441e4a41384",
"assets/assets/malfoozat/u_ghussa.webp": "1f4df61d4a1c9506d2d3bd363be1cd18",
"assets/assets/malfoozat/n_dunya_talab.webp": "503c382bc98197ba800671752a1c0b48",
"assets/assets/malfoozat/u_tawakkul2.webp": "f2289de63320822d6b6e250efe1e6251",
"assets/assets/malfoozat/b_mehman.webp": "28fe1a53635a8212af9a9a70d2a32b94",
"assets/assets/malfoozat/m2_naqshband_sher.webp": "db4106ebe5a09adf53871a1f21f369cb",
"assets/assets/malfoozat/k_kashf.webp": "b1d14690373f808a067bbac77ff13436",
"assets/assets/malfoozat/m_dua.webp": "efdb0bb1558da730329e7ffed7f92d75",
"assets/assets/malfoozat/a2_aaza_sardar.webp": "61fe7885b9859916a3930eeaabec8dfc",
"assets/assets/malfoozat/t_pankha.webp": "0dcae3f3b213af26ede6a5445d7c244f",
"assets/assets/malfoozat/t_tota.webp": "4e93770be4bd1fe58e6459a023c6e944",
"assets/assets/malfoozat/u_yaar_bad.webp": "b551dceccf9a88861edbb72d8bf1c3e4",
"assets/assets/malfoozat/k_kho_gaya.webp": "13f9b8d30f7ff786f4e3e0e52775ea07",
"assets/assets/malfoozat/u_namaz_dil.webp": "d55e7a7b4ca2be8eabbed17f929858db",
"assets/assets/malfoozat/b_makkhi.webp": "3b0eb482012685ff7686c4eeb267d0d8",
"assets/assets/malfoozat/u_shariat.webp": "b5a2e9a39d942065f8cda12ab1dd7011",
"assets/assets/malfoozat/n_tawakkul.webp": "3579ae30ed7de811c9d0480f4fba6aac",
"assets/assets/malfoozat/b_jamaat.webp": "5abaf6ab3c24d28e03df61ef5af4ce1c",
"assets/assets/malfoozat/u_ramitani.webp": "a14f6e8a99c984d95a75a8eb6c76fa2d",
"assets/assets/malfoozat/u_rashk.webp": "9e64c584f7febff575f399432f045f0f",
"assets/assets/malfoozat/a3_hamdardi.webp": "e27310771737a2b5615010fd44b2a5ec",
"assets/assets/malfoozat/t_jinn.webp": "2e8d85f2cea000f932808141cc6a24fd",
"assets/assets/malfoozat/m2_dhaage.webp": "b784acb69a951b606ef52865fc93b78e",
"assets/assets/malfoozat/t_kamzor.webp": "f57bd1cdbe4e3d3f0e15cbbd72f8a6b1",
"assets/assets/malfoozat/t_pulao.webp": "f3842a87d7fb2be3f0a9e33702c90f58",
"assets/assets/malfoozat/a3_sadaqat.webp": "84b0313d5354e9bdcf4e17b2f88f86e0",
"assets/assets/malfoozat/a2_nafs_huqooq.webp": "b8083549aa520a148424c5a9db71d6c6",
"assets/assets/malfoozat/m2_naqshband_naam.webp": "cdabd8a18ce459e2ea1b1ba5a0ca8f04",
"assets/assets/malfoozat/h_luqma.webp": "066c35497a286f4a66236d629520e709",
"assets/assets/malfoozat/a3_raza.webp": "d9c8728cecca3ca372300b9163083343",
"assets/assets/malfoozat/a3_shaakh.webp": "b7c388892c76214b815f521fc352e025",
"assets/assets/malfoozat/a3_fazilat.webp": "6b291c552796cd3e4e567db832b02b13",
"assets/assets/malfoozat/u_kharqani.webp": "55c1b87fb13fafffb7bb11dbb9ed7da9",
"assets/assets/malfoozat/a3_ikhlas.webp": "a8a3bcdd227a875112561f84460dd907",
"assets/assets/malfoozat/n_talib_khidmat.webp": "0ff1c3d00d31dbbacbb3c61e096f6716",
"assets/assets/malfoozat/a2_wali.webp": "9ff3fa690cf2463909502f246f7da941",
"assets/assets/malfoozat/n_naam.webp": "8a05f03c359a5bc85eb765f1908ce8bc",
"assets/assets/malfoozat/a_hamsaya.webp": "162c6f22fc2e2bd656fcfb8f082f5d6b",
"assets/assets/malfoozat/u_nazm.webp": "3130f359f7e8ce367279929f5d2de2c0",
"assets/assets/malfoozat/a3_sabr3.webp": "f1fa6a0b9ee22d2d37ffb066d55368fb",
"assets/assets/malfoozat/a2_wujud_khaliq.webp": "1e00038555172bb59a71d838e2f39b55",
"assets/assets/malfoozat/k_zuban.webp": "66de8853abc44206fda064ecf36a93e3",
"assets/assets/malfoozat/h_faut.webp": "43a6867e93058a51348a03ae37ff0b44",
"assets/assets/malfoozat/h_taleem.webp": "04a4a9545ecf853d495936a34c6aace7",
"assets/assets/malfoozat/b_ujb.webp": "ea5d7d8f9700b611016faed3477b8bec",
"assets/assets/malfoozat/h_saib.webp": "27bf7a838b6cf211b6f8be818e08df70",
"assets/assets/malfoozat/k_ranjeeda.webp": "50d4791de5cd40fcdb0e89e1c7dced38",
"assets/assets/malfoozat/k_paanch.webp": "14d3b751f865f4dbde2f2c185d37a0d0",
"assets/assets/malfoozat/u_waswasa.webp": "c83a36ad5e0b3ff775d61b66919762dd",
"assets/assets/malfoozat/m2_khamoshi.webp": "77852a58187ff35d80ede0cb73de589e",
"assets/assets/malfoozat/a2_shukr_nimat.webp": "060a53048fb529520db990e9358fb75f",
"assets/assets/malfoozat/b_palak.webp": "504b9f5f8ce7beb9e5f7cd21ec78b6cb",
"assets/assets/malfoozat/n_mushabahat.webp": "6e8938704aea893319b27ef63fa94706",
"assets/assets/malfoozat/t2_station.webp": "e7b75a68c647ecffd8e3c7758fe3f26c",
"assets/assets/malfoozat/n_umr.webp": "79b2738c9787926a771f54c766502934",
"assets/assets/malfoozat/h_kiraya.webp": "b90478a093a6aceafc0aa2198f6f2c63",
"assets/assets/malfoozat/m2_gaari.webp": "d5d5ba97e292f3deead20dadc7601b4f",
"assets/assets/malfoozat/k_azeem_niamat.webp": "a5cd6045d7df3a7f938379128bde923b",
"assets/assets/malfoozat/b_ism.webp": "e327484eadee0bbe80eab3bd3dfe0b7c",
"assets/assets/malfoozat/k_aks.webp": "b3588e5833bc85047f11bf7590fb3e03",
"assets/assets/malfoozat/n_adam.webp": "a0774ec121f55bccf468f58fc91da8e3",
"assets/assets/malfoozat/n_dawam_shariat.webp": "5029a96981c44d75a1a41ce8471a0ff9",
"assets/assets/malfoozat/t_chatgami.webp": "ba9d8de9235a52805819200ebd24b335",
"assets/assets/malfoozat/u_ghar.webp": "deb126e6d58e5ae90ac0ba4db98cc232",
"assets/assets/malfoozat/a_yadkard.webp": "db1ad1421f78058396b7fbb2c7efb6a1",
"assets/assets/malfoozat/m2_bahana.webp": "6637a849e70eb0577946aba0a3ebfffd",
"assets/assets/malfoozat/h_langar.webp": "18aae4ddc61860752a7856fb5df24c77",
"assets/assets/malfoozat/m2_sawab_qurb.webp": "dbcc4802c023b24a66bd59784ab72045",
"assets/assets/malfoozat/n_karamat.webp": "5ea053d4e329cc635b96d28b06278a09",
"assets/assets/malfoozat/b_billi.webp": "b039e4336742ad0d9a9a9abde3c2c09a",
"assets/assets/malfoozat/m2_khidmat.webp": "a8e169b896299b0b6297a570cc66acc9",
"assets/assets/malfoozat/b_khwab.webp": "3b1277d50b945b66e715a8990c044fbe",
"assets/assets/malfoozat/m2_maan.webp": "316ad3c09ac80b2663befb9fca55f46d",
"assets/assets/malfoozat/b_dil_yaad.webp": "4608c05ce37f91f9cb7fd52b9a94b6aa",
"assets/assets/malfoozat/a2_urooj.webp": "3352fde6e74ecacb026f709acfe541f3",
"assets/assets/malfoozat/a2_falah_darain.webp": "a65e34d80fd6c38e98ff05cbbfea9314",
"assets/assets/malfoozat/k_istighna.webp": "07dc0d2f28c8178f80390a3cbbd5f908",
"assets/assets/malfoozat/t_sarhind.webp": "a18d2fb7e5b0e1c012e0769658bad363",
"assets/assets/malfoozat/m2_asl_maqsad.webp": "513625c23d16df76af7eea17cc3cbe0d",
"assets/assets/malfoozat/k_luqma.webp": "36ae6dffa577993f56651f9ead5b3154",
"assets/assets/malfoozat/h_sandooq.webp": "855322bb7624d0130b35d41c4532ec30",
"assets/assets/malfoozat/n_bandagi.webp": "d9f5b0f2e4c120b5441399111a476bae",
"assets/assets/malfoozat/m2_faqeer.webp": "781e0bd69229a836f08148a167b752f3",
"assets/assets/malfoozat/b_mamulat.webp": "4b1caf6573406b85abd85f56f7e3e6d4",
"assets/assets/malfoozat/b_walid.webp": "acc4ad1da23c323db7f9729fe2a8935b",
"assets/assets/malfoozat/m2_namaz_lazzat.webp": "904ac50178d6c3d1a0f03e37281b1673",
"assets/assets/malfoozat/u_jurmana.webp": "39533b47fa757b319dbf851be4fa5cd1",
"assets/assets/malfoozat/a3_gharaz.webp": "dc9394e00901bf945a11cb7867436790",
"assets/assets/malfoozat/n_adab_silsila.webp": "20b8c4784b52dc7470a23ac1acc46a49",
"assets/assets/malfoozat/a2_huzoori.webp": "e1817c9fba8cb00c49358ad95cc1045a",
"assets/assets/malfoozat/h_dosti.webp": "d8031759c7601e426f1e675f77d2980b",
"assets/assets/malfoozat/u_quran.webp": "76ceeba6e2a2af8aec651513b86bddeb",
"assets/assets/malfoozat/n_khat_badshah.webp": "a133f5f3e61e6bc31d5e2141a60be496",
"assets/assets/malfoozat/a2_taqwa_darjat.webp": "ee3a13c087b08b60af2b88124bb4746b",
"assets/assets/malfoozat/a_tawakkul.webp": "6a8bc878d179883bb90930f60f6151ef",
"assets/assets/malfoozat/k_khuda_par.webp": "5601508f233d27cee53a8874dc45cda9",
"assets/assets/malfoozat/t2_chakki.webp": "6b0f5426ab94a4c19f5ca5c46a2ea025",
"assets/assets/malfoozat/b_khushu.webp": "fc2796a2a530dd0afab57c9201216eb8",
"assets/assets/malfoozat/h_bali.webp": "94982a1ef332b36536bece5eac61e40d",
"assets/assets/malfoozat/a2_taqwa_haqiqat.webp": "12779eeebc681d915c13cd8569a965f9",
"assets/assets/malfoozat/k_kaam.webp": "3b4a1654d246fcc2e7d8a4f1a3a8242d",
"assets/assets/malfoozat/a3_aaina.webp": "5ecea6660a3c2e06e88ae01ee2760c75",
"assets/assets/malfoozat/m2_namaz_pehle.webp": "e69002b7d55250dd5a7ee1ce468eb68c",
"assets/assets/malfoozat/n_jawani.webp": "8a34f6528a8d0998eb359197ccb4813e",
"assets/assets/malfoozat/u_sikandar.webp": "be427ef159e2d99f6c32fb5e6e0e3202",
"assets/assets/malfoozat/m2_murghi.webp": "990998bf4dd39f77e732a5379bdb18a9",
"assets/assets/malfoozat/n_rona.webp": "ec0bf923f57d3e4790a3216a84a6dd00",
"assets/assets/malfoozat/b_khilwat.webp": "8a437a4f519afbe42f0d8676e850e050",
"assets/assets/malfoozat/b_safar_tilawat.webp": "01d089b55a62061d1ac9ac247b4df2f5",
"assets/assets/malfoozat/h_mohabbat.webp": "1ad8e1f3d313de341a17e37b0ba9e396",
"assets/assets/malfoozat/a3_narmdili.webp": "337a790d6817d264c1818c8d8b98decf",
"assets/assets/malfoozat/n_noor.webp": "0dc6f8d2168e2e0008f46d61322c81ff",
"assets/assets/malfoozat/b_chhupana.webp": "70bee30a4f8a6256635112b13ee78e7f",
"assets/assets/malfoozat/h_itikaf.webp": "826981a85c51a380c0a1ba4906b82b0b",
"assets/assets/malfoozat/b_hafta.webp": "8f85a234f99ad46491fb358bc4820bec",
"assets/assets/malfoozat/t_joote.webp": "c73cda69f53fbc830e009f7c80de0b33",
"assets/assets/malfoozat/h_sheera.webp": "514a4a6c58d6bbbb5747f9a7622be04d",
"assets/assets/malfoozat/n_hal_ilm.webp": "dedb9fe5f8004ec90693465375371487",
"assets/assets/malfoozat/b_fursat.webp": "4962a79181d989fa9fd5f57cb87b4613",
"assets/assets/malfoozat/h_ghareeb.webp": "9ea3630706010aee42ead84c670b0eba",
"assets/assets/malfoozat/a3_saadgi.webp": "44c608de8113e91d64972d4828e4a0d2",
"assets/assets/malfoozat/u_dost.webp": "0b3857f1e01715fb79189da18e3d6b27",
"assets/assets/malfoozat/a3_maloom_nahi.webp": "ff52424f269e77f90122ec02e6b23efc",
"assets/assets/malfoozat/u_ghuroor.webp": "5ed04d7ffa9b221edb9273b6c4e5ffb6",
"assets/assets/malfoozat/t2_darwaza.webp": "361283d124de1aab1fc722ca4393cd17",
"assets/assets/malfoozat/h_hisab.webp": "2b31fdb75bdb5b5d8496e7898b599387",
"assets/assets/malfoozat/b_dayan.webp": "42f458d48e3144d69642ab3fa9ebfdbe",
"assets/assets/malfoozat/t_jhandiyan.webp": "c9bd5f7708602c2d5ff63fd6aa3974b9",
"assets/assets/malfoozat/a2_takhleeq_maqsad.webp": "e1e5f0c375cd20fd009db483ea52e952",
"assets/assets/malfoozat/n_ittiba.webp": "29eeeb2583f4879f797bacc7d67a692f",
"assets/assets/malfoozat/u_istighfar.webp": "a77ab022504f4509d2f83cb9c49c7fa2",
"assets/assets/malfoozat/t_adham.webp": "d1e9e688f071084a3f52552a8ec7f010",
"assets/assets/malfoozat/u_kulal.webp": "84b730ecfe87da136026a1142486d052",
"assets/assets/malfoozat/u_muhasaba.webp": "e73f4dc88319dca012ffb4bc8f7ecb4b",
"assets/assets/malfoozat/n_teen_log.webp": "8cd4796dac9c9e4c08c4f30ec3ddd31e",
"assets/assets/malfoozat/u_shukr2.webp": "239350e63dee61aa31542532d0bf6af6",
"assets/assets/malfoozat/u_tabeeb.webp": "91f931a8aede208759855714777ec017",
"assets/assets/malfoozat/a2_shukr_haqiqat.webp": "abf2bd6f7c186a3129ee3ca5720b878f",
"assets/assets/malfoozat/u_kashti.webp": "9078058bd6d370abb84129418864e74d",
"assets/assets/malfoozat/a3_tez.webp": "0ba2b928315ad7e224f73042f606a405",
"assets/assets/malfoozat/a2_batil_guman.webp": "acd494e1b2b193579d6c16488b736583",
"assets/assets/malfoozat/n_aslaf.webp": "c9459a96c3140172b10f26b790e0c33a",
"assets/assets/malfoozat/n_aib.webp": "9af7a44874413fbb493a79f9cd3e8072",
"assets/assets/malfoozat/u_sargoshi.webp": "39a0a941125d6cc8127faeca0a071a15",
"assets/assets/malfoozat/h_razzaq.webp": "5b9148fd6c17d49de52f9fb64a444d5c",
"assets/assets/malfoozat/m2_sitare.webp": "6613e947de5c8704fc17cb6d91adfded",
"assets/assets/malfoozat/h_faqeero.webp": "751335a94f34ad6c6e12e6346e8f17c0",
"assets/assets/malfoozat/a_maqamat.webp": "387f4e9be609afb3b9196a5161500f59",
"assets/assets/malfoozat/u_dikhawa.webp": "16fdd04326e368a9b8764b4709cdb287",
"assets/assets/malfoozat/h_ahkam.webp": "9d6044f2ae7b50d610a401b4a9746d97",
"assets/assets/malfoozat/n_dastar.webp": "28ca4f0ab0a1481716af88366bd928eb",
"assets/assets/malfoozat/n_qazi.webp": "0348120c23d9e80e16cbb70c368d7982",
"assets/assets/malfoozat/b_aqaid.webp": "f9c1a1f5555e4d85a041925a2860a244",
"assets/assets/malfoozat/n_rozgar.webp": "7aa90c365fd08a17c26dd6e610386177",
"assets/assets/malfoozat/n_walida.webp": "9e922bfc4418adebc442b57684cb1fdc",
"assets/assets/malfoozat/a3_farz.webp": "fe7399602dbe6893e5829f46057c2418",
"assets/assets/malfoozat/b_mazbooti.webp": "7c74f2ab704a107cf43dab96ee65fc9b",
"assets/assets/malfoozat/a3_khwahishat.webp": "e7d6dc2b457494c55f5bcbc113b1d08b",
"assets/assets/malfoozat/a3_aulad.webp": "89a0d7f7bd1ab512bbadc186cfea4f0a",
"assets/assets/malfoozat/t_mera_hujra.webp": "2d27151abca49f910a52ef896b0e550f",
"assets/assets/malfoozat/h_ijazat.webp": "55430324d1eef58da43568b4ece692b3",
"assets/assets/malfoozat/h_beshara.webp": "7d0e0b66d75e39002a599ef8af3d3acd",
"assets/assets/malfoozat/h_naseehat.webp": "3caf3485c8bc750bae9adb911c9be689",
"assets/assets/malfoozat/b_adab_shaikh.webp": "2453f6e688b437d426220d5ec1cf1f2b",
"assets/assets/malfoozat/m2_qatra.webp": "c69712be1e32e71cc4f9b06351a4b7d2",
"assets/assets/malfoozat/n_mazdoor.webp": "5f76fd0b3e264d399218555d8f9d533c",
"assets/assets/malfoozat/k_yaksan.webp": "62a2ac5d27e04880c0c0e8dee632ea2b",
"assets/assets/malfoozat/m2_ghulam_ali.webp": "b13f35172dd89fb56299448d8578b24a",
"assets/assets/malfoozat/h_kaithal.webp": "2f6be6a713ce1107b2c9526adbb1df92",
"assets/assets/malfoozat/u_pait.webp": "8a4b5aecc020ebe0a19fb26ae648d1b3",
"assets/assets/malfoozat/t2_teen_shart.webp": "9e571c1765dfdfb2cc8e2f56b5361530",
"assets/assets/malfoozat/n_fazl.webp": "b75ec155b812a342f90ac8de84e2a769",
"assets/assets/malfoozat/a2_talash_haq.webp": "7279c4e02470989d5470ea826f1b4b47",
"assets/assets/malfoozat/n_tangi.webp": "078c26ff85c55e074f22f52c1f3a492c",
"assets/assets/malfoozat/n_shadi.webp": "8c7e34ad1c7aa804f1a7237d907a9203",
"assets/assets/malfoozat/m2_silsila_jhoot.webp": "7e32af55741c133a2af6b4a8d099c007",
"assets/assets/malfoozat/m2_panch.webp": "ffcf624a36d2b286b7862d78c5af0566",
"assets/assets/malfoozat/a3_saadgi_f.webp": "09104be88a127f56b7367a417713aa1d",
"assets/assets/malfoozat/u_behas.webp": "d111eb44c1ceb372e93ca3a00513b0e9",
"assets/assets/malfoozat/b_darwaza2.webp": "c5e56bcb64a56ca7c457d736bc6c0d37",
"assets/assets/malfoozat/u_dosti.webp": "aa786fb1a0fbd70c3ae2be372f7d6b2e",
"assets/assets/malfoozat/a2_batini_urooj.webp": "8817e75ddb3271ca063a78539dc33d76",
"assets/assets/malfoozat/a3_intiqam.webp": "ef0a8a7797ddf08c69639a63432381df",
"assets/assets/malfoozat/t_hath_dhulana.webp": "16068052204aa656b506d7ffc0b4ea8f",
"assets/assets/malfoozat/a3_khashiyat.webp": "6a31bcc145e7a4aaf3700173931f5f2f",
"assets/assets/malfoozat/b_namaz_adab.webp": "9bcbad0e13fcb9b75322e986b54e0081",
"assets/assets/malfoozat/a3_haya.webp": "50d11f34626d87efdc1487536f9f68b9",
"assets/assets/malfoozat/k_dushman.webp": "52f7ed1300a7196da2bf6cba86cd5a02",
"assets/assets/malfoozat/u_mohabbat.webp": "927d4963413b65620687d3a61d6288e4",
"assets/assets/malfoozat/u_gheebat2.webp": "ff5645923adb3e24b3e05de77d0c8c3b",
"assets/assets/malfoozat/n_maqbool.webp": "0f283ac67ba32ad335dd17361de5efed",
"assets/assets/malfoozat/h_jagaya.webp": "7d492368d39570032b0918dc6f8f069a",
"assets/assets/malfoozat/a3_radio.webp": "3e1a9f6184afe92256c3c267ad33b120",
"assets/assets/malfoozat/h_ek_aankh.webp": "47645b0ba2b61f0b5eedc8341edd4a81",
"assets/assets/malfoozat/b_murid.webp": "2b8e055fb2e319c455f18d889aba4791",
"assets/assets/malfoozat/b_kaghaz.webp": "b3853e871658353a458d3d100f2a2dfb",
"assets/assets/malfoozat/t_tasannu.webp": "42fb1c2a2afe603c28d8bdb7b6ae0aec",
"assets/assets/malfoozat/n_sibgha.webp": "f903adc20a1a8419a223d8a3fded6025",
"assets/assets/malfoozat/b_iyadat.webp": "30b6e62aa0fed6fbb2290ac36e92c53a",
"assets/assets/malfoozat/k_ihram.webp": "ed6a336f9a9237ed0a6f066c0e6234a5",
"assets/assets/malfoozat/a3_nukta.webp": "fdec56e193e8922faf4330ee4dbc3b57",
"assets/assets/malfoozat/a3_khidmat2.webp": "01973ea462d2f8db320dce1c453077e3",
"assets/assets/malfoozat/k_umara.webp": "5daba8a29b3fcdf20cbe23288fd886b6",
"assets/assets/malfoozat/n_zahr.webp": "3243cf1f8715dbc08d6de68b71ea6a5c",
"assets/assets/malfoozat/k_sabr_bala.webp": "d51dca3f0ae42d9197d543baaf2e18ce",
"assets/assets/malfoozat/b_bala.webp": "7d5da7b556fc645c2ed5c69b1c200058",
"assets/assets/malfoozat/t_ghalti.webp": "901b96b4cd5f193659517c3ed72fb467",
"assets/assets/malfoozat/n_beta.webp": "25561534a3b02abfecc2a810633f2811",
"assets/assets/malfoozat/u_aqalmand.webp": "b32a5051690090333367420b60fa6f26",
"assets/assets/malfoozat/a3_tadbeer.webp": "7d603daf7ace68e81b562c14752e1086",
"assets/assets/malfoozat/b_talkhi.webp": "bffbb3d6cf1dace988faf0aa6618007a",
"assets/assets/malfoozat/m2_traffic.webp": "4d7f5943916548c61018ea9d92725a1f",
"assets/assets/malfoozat/a3_neend.webp": "0e5a42cf46f5e7c06bf4eb4456b1b8c4",
"assets/assets/malfoozat/n_taufeeq.webp": "4665edfbf03aa6b5443b40a4b6eeeff8",
"assets/assets/malfoozat/u_waqt2.webp": "e66c458d0ff262aded61174d429b755a",
"assets/assets/malfoozat/k_udhar.webp": "3c59216e389f5ecc06efbe57ebc2941c",
"assets/assets/malfoozat/u_niyyat.webp": "08c5b12d8de5c88fd2fbf9ab816897c6",
"assets/assets/malfoozat/a3_zuhd.webp": "b242b3c2a52365dc0f17932297f50bd3",
"assets/assets/malfoozat/t_qailula.webp": "80a60e99737bda2ec2f6c59563147dee",
"assets/assets/malfoozat/a2_ehtiram.webp": "2b39a32eb83c72feb892fa1bade64a32",
"assets/assets/malfoozat/h_dawat.webp": "556f93915fd826a597a55507e1449f76",
"assets/assets/malfoozat/h_pankha.webp": "8d0957fd23d4ee08637ba07e6dc33ab5",
"assets/assets/malfoozat/a_zabta.webp": "e96371780f00918666bac2b6cf46fad0",
"assets/assets/malfoozat/n_qiyamat.webp": "e1d475c05b93fcc254427f0d4389241f",
"assets/assets/malfoozat/a3_husool.webp": "fffe7f131c75e47591934d034003b5c3",
"assets/assets/malfoozat/m2_hawa.webp": "36deeb66608e799e751225e912345e22",
"assets/assets/malfoozat/n_takbeer.webp": "5378dbfc9d2c72073c0a7ff1456ffe46",
"assets/assets/malfoozat/h_tawakkul.webp": "3ae1879c99df2ee899eb418c69c5ba7a",
"assets/assets/malfoozat/k_zakhm.webp": "537ca86a20cc0255ef34c8b0071fad99",
"assets/assets/malfoozat/b_koyle.webp": "6e55b209a55a7ff7cdc7c2d846b075bf",
"assets/assets/malfoozat/a_zaban.webp": "7d2fe0ee50441fac0311bc3d82161652",
"assets/assets/malfoozat/k_sifarish.webp": "fef2defb90fca83e36db26a6d19a5206",
"assets/assets/malfoozat/b_khudi.webp": "3406b025e9dbc9712dcff540e5ee862e",
"assets/assets/malfoozat/a2_taqwa.webp": "47c3a7a071d4c66bd2e79f8051fd3bad",
"assets/assets/malfoozat/b_kanta.webp": "1a30576665209bf4e68217270dacbe16",
"assets/assets/malfoozat/h_bailgari.webp": "e4dcab61937f69e073a2fa9fed5fc901",
"assets/assets/malfoozat/n_aftaba.webp": "1b57ee8ee38da0641145ff2997ab0552",
"assets/assets/malfoozat/t2_talab.webp": "2803c763b7a314c72530e3fd50e1c3fd",
"assets/assets/malfoozat/u_kanjoosi.webp": "3b847378f71937625519fe3918a25ab2",
"assets/assets/malfoozat/a3_husn.webp": "00dbb969b54ba2227fe686e702c4817f",
"assets/assets/malfoozat/b_siyahi.webp": "13ded3c2ad0c24911b828111bf3a210e",
"assets/assets/malfoozat/h_qorma.webp": "044eb4508f0060597575326ff4cce0ca",
"assets/assets/malfoozat/n_silarehmi.webp": "4895110c787b454def2b8cb6e4187ccf",
"assets/assets/malfoozat/k_tuhmat.webp": "c22edf16b42411e80c5a5f1ab8b44290",
"assets/assets/malfoozat/k_wudu.webp": "e7ad494eed029a1e19e121d5f18fe6a3",
"assets/assets/malfoozat/t_junaid.webp": "371bfba35ce98920ef8ce1138b2de4b1",
"assets/assets/malfoozat/t_paanch_ser.webp": "a9f5a3f9a90c7ebbe5f9debb35b6388e",
"assets/assets/malfoozat/h_kasrat.webp": "a4afa121459999a85817935ef5fc1b3c",
"assets/assets/malfoozat/k_zauja.webp": "d9565c685322fb64543d62e4ac77b707",
"assets/assets/malfoozat/n_izzat.webp": "3f4d2e942d8615351cc2aaa42865530d",
"assets/assets/malfoozat/h_sabir.webp": "f35e50f6ed87f48df6f6b7b354fc8d8b",
"assets/assets/malfoozat/m2_majnoon.webp": "c43b48b30cb3429dec54a4b54a236a42",
"assets/assets/malfoozat/b_ashrafi.webp": "0121ed5e40299712662f742b9446f8f4",
"assets/assets/malfoozat/n_qusoor.webp": "64ca18e13524d28fad7a1bcc7be17753",
"assets/assets/malfoozat/b_gumnam.webp": "4a4326ffc96911de2f16cda753d53c73",
"assets/assets/malfoozat/a_mohabbat.webp": "d90985a249534235ebef7dee70e4224f",
"assets/assets/malfoozat/a2_sohbat_badal.webp": "df9c8453057c541b534ffe9df6d8619a",
"assets/assets/malfoozat/u_bolna.webp": "ccffdc4707515b17ac4e21f89cd7fb3b",
"assets/assets/malfoozat/b_farsh.webp": "9c709b58ab05b14af85b4717f78c4740",
"assets/assets/malfoozat/k_libas.webp": "f8682038fd1fdb1eb7ba110324adc4ce",
"assets/assets/malfoozat/h_gandum.webp": "a4ee583c95f35ff8a372feac381d9bf1",
"assets/assets/malfoozat/k_naukri.webp": "c53cdaf97c52b809df2010055a4440a4",
"assets/assets/malfoozat/b_halal.webp": "2bd0ff2d627d065b7ebc6d5fb3d46ce1",
"assets/assets/malfoozat/t_isar.webp": "be75f9b0b56fc26758ed9858390f907c",
"assets/assets/malfoozat/b_mazdoor.webp": "213f7e462a03ddc90b5ab9d75453138b",
"assets/assets/malfoozat/m_baqi.webp": "a117df50f0257570ed69b0294b98f43a",
"assets/assets/malfoozat/h_darzi.webp": "2edfabb0a0ca08273f8ccd1cef0eeac4",
"assets/assets/malfoozat/n_akhlaq.webp": "8e920e535a0aa76c96f405beeedab76f",
"assets/assets/malfoozat/n_kitab_sunnat.webp": "ac742d2bdcd1a02fc660e10787c5460d",
"assets/assets/malfoozat/m2_nisbat.webp": "2058d02c76fb4640a484051db7916efe",
"assets/assets/malfoozat/a_halmaqam.webp": "5dd77808686046aca898cf0085cc40b7",
"assets/assets/malfoozat/u_ibrat.webp": "45c1f242be44bb1f9449f9a9a28ade70",
"assets/assets/malfoozat/b_qaidi.webp": "2595312d947eddb7db14300cd057b7ab",
"assets/assets/malfoozat/u_bayazid.webp": "6de0965453dc4844b48d05284b6a8a6e",
"assets/assets/malfoozat/t_kashmiri.webp": "25cb29046068b5c60542921f6ebfb2ce",
"assets/assets/malfoozat/u_saifuddin.webp": "1cdc72e3675823946a0166c589f6629d",
"assets/assets/malfoozat/u_ghanimat.webp": "f00515bb03c276c87b9769e32c62c5a3",
"assets/assets/malfoozat/h_adab.webp": "74507fcb116c17b47a0e81f799e02e4d",
"assets/assets/malfoozat/t_gara.webp": "eeaa78aec4b9abbeb2bec92d99cd8474",
"assets/assets/malfoozat/n_machhli.webp": "e0c1f92ceff0e7885af19b3347e1e230",
"assets/assets/malfoozat/a2_shukr_tariqa.webp": "5fd38116516ac67f653620c3ce938e18",
"assets/assets/malfoozat/b_azaar.webp": "d2e022a9e0321ec1647f63539d8d599a",
"assets/assets/malfoozat/t_mehman.webp": "9ff6b787ee7d466b3da601deba88df9d",
"assets/assets/malfoozat/u_walidain.webp": "2f029271f312c4ec505b0ef7b18f9663",
"assets/assets/malfoozat/a3_hafiza.webp": "b9ff4064ee108754d9ebc4630b8f5bb0",
"assets/assets/malfoozat/b_maghz.webp": "975a09b4c657273ec86b6136d5eabcaf",
"assets/assets/malfoozat/k_taqseem.webp": "00d07e345a2f21e1dccd87b50bbae9c4",
"assets/assets/malfoozat/h_ghussa.webp": "0741f4da11ee2c7a6fe03391cf121075",
"assets/assets/malfoozat/t_asr.webp": "0cc41ef59a9ad4617a6f8c8b0fabcb43",
"assets/assets/malfoozat/n_ek_dil.webp": "fdcbecd1f5809d6b29fb646f25d6f604",
"assets/assets/malfoozat/m2_phislan.webp": "3f89544a35f575156583cb8ce03aa658",
"assets/assets/malfoozat/a3_fani.webp": "c3b641c89c52c5fcc990d634424d1602",
"assets/assets/malfoozat/m2_bazu.webp": "a4d4505b1a8c2492aac649346b1d470d",
"assets/assets/malfoozat/m2_ittila.webp": "0f81ec511f0c8062f55ae40227ff1d7c",
"assets/assets/malfoozat/a_shukr.webp": "67d98a23b65f94d23b11c146fe184c3f",
"assets/assets/malfoozat/u_tawazu.webp": "c5ac30d53ab7de80362819541d1bc107",
"assets/assets/malfoozat/u_akhrot.webp": "800c6cccca642b79a34eca0bfe86f988",
"assets/assets/malfoozat/h_tala.webp": "10a702d7e8c1b6137ca5fb5f94544fb1",
"assets/assets/malfoozat/a3_qalb.webp": "9fbf965583aac674ae024580564ebc0f",
"assets/assets/malfoozat/u_itrana.webp": "18af8d4cd69ff1d6bdaebe48650621e9",
"assets/assets/malfoozat/a_yaddasht.webp": "e3167b00fb1ccc36febc726504bc22de",
"assets/assets/malfoozat/a2_sulook_taraqqi.webp": "132c7c8bfe740f10e20a5f02428576b9",
"assets/assets/malfoozat/m2_namaz_seekhna.webp": "d1575f15889628b6283109a1bb921e57",
"assets/assets/malfoozat/b_shariat_tabe.webp": "2ed49625772321ea37f8a610855760a8",
"assets/assets/malfoozat/n_mutalia.webp": "2801c3cde6475fc74c8dab39b9be761b",
"assets/assets/malfoozat/h_muzara.webp": "2d12c7674daa89dd6005382483b34428",
"assets/assets/malfoozat/h_raza.webp": "0ef631c27c73bcdbbc2e4ad588d4c620",
"assets/assets/malfoozat/k_marifat.webp": "2c54e83423c03b9a141048b1bd3875eb",
"assets/assets/malfoozat/h_nabeena.webp": "33040b1b984ac1a8026ef120a27391cc",
"assets/assets/malfoozat/m2_sher.webp": "74203b1e7bcbe0d95427c01a7b26b847",
"assets/assets/malfoozat/h_takhta.webp": "dff32fe2ad0b34ac3082c9221c008d4a",
"assets/assets/malfoozat/b_saadat.webp": "289b132fe32bbe1527756e322ef8c4e0",
"assets/assets/malfoozat/m2_gheebat.webp": "fbbc5dbc6437391174ae644a9139803d",
"assets/assets/malfoozat/h_kundi.webp": "26bb6ccf39741dd073406502d2c8f790",
"assets/assets/malfoozat/a3_muawza.webp": "49e77993ab9735ec68dae6dbbea49e37",
"assets/assets/malfoozat/u_chiyunti.webp": "ea0de35d78f5c158cf7c5b95eea8d96d",
"assets/assets/malfoozat/a2_muraqaba_asar.webp": "0124c92127212d02cb3c9682193d1857",
"assets/assets/malfoozat/t_ghori.webp": "d2dc0ce2d56ab69db5abb133cdf6d1a9",
"assets/assets/malfoozat/a3_zimni.webp": "f702096e5ec32178ba9c66e27b245bd2",
"assets/assets/malfoozat/k_tawakkul.webp": "7644f2c59a80e2a5af1e471c9be20211",
"assets/assets/malfoozat/h_tehsildar.webp": "0f5c6776c6b84e16720d022569f35cd7",
"assets/assets/malfoozat/a3_ibadat.webp": "38165881775ba45d62d70419373889e5",
"assets/assets/malfoozat/t_gandum.webp": "73e8f6cb04a2913ceba45e6e1371fa28",
"assets/assets/malfoozat/b_azan.webp": "55ae729a7e3b9f50bb2eff58118760d8",
"assets/assets/malfoozat/a3_narm_lehja.webp": "c17edb0cd7d5bb45b4afeb4267be9421",
"assets/assets/malfoozat/u_ahrar.webp": "bb172ce86886d84d95ec5ea3bfa013b1",
"assets/assets/malfoozat/n_shukr.webp": "3752f31459984a3b7a3e279f117c143c",
"assets/assets/malfoozat/u_zaban2.webp": "4f0bce23c007721d66f12a5ffbc67177",
"assets/assets/malfoozat/h_waqt.webp": "e35b91cf241185b5b3d083742b024e34",
"assets/assets/malfoozat/n_khidmat.webp": "4f642b3ce3023f4fdfd178d58a15fb70",
"assets/assets/malfoozat/k_pankha.webp": "c5784121025931cda93a3ea651f5c114",
"assets/assets/malfoozat/b_bala_talab.webp": "ca879c2888c282d425ce60a33c0bd64c",
"assets/assets/malfoozat/b_istiqamat.webp": "23f64d99088973eee9e08521a364ff97",
"assets/assets/malfoozat/u_tauba.webp": "3b840daa6e6c022f23606d8b2c4a78c7",
"assets/assets/malfoozat/h_taqwa.webp": "5cd9613b7ffb26ae826351003ab7a584",
"assets/assets/malfoozat/a2_kaifiyat_khatm.webp": "f91556735a70ef479be38bfc48d8c03f",
"assets/assets/malfoozat/b_qanaat.webp": "c8f70634566aa34e39438f7636c9ed36",
"assets/assets/malfoozat/b_kalima_arzu.webp": "f00d7b5d2c6f02517251fa83fd390e85",
"assets/assets/malfoozat/m2_do_finjan.webp": "3cb4b0df552aa84bc74033a714aac5fa",
"assets/assets/malfoozat/a2_qalb_insani.webp": "24a228bd794c968fafed74ab89ce89c9",
"assets/assets/malfoozat/b_jhagra.webp": "926156b34cd7d4a1dc20fe3fdfb3d452",
"assets/assets/malfoozat/k_kotwal.webp": "a1ae8ca1c7cd72b0f6e0512eed281fe5",
"assets/assets/malfoozat/u_tareeqat.webp": "4b48424d1c1fdb75a266b3221cb3bbdd",
"assets/assets/malfoozat/a3_badgumani.webp": "0f98d540c943e6b6a32124c0b173d14c",
"assets/assets/malfoozat/n_halqa.webp": "c811d6719f0051912cec267dcaf64586",
"assets/assets/malfoozat/b_ehsan.webp": "c8684662187c732cc5f0fc21054ba243",
"assets/assets/malfoozat/u_hasad2.webp": "86a3e98cc7445a45147036144a993de2",
"assets/assets/malfoozat/h_ghuroor.webp": "4f632dd2201d370df4945309294b8347",
"assets/assets/malfoozat/k_raas.webp": "10fac5bd3fb78bc1626e132cbd66d60d",
"assets/assets/malfoozat/n_kheti.webp": "14bdaa4c42238e373952f054d2f70902",
"assets/assets/malfoozat/a2_baland_himmat.webp": "f2cff8b9c130b760a3f82af344d54afa",
"assets/assets/malfoozat/h_bhir.webp": "687cc7fdfb6a1fd9d9a4c5635b5e2b0a",
"assets/assets/malfoozat/b_benuqat.webp": "fd780b35e6027f0fb0666dccb42e9a5d",
"assets/assets/malfoozat/n_istiqbal.webp": "56ee7d9c1a8ef6bb33458256f3fe1721",
"assets/assets/malfoozat/h_khajoor.webp": "ab1ff19ecba3cdebcca63455f81ec29b",
"assets/assets/malfoozat/h_zakireen.webp": "3455c2a5d126a4f66e9ad66d94cf370a",
"assets/assets/malfoozat/m_gunah.webp": "7aec1f352fd27aec4003ac524b007865",
"assets/assets/malfoozat/n_rujoo.webp": "27ca0cc1d426e3aa6b10cc4cb4b87551",
"assets/assets/malfoozat/m2_namaz_sukoon.webp": "d5b74965315305bdb6c92c16ff873ab1",
"assets/assets/malfoozat/k_gheebat.webp": "45a8603c2cae8b3b1917f94b5b9e376b",
"assets/assets/malfoozat/b_malamat.webp": "7e3d43f7ff9942d2cf0e428f9202190d",
"assets/assets/malfoozat/m_hal.webp": "45848e16bab53afa7e5e722db70a7893",
"assets/assets/malfoozat/a_ghussa.webp": "0089e1c010fa3c18c75c3fa649ffaa15",
"assets/assets/malfoozat/a2_zaat_sifat.webp": "1eeeb04e4305ab0e3ce857a9de749138",
"assets/assets/malfoozat/k_jootiyan.webp": "4c5e8cf209cf4ad1fa3c76168a1ec6a7",
"assets/assets/malfoozat/u_hal.webp": "3b483135885e20565451affc04b397f1",
"assets/assets/images/khq_dome.jpg": "aea9fa604c96222e11928e5477c9f6c9",
"assets/assets/images/khq_study.jpg": "cf88904c55beafe8f3b98359c2c17890",
"assets/assets/images/icon_art.jpg": "3cfcc96715f8ec240d2e7c97f0a9452b",
"assets/assets/images/khq_ceiling.jpg": "efb051ae50d966aabec923609f9c217e",
"assets/assets/images/khq_lawn.jpg": "8d7368000a3fa92d3597d2d541a3965c",
"assets/assets/images/scn_fg/bk_gate_zuhr.webp": "c7202f466a05fb126febf922857d516e",
"assets/assets/images/scn_fg/bk_pool_sky_zuhr.webp": "5d948719216e6aa545b89626a32ccdc8",
"assets/assets/images/scn_fg/sir_isha.webp": "b2aa7495ae4b3ce2e0b57c9b44a0fe09",
"assets/assets/images/scn_fg/bk_court_asr.webp": "22e93e2affc1cb3cdf0bfd611e04ba84",
"assets/assets/images/scn_fg/gj_asr.webp": "8502f7e416a2ac47f41c11e45e664ae8",
"assets/assets/images/scn_fg/sir_fajr.webp": "45396abd6e35e5b0911f31114a400d13",
"assets/assets/images/scn_fg/bk_pool_sky_fajr.webp": "b933b0c1991bb7179a0b432f3b4dd3e2",
"assets/assets/images/scn_fg/bk_gate_isha.webp": "6bfc748c0754c2eb593cb3a3dd574eaf",
"assets/assets/images/scn_fg/bk_gate_asr.webp": "9ae1eec7b8a40a1af08aa12db74a44eb",
"assets/assets/images/scn_fg/gj_maghrib.webp": "8d4e78ee57ba82f427b6c2173eb1cbe5",
"assets/assets/images/scn_fg/own_zuhr.webp": "38b2b1ec5a6568e63e939503110afbdf",
"assets/assets/images/scn_fg/own_asr.webp": "4e50d91c9ed069cb43d9f87b426114e0",
"assets/assets/images/scn_fg/gj_ishraq.webp": "7e6f2a9da0da26fd36c313a2147287b9",
"assets/assets/images/scn_fg/gj_zuhr.webp": "d3351f33ec0267c1c312cb35160d1a67",
"assets/assets/images/scn_fg/gj2_fajr.webp": "8cc663d15ed9a9cbb52fdf96a7b9d400",
"assets/assets/images/scn_fg/bk_pool_sky_maghrib.webp": "6642012584a36611c803676493959c14",
"assets/assets/images/scn_fg/bk_pool_isha.webp": "73c4789a434b3fc1b6fe9cc021f63a08",
"assets/assets/images/scn_fg/bk_court_maghrib.webp": "99d75a94e8f40d38709b4ea0a07f1301",
"assets/assets/images/scn_fg/sir_ishraq.webp": "588e6517cd63f493edfff0373a62b96f",
"assets/assets/images/scn_fg/gj2_isha.webp": "4ddc79a734747a225515b292c25637ee",
"assets/assets/images/scn_fg/bk_pool_ishraq.webp": "565cd63873e84421ce74621dcd065bf2",
"assets/assets/images/scn_fg/bk_gate_ishraq.webp": "09a6f00748ea9b20d34ba2c34440d9cf",
"assets/assets/images/scn_fg/gj2_zuhr.webp": "6fbaa4479d09c5e3bdb36d76a6e88296",
"assets/assets/images/scn_fg/sir_zuhr.webp": "513a0f28c0c4e1292cfa8e076ddf4339",
"assets/assets/images/scn_fg/bk_pool_sky_ishraq.webp": "3fd8b729433732337d3a881d404b0ee4",
"assets/assets/images/scn_fg/bk_pool_maghrib.webp": "e6ebb71b837fc83b56286c8563e8e3ef",
"assets/assets/images/scn_fg/gj2_asr.webp": "8589a6690230f1b62feda1d8c3f4a80f",
"assets/assets/images/scn_fg/bk_court_isha.webp": "865de1a5502e0e6136fa7ff4ffd04919",
"assets/assets/images/scn_fg/bk_pool_sky_isha.webp": "574178e83c5e1804735d2ea1276b23b7",
"assets/assets/images/scn_fg/gj_fajr.webp": "90af81236259819b0b48bab45f978c61",
"assets/assets/images/scn_fg/bk_pool_asr.webp": "4532ada61ae1182b0ce56e7eceb96aee",
"assets/assets/images/scn_fg/bk_court_fajr.webp": "5e74eb67a1e1e8f7ab52698fc1cc6794",
"assets/assets/images/scn_fg/own_night_lit.webp": "1c0b0984a435db79d1d44fed63e84133",
"assets/assets/images/scn_fg/bk_gate_fajr.webp": "f9474d131ec5616bc957b94be8836e03",
"assets/assets/images/scn_fg/own_night.webp": "07ecfe420d0b7b42a4b6d215ad42fa91",
"assets/assets/images/scn_fg/sir_asr.webp": "97f7757bd128957626497161915c3916",
"assets/assets/images/scn_fg/bk_pool_sky_asr.webp": "c6997e63cbc166dc63a02a68ceea1c84",
"assets/assets/images/scn_fg/gj2_ishraq.webp": "60efa7c0be8c871595ebb6e7101c9f76",
"assets/assets/images/scn_fg/own_maghrib.webp": "578bab7f837081db15f2cd66c562885e",
"assets/assets/images/scn_fg/bk_gate_maghrib.webp": "61052f5569e6a2112fc7be8a12cd7dfb",
"assets/assets/images/scn_fg/gj2_maghrib.webp": "54bc3b619af143a48a25d69b9537e779",
"assets/assets/images/scn_fg/bk_court_zuhr.webp": "bbeed93f76e19590dd3ff97187e185bf",
"assets/assets/images/scn_fg/own_fajr.webp": "a82a6a726654a04ed84f9781d770e134",
"assets/assets/images/scn_fg/gj_isha.webp": "a664bf46e166eb98e4d082cb0e189048",
"assets/assets/images/scn_fg/bk_court_ishraq.webp": "1eb02f0e5085e492b8c3a951f3b36abd",
"assets/assets/images/scn_fg/bk_pool_zuhr.webp": "67abf89172676c3a41d752fd7e779d51",
"assets/assets/images/scn_fg/bk_pool_fajr.webp": "f3b152e7944ed7e2de6882990bc8ad33",
"assets/assets/images/scn_fg/own_ishraq.webp": "65af2eec20af0a0b06db5723c2943e3c",
"assets/assets/images/scn_fg/sir_maghrib.webp": "decc2ee087d120e46865b4cf8fc0fab7",
"assets/assets/images/khq_majlis.jpg": "2bb41bb4ad0f62dd6c9dca40d90a5123",
"assets/assets/images/nat_fajr.jpg": "3f085587df689d2a55b404317a48fef1",
"assets/assets/images/nat_qadr.jpg": "dfc703a2e33f8a8803148f6f88d7754a",
"assets/assets/images/wall_mughal.jpg": "4a03eb634678535919c7df7b164abc88",
"assets/assets/images/wall_siyah.jpg": "7a2cd27517733d7b9902dfaccfbbf18d",
"assets/assets/images/nat_siyah.jpg": "2057d955ed4d852b82ee7ab0ce842713",
"assets/assets/images/khq_day.jpg": "36ec4948f3c9c1edb97f4d4e6a359e8f",
"assets/assets/images/nat_sahra.jpg": "32ebdc90f1b55e3d90789e700b0973e8",
"assets/assets/images/nat_kashi.jpg": "2d73e644834fd708d1a34491fb66fea2",
"assets/assets/images/khq_rosette.jpg": "469edeef2b58340e3f3031d649667f73",
"assets/assets/images/khq_domes.jpg": "4bf2e0a9df6035c516279488fe73e00c",
"assets/assets/images/khq_hall.jpg": "0e09e3a90e50d64a0d003f5026194ff3",
"assets/assets/images/wall_sahra.jpg": "f149ee9d1c52e71aa37d549f9fb60f2e",
"assets/assets/images/wall_fajr.jpg": "28aeeb238de28d2c5d22d886e64ac948",
"assets/assets/images/khq_domes_night_lit.jpg": "b67339e8ef506d6a8bfa2f0ed18a3911",
"assets/assets/images/wall_qadr.jpg": "5776c2e8c15e0e7775946d82b456abea",
"assets/assets/images/khq_domes_fg.webp": "b5085adfe01d10a685a95425f60422f6",
"assets/assets/images/wall_kashi.jpg": "564e18a311695c857aaa7f4ca1c0261b",
"assets/assets/images/khq_garden.jpg": "9d66b34ebdd13456cf4fd8c45185f613",
"assets/assets/images/khq_domes_night.jpg": "a5a86fc553b0a51affe8a7c37dfc9938",
"assets/assets/images/scn/own_zuhr.jpg": "10e4919f5259c045427824c74e666835",
"assets/assets/images/scn/bk_court_isha.jpg": "a5f4840b7e7d16b0f3b459323e973b89",
"assets/assets/images/scn/gj_zuhr.jpg": "41c66e699bdef21aeeb19653e101b993",
"assets/assets/images/scn/sir_fajr.jpg": "7e69c49b97cc6a7a604af3a546e3fe89",
"assets/assets/images/scn/bk_court_maghrib.jpg": "c0dff788fb9ebf16d376d69173932584",
"assets/assets/images/scn/bk_gate_ishraq.jpg": "59717eb071dbb81d9872b63ba4c79a05",
"assets/assets/images/scn/gj_isha.jpg": "64df2e542c041d09ac4d9ec9614efa54",
"assets/assets/images/scn/own_asr.jpg": "83a749566086dfb65c75b49887ea310f",
"assets/assets/images/scn/bk_gate_zuhr.jpg": "d595ec0117079c96d870e450f5cb44fc",
"assets/assets/images/scn/bk_pool_asr.jpg": "2322718ed2340ade26610e10e072e85d",
"assets/assets/images/scn/gj2_maghrib.jpg": "f97db43a3569aa2391e881663a7403dc",
"assets/assets/images/scn/bk_gate_maghrib.jpg": "fa706c51b1a09567323fc317055a34f9",
"assets/assets/images/scn/bk_pool_ishraq.jpg": "02d8cffa66999e61de3a0400c9e163bf",
"assets/assets/images/scn/gj_ishraq.jpg": "b89f3eaf676da10043ec9406e1a02fbb",
"assets/assets/images/scn/gj2_zuhr.jpg": "241f8812df308e13858cd58d5e858d5e",
"assets/assets/images/scn/bk_pool_isha.jpg": "4abcf17fd03f75685598bf33cef63a95",
"assets/assets/images/scn/gj_asr.jpg": "a4791624599ca5370e5e6db3b5007e84",
"assets/assets/images/scn/gj_fajr.jpg": "3db56fb479d16f16b287a986a89e6158",
"assets/assets/images/scn/sir_isha.jpg": "4be347ea9a7c175c33b8f9b3aee85f61",
"assets/assets/images/scn/bk_gate_isha.jpg": "f11dfc63bff60f2a15e4f0d2f91585d8",
"assets/assets/images/scn/bk_pool_maghrib.jpg": "1d57d71a084cb4964558c4687cde8077",
"assets/assets/images/scn/sir_zuhr.jpg": "e6dddb0f080581ffb951b201dcb5e814",
"assets/assets/images/scn/own_fajr.jpg": "c9e2f202481f57a4df22e10b66fd98b4",
"assets/assets/images/scn/gj2_ishraq.jpg": "d50f69ae4f93e876d1af9193e0aa8424",
"assets/assets/images/scn/gj2_asr.jpg": "e4b8ad5236ba40032d3f417030de03f5",
"assets/assets/images/scn/gj2_fajr.jpg": "f426477a9189db7b6a67cf12d78b0a8d",
"assets/assets/images/scn/own_ishraq.jpg": "804a8f6245837499a6bd4149024ed90f",
"assets/assets/images/scn/bk_court_fajr.jpg": "51b4a75da8afac9781ed29f75948f21a",
"assets/assets/images/scn/bk_pool_fajr.jpg": "0a072c44f8d8cacddd4a8daee1d207b0",
"assets/assets/images/scn/gj2_isha.jpg": "a0c1cd23378fe9773e128daef27fbebe",
"assets/assets/images/scn/sir_asr.jpg": "da10a099395618f368547e575297860a",
"assets/assets/images/scn/bk_gate_asr.jpg": "8cc4d0e9d3d1f44d417e256597b14133",
"assets/assets/images/scn/bk_court_ishraq.jpg": "3913aadafab22dd5ebe39b4dbe100765",
"assets/assets/images/scn/bk_gate_fajr.jpg": "e3dffd012c6d83b3e87bb9fdb8083c55",
"assets/assets/images/scn/bk_court_asr.jpg": "ad129aaceaa48e919e70d13768bcc9f5",
"assets/assets/images/scn/own_maghrib.jpg": "fd24953040822668404d17a92fd6da7c",
"assets/assets/images/scn/bk_court_zuhr.jpg": "aedab160b4a51b1232831c0f18100a32",
"assets/assets/images/scn/sir_ishraq.jpg": "a9bde07bc057e7f3a12541c12f3107c0",
"assets/assets/images/scn/gj_maghrib.jpg": "3851a61354b3dbb2b55d08f97b96719d",
"assets/assets/images/scn/sir_maghrib.jpg": "93bb5e16971eafc1388f9996998d0b4f",
"assets/assets/images/scn/bk_pool_zuhr.jpg": "7f2e22e15ad32e6a63ea40cf30b0eae3",
"assets/assets/images/khq_clouds.webp": "93ecb64b2db935187dba2c1ccadcf607",
"assets/assets/images/khq_sunset.jpg": "4e5d76cafe6389cbf27d6694f60fa20f",
"assets/assets/images/nat_mughal.jpg": "3bf741d300e934da5a236fd3026f2446",
"assets/assets/data/mamulat_books.json": "3d42fa92ee05a6de735799764f17968a",
"assets/assets/data/sunnah.json": "76db88b6a447a8605e5b86ff671c56bd",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin.json": "eff69f366234aada5b6e1410b41857d4",
"flutter_bootstrap.js": "efbf2a4a41c6997dda1be9c10d7cfb6f",
"main.dart.js": "f6859741caad4317e878020ec27095d9",
"icons/Icon-512.png": "0b71f7e0d46be208a54f6f69aab6a850",
"icons/Icon-192.png": "5d9a8e13596764cbb2d372b5c53d1d08",
"icons/Icon-maskable-512.png": "2f357cd9b59270eff299408ebe42df90",
"icons/apple-touch-icon.png": "0ffdc6c134c8737ae71f019662de56dd",
"icons/Icon-maskable-192.png": "6fae731019181455975b6fec8bdeb103"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
