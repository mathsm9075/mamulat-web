'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "0b8a620d22b051f18bb7477aa756801d",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/NOTICES": "bac3f82eb06fd61a97d51679453f5178",
"assets/assets/wall/ishraq_minaret.jpg": "0f500711a39b85f4d1804507edb2f0f9",
"assets/assets/wall/zuhr_makkah_tower.jpg": "3532366f407a17a7561dc273ce9b9a7d",
"assets/assets/wall/fajr_white_domes.jpg": "5c7a373e80762413424c45945ea39738",
"assets/assets/wall/zuhr_green_dome.jpg": "0040b1416617dec832eb63c56884a5e7",
"assets/assets/wall/isha_chandelier.jpg": "4373d1ad8b541648b0b08cda8dcd0fe4",
"assets/assets/wall/zuhr_courtyard.jpg": "b3705f264c1f08a5bc7afa2e86efc1f6",
"assets/assets/wall/maghrib_golden.jpg": "1d39e6ea44721166a141a651b15e6994",
"assets/assets/wall/fajr_makkah_kaaba.jpg": "7dd5a2e917cc28820cbfe0735dd7b169",
"assets/assets/wall/isha_inside.jpg": "b42cc1c0a4468ff21de208f2f684bacc",
"assets/assets/wall/asr_domes_lamp.jpg": "e504d556f9c82c9866349003f7567e63",
"assets/assets/wall/asr_dome.jpg": "ad1efe7cfe9d33b2fc0eb5d835285a37",
"assets/assets/wall/ishraq_umbrellas.jpg": "27234f02fa58aeebcf6cd3f5fb088573",
"assets/assets/images/khq_lawn.jpg": "8d7368000a3fa92d3597d2d541a3965c",
"assets/assets/images/icon_art.jpg": "3cfcc96715f8ec240d2e7c97f0a9452b",
"assets/assets/images/wall_qadr.jpg": "5776c2e8c15e0e7775946d82b456abea",
"assets/assets/images/khq_sunset.jpg": "75df355cbcbee0460fbce1054f57d491",
"assets/assets/images/khq_domes_night_lit.jpg": "85d81df836ada91538deb0d7301da930",
"assets/assets/images/khq_day.jpg": "36ec4948f3c9c1edb97f4d4e6a359e8f",
"assets/assets/images/wall_fajr.jpg": "28aeeb238de28d2c5d22d886e64ac948",
"assets/assets/images/wall_kashi.jpg": "564e18a311695c857aaa7f4ca1c0261b",
"assets/assets/images/nat_sahra.jpg": "978c239ca445340cb165d8f4d19d8185",
"assets/assets/images/nat_siyah.jpg": "2057d955ed4d852b82ee7ab0ce842713",
"assets/assets/images/khq_rosette.jpg": "469edeef2b58340e3f3031d649667f73",
"assets/assets/images/wall_siyah.jpg": "7a2cd27517733d7b9902dfaccfbbf18d",
"assets/assets/images/khq_study.jpg": "cf88904c55beafe8f3b98359c2c17890",
"assets/assets/images/khq_domes.jpg": "2e9cfc9111f1c90a5f4ef29cf38ed3f0",
"assets/assets/images/nat_mughal.jpg": "3bf741d300e934da5a236fd3026f2446",
"assets/assets/images/nat_qadr.jpg": "e63a2d66ddd966455ace778ecf460e83",
"assets/assets/images/nat_fajr.jpg": "29d98d089a75599de36b736543915d2c",
"assets/assets/images/khq_garden.jpg": "9d66b34ebdd13456cf4fd8c45185f613",
"assets/assets/images/wall_mughal.jpg": "4a03eb634678535919c7df7b164abc88",
"assets/assets/images/wall_sahra.jpg": "f149ee9d1c52e71aa37d549f9fb60f2e",
"assets/assets/images/khq_majlis.jpg": "2bb41bb4ad0f62dd6c9dca40d90a5123",
"assets/assets/images/khq_ceiling.jpg": "efb051ae50d966aabec923609f9c217e",
"assets/assets/images/khq_dome.jpg": "aea9fa604c96222e11928e5477c9f6c9",
"assets/assets/images/khq_domes_night.jpg": "8d83bad6bf76e3b147278bf33c24aecc",
"assets/assets/images/nat_kashi.jpg": "2d73e644834fd708d1a34491fb66fea2",
"assets/assets/images/khq_hall.jpg": "0e09e3a90e50d64a0d003f5026194ff3",
"assets/assets/data/sunnah.json": "88baadb4f8fa169f320fe813dd51485a",
"assets/assets/fonts/NotoNaskhArabic-500.ttf": "9ce76efc9a3b8f2f4fe5e8512a735a84",
"assets/assets/fonts/Nastaliq-700.ttf": "1244b1d1318d60104b1a7b7d8efe7c2e",
"assets/assets/fonts/NotoSansArabic-700.ttf": "426c80e110cc4fa8fcec8316457bc1e4",
"assets/assets/fonts/Sora-500.ttf": "7e9981e796cb95439c9eaeabb90c32d2",
"assets/assets/fonts/Nastaliq-400.ttf": "c36c97a3e8b2af5538451cf550693e4a",
"assets/assets/fonts/ScheherazadeNew-400.ttf": "73ce0bfa7f87096b7ef41359f7dc01c3",
"assets/assets/fonts/Sora-600.ttf": "ac768db6178f000efbbdaa0c5fef9b66",
"assets/assets/fonts/Lateef-700.ttf": "73e4b59ee29a6ab20465dbd9caf8efb4",
"assets/assets/fonts/NotoSansArabic-600.ttf": "603b449e96b638bfb42be2e7e49c7e05",
"assets/assets/fonts/NotoNaskhArabic-700.ttf": "8350120e29844edd6bd6a842fda55754",
"assets/assets/fonts/Sora-700.ttf": "70f3e46389212759a053d50d52f170a6",
"assets/assets/fonts/NotoNaskhArabic-400.ttf": "d1bac535bc92b84e1b0fdefaf95d88ea",
"assets/assets/fonts/Gulzar-400.ttf": "e0b18d2bd5f69bd705bd71a8a6ac82c7",
"assets/assets/fonts/NotoNaskhArabic-600.ttf": "498bd943a1b5e1902748d30344b3ea39",
"assets/assets/fonts/ScheherazadeNew-700.ttf": "5c334a21e5a7e4f3c633079d997abd64",
"assets/assets/fonts/Lateef-400.ttf": "a351f584bec52c836571b04acf2964cf",
"assets/assets/fonts/NotoSansArabic-400.ttf": "49aaac8afa446f7e8b91d82da4038cf1",
"assets/AssetManifest.bin": "31f1aebdeeaa1bd7c34845d12f5472b9",
"assets/AssetManifest.json": "038406aecd893f4cff340f67caac4f20",
"assets/AssetManifest.bin.json": "8f4d4c85f0f55ee13e09450224ffe96d",
"assets/fonts/MaterialIcons-Regular.otf": "1883d7d8ba8ab7da3932525c5417596a",
"assets/FontManifest.json": "ac03d97ace77fa3d0b8dd7c8b8ddfe94",
"index.html": "b0b198402fa49b2ef6a677a27b09b985",
"/": "b0b198402fa49b2ef6a677a27b09b985",
"favicon.png": "20d977b408ef014f34f1e4dcab6a1ffe",
"manifest.json": "5a16287715952031f8c150aa7a006616",
"icons/apple-touch-icon.png": "0ffdc6c134c8737ae71f019662de56dd",
"icons/Icon-512.png": "0b71f7e0d46be208a54f6f69aab6a850",
"icons/Icon-maskable-512.png": "2f357cd9b59270eff299408ebe42df90",
"icons/Icon-192.png": "5d9a8e13596764cbb2d372b5c53d1d08",
"icons/Icon-maskable-192.png": "6fae731019181455975b6fec8bdeb103",
"version.json": "18f914d06f4701953e38a8c887eafbd6",
"main.dart.js": "3ef0756e75f686c071d74bad9e4f8227"};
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
