'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"favicon.png": "20d977b408ef014f34f1e4dcab6a1ffe",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"flutter_bootstrap.js": "ff1ef3757ed449f08d69a370a1545618",
"assets/NOTICES": "bac3f82eb06fd61a97d51679453f5178",
"assets/AssetManifest.bin": "f69dfca2c0ddd52ee15cd535053782c6",
"assets/assets/images/nat_siyah.jpg": "2057d955ed4d852b82ee7ab0ce842713",
"assets/assets/images/wall_sahra.jpg": "f149ee9d1c52e71aa37d549f9fb60f2e",
"assets/assets/images/khq_clouds.webp": "93ecb64b2db935187dba2c1ccadcf607",
"assets/assets/images/khq_domes.jpg": "4bf2e0a9df6035c516279488fe73e00c",
"assets/assets/images/khq_dome.jpg": "aea9fa604c96222e11928e5477c9f6c9",
"assets/assets/images/khq_rosette.jpg": "469edeef2b58340e3f3031d649667f73",
"assets/assets/images/khq_ceiling.jpg": "efb051ae50d966aabec923609f9c217e",
"assets/assets/images/scn_fg/gj_maghrib.webp": "e49360709a2abc754a930c720b04d34d",
"assets/assets/images/scn_fg/bk_pool_fajr.webp": "f3b152e7944ed7e2de6882990bc8ad33",
"assets/assets/images/scn_fg/own_ishraq.webp": "65af2eec20af0a0b06db5723c2943e3c",
"assets/assets/images/scn_fg/gj2_zuhr.webp": "84abadefefd344c689712da27fa9e2f7",
"assets/assets/images/scn_fg/gj_fajr.webp": "6f3feab50362e24bf11e61a4928e6f6a",
"assets/assets/images/scn_fg/sir_asr.webp": "97f7757bd128957626497161915c3916",
"assets/assets/images/scn_fg/bk_court_isha.webp": "865de1a5502e0e6136fa7ff4ffd04919",
"assets/assets/images/scn_fg/own_maghrib.webp": "578bab7f837081db15f2cd66c562885e",
"assets/assets/images/scn_fg/bk_pool_asr.webp": "4532ada61ae1182b0ce56e7eceb96aee",
"assets/assets/images/scn_fg/bk_pool_isha.webp": "73c4789a434b3fc1b6fe9cc021f63a08",
"assets/assets/images/scn_fg/gj_ishraq.webp": "d8def91049e83bfcc520a5bd2ba47661",
"assets/assets/images/scn_fg/bk_gate_fajr.webp": "f9474d131ec5616bc957b94be8836e03",
"assets/assets/images/scn_fg/own_night_lit.webp": "1c0b0984a435db79d1d44fed63e84133",
"assets/assets/images/scn_fg/gj2_maghrib.webp": "e9480bf3dcc6b72c193d9ff8e0654ec7",
"assets/assets/images/scn_fg/sir_isha.webp": "b2aa7495ae4b3ce2e0b57c9b44a0fe09",
"assets/assets/images/scn_fg/bk_court_zuhr.webp": "bbeed93f76e19590dd3ff97187e185bf",
"assets/assets/images/scn_fg/gj2_ishraq.webp": "ff4e9a93d93a27dcfc79b00c7afd10e3",
"assets/assets/images/scn_fg/gj_zuhr.webp": "57045ea570f1ac10b23ebf7e3e935f8e",
"assets/assets/images/scn_fg/sir_maghrib.webp": "decc2ee087d120e46865b4cf8fc0fab7",
"assets/assets/images/scn_fg/sir_ishraq.webp": "588e6517cd63f493edfff0373a62b96f",
"assets/assets/images/scn_fg/bk_gate_ishraq.webp": "09a6f00748ea9b20d34ba2c34440d9cf",
"assets/assets/images/scn_fg/bk_pool_maghrib.webp": "e6ebb71b837fc83b56286c8563e8e3ef",
"assets/assets/images/scn_fg/bk_court_asr.webp": "22e93e2affc1cb3cdf0bfd611e04ba84",
"assets/assets/images/scn_fg/gj_isha.webp": "062025743645e2a10e43064a11adc70a",
"assets/assets/images/scn_fg/sir_zuhr.webp": "513a0f28c0c4e1292cfa8e076ddf4339",
"assets/assets/images/scn_fg/gj2_fajr.webp": "353128fd66f1d1539f63ceac7e42f2af",
"assets/assets/images/scn_fg/own_fajr.webp": "a82a6a726654a04ed84f9781d770e134",
"assets/assets/images/scn_fg/bk_court_ishraq.webp": "1eb02f0e5085e492b8c3a951f3b36abd",
"assets/assets/images/scn_fg/bk_court_fajr.webp": "5e74eb67a1e1e8f7ab52698fc1cc6794",
"assets/assets/images/scn_fg/bk_gate_asr.webp": "9ae1eec7b8a40a1af08aa12db74a44eb",
"assets/assets/images/scn_fg/bk_gate_zuhr.webp": "c7202f466a05fb126febf922857d516e",
"assets/assets/images/scn_fg/bk_pool_ishraq.webp": "565cd63873e84421ce74621dcd065bf2",
"assets/assets/images/scn_fg/own_night.webp": "07ecfe420d0b7b42a4b6d215ad42fa91",
"assets/assets/images/scn_fg/bk_pool_zuhr.webp": "67abf89172676c3a41d752fd7e779d51",
"assets/assets/images/scn_fg/bk_court_maghrib.webp": "99d75a94e8f40d38709b4ea0a07f1301",
"assets/assets/images/scn_fg/own_asr.webp": "4e50d91c9ed069cb43d9f87b426114e0",
"assets/assets/images/scn_fg/gj2_isha.webp": "19fd50114651ac01b8280aa674fa1a4e",
"assets/assets/images/scn_fg/sir_fajr.webp": "45396abd6e35e5b0911f31114a400d13",
"assets/assets/images/scn_fg/gj2_asr.webp": "0cc8300c5f0d769454f55c9f66e0df01",
"assets/assets/images/scn_fg/bk_gate_isha.webp": "6bfc748c0754c2eb593cb3a3dd574eaf",
"assets/assets/images/scn_fg/bk_gate_maghrib.webp": "61052f5569e6a2112fc7be8a12cd7dfb",
"assets/assets/images/scn_fg/own_zuhr.webp": "38b2b1ec5a6568e63e939503110afbdf",
"assets/assets/images/scn_fg/gj_asr.webp": "135c04a3451d39092e0ee70cc942990d",
"assets/assets/images/khq_garden.jpg": "9d66b34ebdd13456cf4fd8c45185f613",
"assets/assets/images/khq_domes_night_lit.jpg": "b67339e8ef506d6a8bfa2f0ed18a3911",
"assets/assets/images/nat_sahra.jpg": "32ebdc90f1b55e3d90789e700b0973e8",
"assets/assets/images/khq_lawn.jpg": "8d7368000a3fa92d3597d2d541a3965c",
"assets/assets/images/nat_qadr.jpg": "dfc703a2e33f8a8803148f6f88d7754a",
"assets/assets/images/wall_fajr.jpg": "28aeeb238de28d2c5d22d886e64ac948",
"assets/assets/images/khq_study.jpg": "cf88904c55beafe8f3b98359c2c17890",
"assets/assets/images/khq_hall.jpg": "0e09e3a90e50d64a0d003f5026194ff3",
"assets/assets/images/nat_mughal.jpg": "3bf741d300e934da5a236fd3026f2446",
"assets/assets/images/wall_siyah.jpg": "7a2cd27517733d7b9902dfaccfbbf18d",
"assets/assets/images/scn/gj_ishraq.jpg": "214b7b7f79bf7c29f8332637e2f92a3f",
"assets/assets/images/scn/sir_maghrib.jpg": "93bb5e16971eafc1388f9996998d0b4f",
"assets/assets/images/scn/bk_pool_maghrib.jpg": "1d57d71a084cb4964558c4687cde8077",
"assets/assets/images/scn/gj2_ishraq.jpg": "9d16fae4c91d31bea00d057367c57e65",
"assets/assets/images/scn/bk_gate_asr.jpg": "8cc4d0e9d3d1f44d417e256597b14133",
"assets/assets/images/scn/bk_gate_fajr.jpg": "e3dffd012c6d83b3e87bb9fdb8083c55",
"assets/assets/images/scn/bk_court_maghrib.jpg": "c0dff788fb9ebf16d376d69173932584",
"assets/assets/images/scn/sir_fajr.jpg": "7e69c49b97cc6a7a604af3a546e3fe89",
"assets/assets/images/scn/bk_gate_zuhr.jpg": "d595ec0117079c96d870e450f5cb44fc",
"assets/assets/images/scn/gj2_maghrib.jpg": "52761d3a80c83e51ffcd362669b67a02",
"assets/assets/images/scn/gj2_zuhr.jpg": "547a27eb68bca7771855717ff5cf7c74",
"assets/assets/images/scn/own_ishraq.jpg": "804a8f6245837499a6bd4149024ed90f",
"assets/assets/images/scn/bk_court_isha.jpg": "a5f4840b7e7d16b0f3b459323e973b89",
"assets/assets/images/scn/bk_gate_ishraq.jpg": "59717eb071dbb81d9872b63ba4c79a05",
"assets/assets/images/scn/bk_court_asr.jpg": "ad129aaceaa48e919e70d13768bcc9f5",
"assets/assets/images/scn/sir_asr.jpg": "da10a099395618f368547e575297860a",
"assets/assets/images/scn/gj_zuhr.jpg": "2f864ae8276345f0e942193869b67a0c",
"assets/assets/images/scn/sir_ishraq.jpg": "a9bde07bc057e7f3a12541c12f3107c0",
"assets/assets/images/scn/bk_court_zuhr.jpg": "aedab160b4a51b1232831c0f18100a32",
"assets/assets/images/scn/own_zuhr.jpg": "10e4919f5259c045427824c74e666835",
"assets/assets/images/scn/bk_gate_maghrib.jpg": "fa706c51b1a09567323fc317055a34f9",
"assets/assets/images/scn/gj2_asr.jpg": "264b2e30a1b7d6297fd7a26c96d11607",
"assets/assets/images/scn/bk_court_fajr.jpg": "51b4a75da8afac9781ed29f75948f21a",
"assets/assets/images/scn/bk_pool_fajr.jpg": "0a072c44f8d8cacddd4a8daee1d207b0",
"assets/assets/images/scn/bk_pool_asr.jpg": "2322718ed2340ade26610e10e072e85d",
"assets/assets/images/scn/gj_fajr.jpg": "d4cd05fb156d231ec8d919cbfde06414",
"assets/assets/images/scn/bk_pool_isha.jpg": "4abcf17fd03f75685598bf33cef63a95",
"assets/assets/images/scn/own_fajr.jpg": "c9e2f202481f57a4df22e10b66fd98b4",
"assets/assets/images/scn/bk_court_ishraq.jpg": "3913aadafab22dd5ebe39b4dbe100765",
"assets/assets/images/scn/gj_isha.jpg": "dfaabebd05490331105c0aefdf0a5eba",
"assets/assets/images/scn/gj2_fajr.jpg": "8215180aa24cb504a3d08bd0db2149fb",
"assets/assets/images/scn/bk_pool_ishraq.jpg": "02d8cffa66999e61de3a0400c9e163bf",
"assets/assets/images/scn/own_maghrib.jpg": "fd24953040822668404d17a92fd6da7c",
"assets/assets/images/scn/sir_zuhr.jpg": "e6dddb0f080581ffb951b201dcb5e814",
"assets/assets/images/scn/bk_pool_zuhr.jpg": "7f2e22e15ad32e6a63ea40cf30b0eae3",
"assets/assets/images/scn/own_asr.jpg": "83a749566086dfb65c75b49887ea310f",
"assets/assets/images/scn/gj2_isha.jpg": "72614faad1f8c4b213924bb0feb54042",
"assets/assets/images/scn/bk_gate_isha.jpg": "f11dfc63bff60f2a15e4f0d2f91585d8",
"assets/assets/images/scn/gj_maghrib.jpg": "742bfcf9f58fe214b689ca9957676fde",
"assets/assets/images/scn/gj_asr.jpg": "1edb5c4aff27d8c175913eef61ed8620",
"assets/assets/images/scn/sir_isha.jpg": "4be347ea9a7c175c33b8f9b3aee85f61",
"assets/assets/images/nat_fajr.jpg": "3f085587df689d2a55b404317a48fef1",
"assets/assets/images/nat_kashi.jpg": "2d73e644834fd708d1a34491fb66fea2",
"assets/assets/images/wall_qadr.jpg": "5776c2e8c15e0e7775946d82b456abea",
"assets/assets/images/khq_domes_night.jpg": "a5a86fc553b0a51affe8a7c37dfc9938",
"assets/assets/images/wall_kashi.jpg": "564e18a311695c857aaa7f4ca1c0261b",
"assets/assets/images/wall_mughal.jpg": "4a03eb634678535919c7df7b164abc88",
"assets/assets/images/icon_art.jpg": "3cfcc96715f8ec240d2e7c97f0a9452b",
"assets/assets/images/khq_sunset.jpg": "4e5d76cafe6389cbf27d6694f60fa20f",
"assets/assets/images/khq_majlis.jpg": "2bb41bb4ad0f62dd6c9dca40d90a5123",
"assets/assets/images/khq_day.jpg": "36ec4948f3c9c1edb97f4d4e6a359e8f",
"assets/assets/malfoozat/a_halmaqam.webp": "5dd77808686046aca898cf0085cc40b7",
"assets/assets/malfoozat/a_ghussa.webp": "0089e1c010fa3c18c75c3fa649ffaa15",
"assets/assets/malfoozat/a2_batini_urooj.webp": "8817e75ddb3271ca063a78539dc33d76",
"assets/assets/malfoozat/t_safa.webp": "82c9ee4030b91a2c0e19a47148b325b7",
"assets/assets/malfoozat/t_pankha.webp": "0dcae3f3b213af26ede6a5445d7c244f",
"assets/assets/malfoozat/t_kubra.webp": "de463ca420b38bd753aa05ea30bee76b",
"assets/assets/malfoozat/t_junaid.webp": "371bfba35ce98920ef8ce1138b2de4b1",
"assets/assets/malfoozat/a2_baland_himmat.webp": "f2cff8b9c130b760a3f82af344d54afa",
"assets/assets/malfoozat/t_joote.webp": "c73cda69f53fbc830e009f7c80de0b33",
"assets/assets/malfoozat/a_zabta.webp": "e96371780f00918666bac2b6cf46fad0",
"assets/assets/malfoozat/t_ata_shah.webp": "8231163eeac3cea1ffb05e0dfa3945c8",
"assets/assets/malfoozat/a2_aaza_sardar.webp": "61fe7885b9859916a3930eeaabec8dfc",
"assets/assets/malfoozat/a2_zaat_sifat.webp": "1eeeb04e4305ab0e3ce857a9de749138",
"assets/assets/malfoozat/a2_barzakh.webp": "4a4ebbe315c8d64c3c80efc291d18a61",
"assets/assets/malfoozat/t_kamzor.webp": "f57bd1cdbe4e3d3f0e15cbbd72f8a6b1",
"assets/assets/malfoozat/t_gara.webp": "eeaa78aec4b9abbeb2bec92d99cd8474",
"assets/assets/malfoozat/a_mohabbat.webp": "d90985a249534235ebef7dee70e4224f",
"assets/assets/malfoozat/a2_nuzool.webp": "75e14bba914bccb987e9e3d606269908",
"assets/assets/malfoozat/a_maqamat.webp": "387f4e9be609afb3b9196a5161500f59",
"assets/assets/malfoozat/a2_hasad.webp": "b299a208714843979d583d36cef3f4f5",
"assets/assets/malfoozat/t_paanch_ser.webp": "a9f5a3f9a90c7ebbe5f9debb35b6388e",
"assets/assets/malfoozat/a2_takhleeq_maqsad.webp": "e1e5f0c375cd20fd009db483ea52e952",
"assets/assets/malfoozat/a_takabbur.webp": "b3e86ef0c18bebfa5c738a78f6377600",
"assets/assets/malfoozat/a2_shukr_nimat.webp": "060a53048fb529520db990e9358fb75f",
"assets/assets/malfoozat/t_tasannu.webp": "42fb1c2a2afe603c28d8bdb7b6ae0aec",
"assets/assets/malfoozat/a_tawakkul.webp": "6a8bc878d179883bb90930f60f6151ef",
"assets/assets/malfoozat/a_zaban.webp": "7d2fe0ee50441fac0311bc3d82161652",
"assets/assets/malfoozat/a2_ehtiram.webp": "2b39a32eb83c72feb892fa1bade64a32",
"assets/assets/malfoozat/a_shukr.webp": "67d98a23b65f94d23b11c146fe184c3f",
"assets/assets/malfoozat/a_yadkard.webp": "db1ad1421f78058396b7fbb2c7efb6a1",
"assets/assets/malfoozat/a2_kaifiyat_khatm.webp": "f91556735a70ef479be38bfc48d8c03f",
"assets/assets/malfoozat/t_adham.webp": "d1e9e688f071084a3f52552a8ec7f010",
"assets/assets/malfoozat/t_asr.webp": "0cc41ef59a9ad4617a6f8c8b0fabcb43",
"assets/assets/malfoozat/a_hamsaya.webp": "162c6f22fc2e2bd656fcfb8f082f5d6b",
"assets/assets/malfoozat/a2_taqwa_haqiqat.webp": "12779eeebc681d915c13cd8569a965f9",
"assets/assets/malfoozat/a2_wujud_khaliq.webp": "1e00038555172bb59a71d838e2f39b55",
"assets/assets/malfoozat/t_qailula.webp": "80a60e99737bda2ec2f6c59563147dee",
"assets/assets/malfoozat/a2_islah_nafs.webp": "90a1e4fa0036e4b281332204485b0968",
"assets/assets/malfoozat/a2_talash_haq.webp": "7279c4e02470989d5470ea826f1b4b47",
"assets/assets/malfoozat/t_isar.webp": "be75f9b0b56fc26758ed9858390f907c",
"assets/assets/malfoozat/a2_batil_guman.webp": "acd494e1b2b193579d6c16488b736583",
"assets/assets/malfoozat/a2_shukr_tariqa.webp": "5fd38116516ac67f653620c3ce938e18",
"assets/assets/malfoozat/m_jhoot.webp": "642947c61929e41d6926b1eb48d3631b",
"assets/assets/malfoozat/a2_falah_darain.webp": "a65e34d80fd6c38e98ff05cbbfea9314",
"assets/assets/malfoozat/t_waiz.webp": "4d57abe8e3ed5efdcc916ab638b9fbef",
"assets/assets/malfoozat/a2_urooj.webp": "3352fde6e74ecacb026f709acfe541f3",
"assets/assets/malfoozat/a2_ittiba_shariat.webp": "46bf2666c090b2515e7810d5ab3089b7",
"assets/assets/malfoozat/t_gandum.webp": "73e8f6cb04a2913ceba45e6e1371fa28",
"assets/assets/malfoozat/a_namaz.webp": "f5bf84655e0e9f2c7a00f6ef03d69f54",
"assets/assets/malfoozat/t_jinn.webp": "2e8d85f2cea000f932808141cc6a24fd",
"assets/assets/malfoozat/m_hal.webp": "45848e16bab53afa7e5e722db70a7893",
"assets/assets/malfoozat/a_yaddasht.webp": "e3167b00fb1ccc36febc726504bc22de",
"assets/assets/malfoozat/t_ghalti.webp": "901b96b4cd5f193659517c3ed72fb467",
"assets/assets/malfoozat/t_pulao.webp": "f3842a87d7fb2be3f0a9e33702c90f58",
"assets/assets/malfoozat/a2_nafs_huqooq.webp": "b8083549aa520a148424c5a9db71d6c6",
"assets/assets/malfoozat/t_chapati.webp": "011bd26ebc22bcc7eb598e1b8350d5a2",
"assets/assets/malfoozat/m_gunah.webp": "7aec1f352fd27aec4003ac524b007865",
"assets/assets/malfoozat/t_tota.webp": "4e93770be4bd1fe58e6459a023c6e944",
"assets/assets/malfoozat/t_kashmiri.webp": "25cb29046068b5c60542921f6ebfb2ce",
"assets/assets/malfoozat/a2_iman_soorat.webp": "c5f9a663e4138ee52ea46a2ea3cb4b82",
"assets/assets/malfoozat/m_baqi.webp": "a117df50f0257570ed69b0294b98f43a",
"assets/assets/malfoozat/t_chatgami.webp": "ba9d8de9235a52805819200ebd24b335",
"assets/assets/malfoozat/m_sufi.webp": "b212ab2bb7facae69f84e1f67cd6d2fd",
"assets/assets/malfoozat/t_jhandiyan.webp": "c9bd5f7708602c2d5ff63fd6aa3974b9",
"assets/assets/malfoozat/a2_huzoori.webp": "e1817c9fba8cb00c49358ad95cc1045a",
"assets/assets/malfoozat/t_ghori.webp": "d2dc0ce2d56ab69db5abb133cdf6d1a9",
"assets/assets/malfoozat/a2_sohbat_badal.webp": "df9c8453057c541b534ffe9df6d8619a",
"assets/assets/malfoozat/t_mehman.webp": "9ff6b787ee7d466b3da601deba88df9d",
"assets/assets/malfoozat/a2_muraqaba_asar.webp": "0124c92127212d02cb3c9682193d1857",
"assets/assets/malfoozat/a2_shaitani_ilqa.webp": "a7860f2963281da17d03f30241b72bf4",
"assets/assets/malfoozat/t_chhariyan.webp": "ad8d77b1f25631ee7a99632221c9f8be",
"assets/assets/malfoozat/a2_wali.webp": "9ff3fa690cf2463909502f246f7da941",
"assets/assets/malfoozat/t_ek_bartan.webp": "a68978199a9fd665196a8ca40becde25",
"assets/assets/malfoozat/t_sarhind.webp": "a18d2fb7e5b0e1c012e0769658bad363",
"assets/assets/malfoozat/a2_zikr_barkat.webp": "4a26896ce5b33881fdc24c772c245f52",
"assets/assets/malfoozat/m_dua.webp": "efdb0bb1558da730329e7ffed7f92d75",
"assets/assets/malfoozat/a2_sulook_taraqqi.webp": "132c7c8bfe740f10e20a5f02428576b9",
"assets/assets/malfoozat/a2_shukr_haqiqat.webp": "abf2bd6f7c186a3129ee3ca5720b878f",
"assets/assets/malfoozat/a2_taqwa_darjat.webp": "ee3a13c087b08b60af2b88124bb4746b",
"assets/assets/malfoozat/t_hath_dhulana.webp": "16068052204aa656b506d7ffc0b4ea8f",
"assets/assets/malfoozat/t_mera_hujra.webp": "2d27151abca49f910a52ef896b0e550f",
"assets/assets/malfoozat/a2_qalb_insani.webp": "24a228bd794c968fafed74ab89ce89c9",
"assets/assets/malfoozat/a2_taqwa.webp": "47c3a7a071d4c66bd2e79f8051fd3bad",
"assets/assets/data/sunnah.json": "76db88b6a447a8605e5b86ff671c56bd",
"assets/assets/data/mamulat_books.json": "8dfc61b705a41ad3a18739cbbc488e0c",
"assets/assets/fonts/Sora-700.ttf": "70f3e46389212759a053d50d52f170a6",
"assets/assets/fonts/NotoSans-700.ttf": "c33920b676f6f25714a7f3fb19e6c7eb",
"assets/assets/fonts/Nastaliq-400.ttf": "c36c97a3e8b2af5538451cf550693e4a",
"assets/assets/fonts/NotoNaskhArabic-700.ttf": "8350120e29844edd6bd6a842fda55754",
"assets/assets/fonts/OpenSans-700.ttf": "4d6cc5be18956d4e92272cb5b7efb0ef",
"assets/assets/fonts/NotoNaskhArabic-500.ttf": "9ce76efc9a3b8f2f4fe5e8512a735a84",
"assets/assets/fonts/LibreBaskerville-700.ttf": "9733f2eed3d1ee53e37eb4a57c445603",
"assets/assets/fonts/Lato-400.ttf": "c5c3b9b91ff2c85ab6dcf666f5d852b0",
"assets/assets/fonts/ScheherazadeNew-700.ttf": "5c334a21e5a7e4f3c633079d997abd64",
"assets/assets/fonts/Lateef-400.ttf": "a351f584bec52c836571b04acf2964cf",
"assets/assets/fonts/NotoSansArabic-400.ttf": "49aaac8afa446f7e8b91d82da4038cf1",
"assets/assets/fonts/Inter-700.ttf": "c59d7314123c3b770bfbbd994215805c",
"assets/assets/fonts/Roboto-700.ttf": "3338a205f8d26019661a2656308f8b8f",
"assets/assets/fonts/Lateef-700.ttf": "73e4b59ee29a6ab20465dbd9caf8efb4",
"assets/assets/fonts/NotoSans-400.ttf": "4f84da30a6dcf13f992568d10f1cb546",
"assets/assets/fonts/Roboto-400.ttf": "dd44e0fc642bcee526f88d872435dcbb",
"assets/assets/fonts/Lato-700.ttf": "26af1ab89ca07c82f244395a9849e150",
"assets/assets/fonts/Nastaliq-700.ttf": "1244b1d1318d60104b1a7b7d8efe7c2e",
"assets/assets/fonts/OpenSans-400.ttf": "bd422c3b13258ea45e5c311e0ebe9617",
"assets/assets/fonts/NotoSansArabic-700.ttf": "426c80e110cc4fa8fcec8316457bc1e4",
"assets/assets/fonts/Inter-400.ttf": "a32ace5dba8400232b84bc017dcc38ef",
"assets/assets/fonts/ScheherazadeNew-400.ttf": "73ce0bfa7f87096b7ef41359f7dc01c3",
"assets/assets/fonts/LibreBaskerville-400.ttf": "d9b20c81feab6d13ff58b9b7d5488e6d",
"assets/assets/fonts/NotoNaskhArabic-400.ttf": "d1bac535bc92b84e1b0fdefaf95d88ea",
"assets/assets/fonts/Gulzar-400.ttf": "e0b18d2bd5f69bd705bd71a8a6ac82c7",
"assets/assets/fonts/NotoSansArabic-600.ttf": "603b449e96b638bfb42be2e7e49c7e05",
"assets/assets/fonts/NotoNaskhArabic-600.ttf": "498bd943a1b5e1902748d30344b3ea39",
"assets/assets/fonts/Sora-600.ttf": "ac768db6178f000efbbdaa0c5fef9b66",
"assets/assets/fonts/Sora-500.ttf": "7e9981e796cb95439c9eaeabb90c32d2",
"assets/assets/wall/ishraq_umbrellas.jpg": "27234f02fa58aeebcf6cd3f5fb088573",
"assets/assets/wall/zuhr_courtyard.jpg": "b3705f264c1f08a5bc7afa2e86efc1f6",
"assets/assets/wall/ishraq_minaret.jpg": "0f500711a39b85f4d1804507edb2f0f9",
"assets/assets/wall/isha_chandelier.jpg": "4373d1ad8b541648b0b08cda8dcd0fe4",
"assets/assets/wall/maghrib_golden.jpg": "1d39e6ea44721166a141a651b15e6994",
"assets/assets/wall/asr_dome.jpg": "ad1efe7cfe9d33b2fc0eb5d835285a37",
"assets/assets/wall/fajr_white_domes.jpg": "5c7a373e80762413424c45945ea39738",
"assets/assets/wall/asr_domes_lamp.jpg": "e504d556f9c82c9866349003f7567e63",
"assets/assets/wall/fajr_makkah_kaaba.jpg": "7dd5a2e917cc28820cbfe0735dd7b169",
"assets/assets/wall/zuhr_makkah_tower.jpg": "3532366f407a17a7561dc273ce9b9a7d",
"assets/assets/wall/zuhr_green_dome.jpg": "0040b1416617dec832eb63c56884a5e7",
"assets/assets/wall/isha_inside.jpg": "b42cc1c0a4468ff21de208f2f684bacc",
"assets/FontManifest.json": "a24f8c2a706e3210159a6ff060008e06",
"assets/AssetManifest.json": "495371c73f9777bee5752a9223f745ec",
"assets/fonts/MaterialIcons-Regular.otf": "abc1117d3a9ff42926898cc2216e32e4",
"assets/AssetManifest.bin.json": "7141704c1933f3b80d2cc84f26337dd1",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"index.html": "b0b198402fa49b2ef6a677a27b09b985",
"/": "b0b198402fa49b2ef6a677a27b09b985",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"main.dart.js": "1877224cc61ae78f7aa6959ce782c79d",
"manifest.json": "5a16287715952031f8c150aa7a006616",
"icons/Icon-512.png": "0b71f7e0d46be208a54f6f69aab6a850",
"icons/Icon-maskable-512.png": "2f357cd9b59270eff299408ebe42df90",
"icons/Icon-maskable-192.png": "6fae731019181455975b6fec8bdeb103",
"icons/Icon-192.png": "5d9a8e13596764cbb2d372b5c53d1d08",
"icons/apple-touch-icon.png": "0ffdc6c134c8737ae71f019662de56dd",
"version.json": "4a7558df02a31358c94c167f93dddebf"};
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
