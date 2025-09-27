'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "ba2ac6f97fa45f2f3868386785ad247c",
"version.json": "ccfd507c84b0793d76c93c669a52bc0d",
"index.html": "870ad7d4e9f74bcdfa3a43ce6a312a5f",
"/": "870ad7d4e9f74bcdfa3a43ce6a312a5f",
"styles.css": "a8a444fdeb8bd077922de5026658fdc7",
"main.dart.js": "21db05a0b98e04c473be5b8a306f7c6f",
"flutter.js": "888483df48293866f9f41d3d9274a779",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "c7ce86617656bb455227d9f2bf569d2e",
"assets/AssetManifest.json": "d350bad49f46e0577a82a28080c3abd6",
"assets/NOTICES": "0e2c0f32043bff0885d76dc6c534c3c2",
"assets/FontManifest.json": "5b9f0bfb21670da879a3585828fad7dc",
"assets/AssetManifest.bin.json": "f3397752e1c6ce88e1b638d4e66f54c8",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Solid-900.otf": "8e4cb473f0934f3c7a074171a5df4d95",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Free-Regular-400.otf": "fce72bb9bf3e8d3e29d452f893e83c64",
"assets/packages/font_awesome_flutter/lib/fonts/Font%2520Awesome%25207%2520Brands-Regular-400.otf": "dddc3f3ea95e11a97dccbe3997407c43",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "57ab899e3863827bcc113a77f222ad15",
"assets/fonts/MaterialIcons-Regular.otf": "de0c0b0feb12e020ec94b1fe9d56600a",
"assets/assets/images/interpreter/interpreter_implementation.png": "a6da29ea1b57197979c65ac4bc8d2ca7",
"assets/assets/images/interpreter/interpreter.png": "11ed27098085d5d5a7a92b0626fd81fc",
"assets/assets/images/template_method/template_method_implementation.png": "78bbd2e99fd4d691e79c7234636ed5b6",
"assets/assets/images/template_method/template_method.png": "8114a61e61baddd44722fad97698ac74",
"assets/assets/images/proxy/proxy_implementation.png": "ba6d84011ae74bedcdab5ba94a9b5813",
"assets/assets/images/proxy/proxy.png": "4634ac72c30acc351ff13dd7b324bf81",
"assets/assets/images/decorator/decorator_implementation.png": "1852c3fd8388713daa23e9628784d1c2",
"assets/assets/images/decorator/decorator.png": "5eabe78a5b995acd193937e24829a67b",
"assets/assets/images/bridge/bridge_implementation.png": "7ef725ebddd83b32578db6c57a4dd81b",
"assets/assets/images/bridge/bridge.png": "b90431148f8d2c43beacef7746a9e5d8",
"assets/assets/images/facade/facade_implementation.png": "d1977a0d6cacbcca9425d730b868a3ae",
"assets/assets/images/facade/facade.png": "c1e7c4da8661dae878baf15922cacb70",
"assets/assets/images/observer/observer.png": "6fc724c4b607548de4dfd9d9d409116d",
"assets/assets/images/observer/observer_implementation.png": "78fa2e0ee0fefd64a6672250fa354acf",
"assets/assets/images/memento/memento.png": "8071f38527566f7c7773f3f898da6383",
"assets/assets/images/memento/memento_implementation.png": "804c949cc3423b5e75f24188a495fc2b",
"assets/assets/images/adapter/adapter.png": "da8062f169c94f7d62d84f8a696d2b87",
"assets/assets/images/adapter/adapter_implementation.png": "3c31191072531e1a6d7cf87194fd75c2",
"assets/assets/images/prototype/prototype.png": "96134539989ed5bc5ed21d6ded2069f5",
"assets/assets/images/prototype/prototype_implementation.png": "ecb30ba44e161cbd5f0ac82897b82a41",
"assets/assets/images/state/state_implementation.png": "4aa4831afdfbf98fcff56a1b7b8a5c8f",
"assets/assets/images/state/state.png": "d4bfb886a639a8b5765e8dc9c768a4d7",
"assets/assets/images/composite/composite.png": "70aaf303d78e24c5482208432d108bd0",
"assets/assets/images/composite/composite_implementation.png": "57c94f30a6b413ddaee791e3accd762a",
"assets/assets/images/factory_method/factory_method.png": "2358b390b417e3abc0313fdcd4efebd6",
"assets/assets/images/factory_method/factory_method_implementation.png": "ead8cf81f779d7aea4494a1f6dc9577e",
"assets/assets/images/iterator/iterator_implementation.png": "16fe8ca4db1ee7bb6fcee7c8439429df",
"assets/assets/images/iterator/iterator.png": "124958f7e52409e424418912e8c95adf",
"assets/assets/images/logo.png": "8ba2a6775bb73c1f3a14d479ef0190aa",
"assets/assets/images/chain_of_responsibility/chain_of_responsibility.png": "b1ef8006eebf849c991981da94a7f84b",
"assets/assets/images/chain_of_responsibility/chain_of_responsibility_implementation.png": "6158934d5255eba4d46ecca14237f728",
"assets/assets/images/visitor/visitor.png": "dff8c2e44d09ea560c173d8bd0d43289",
"assets/assets/images/visitor/visitor_implementation.png": "f05909ed762bbbc365d55f594f74fdb6",
"assets/assets/images/singleton/singleton_implementation.png": "8d91b90803556356b2a300cabc05b9d7",
"assets/assets/images/singleton/singleton.png": "0aa7487ffc34b0e7221252b27da9b77d",
"assets/assets/images/command/command_implementation.png": "6ae5df95784fa2be58ea52697ce96731",
"assets/assets/images/command/command.png": "e88977cdfe61cbdc3d71a980c8250cb7",
"assets/assets/images/abstract_factory/abstract_factory.png": "d6de4613f3719b90b91227ccbcd6048e",
"assets/assets/images/abstract_factory/abstract_factory_implementation.png": "8f17eb2e8abd26068fa2e845ac84789e",
"assets/assets/images/flyweight/flyweight_implementation.png": "895d4f11a8a2a1c57a14ea9026862f4f",
"assets/assets/images/flyweight/flyweight.png": "3bfc4944e3871ece0e4ff7a1ba0fded9",
"assets/assets/images/builder/builder.png": "37248e6c371187d204fe371dba166fb1",
"assets/assets/images/builder/builder_implementation.png": "6fddf9ecb02724372727e4e2e2250a75",
"assets/assets/images/mediator/mediator_implementation.png": "1b14a868729bfa7787a57d57522df526",
"assets/assets/images/mediator/mediator.png": "8926302a5d8db477eb48d2e6c7d11a3a",
"assets/assets/images/strategy/strategy.png": "ed8740fd6c16bc0567ab2d50ef7e5c3d",
"assets/assets/images/strategy/strategy_implementation.png": "f7ae1bbfef3e190796e5d93588fed95f",
"assets/assets/markdown/composite.md": "768b97deccd07599e8b800dcf6e42b6e",
"assets/assets/markdown/singleton.md": "d179f20cbd4a928d5cd750085f8e413f",
"assets/assets/markdown/builder.md": "37861bb5c411c5d969bd03eeff76f8fd",
"assets/assets/markdown/iterator.md": "49a683e3deae9957cfd585ddc727e6da",
"assets/assets/markdown/visitor.md": "47af385702a8352f253a5014fdb41df9",
"assets/assets/markdown/interpreter.md": "e07f1ac3951ccca89056120d089f5f80",
"assets/assets/markdown/state.md": "1163a26a8da5e8333ed10acd2ed9451b",
"assets/assets/markdown/prototype.md": "53405df738a34f8ab2faae243e9a40a6",
"assets/assets/markdown/factory-method.md": "6503e22fdb37ec4a9056f82657aadccf",
"assets/assets/markdown/command.md": "db0eb4b27af9128386be764af9b5c74d",
"assets/assets/markdown/facade.md": "ac8473b562b61f42fda35914d8fa984c",
"assets/assets/markdown/memento.md": "10b3344acfefbfd480d23c9523d63dc4",
"assets/assets/markdown/observer.md": "2044d610acc86834521d1fce6b2a23d9",
"assets/assets/markdown/abstract-factory.md": "53396af3b1ce0cb02596a1d2bd30d019",
"assets/assets/markdown/strategy.md": "8f81d06e361fb1a54d4d0f5b679cf410",
"assets/assets/markdown/template-method.md": "4eb5e3bc97a0098e322ab5de8e317ba2",
"assets/assets/markdown/bridge.md": "01a07415f6d30e7df32a5a2b30ce433a",
"assets/assets/markdown/chain-of-responsibility.md": "af0b5fb77a15fd0222f0546a47711ab2",
"assets/assets/markdown/decorator.md": "a044ffcef7d64d7516b6bc748b203ff8",
"assets/assets/markdown/adapter.md": "dcfdaebd51f889de609fb6f717b1f56e",
"assets/assets/markdown/proxy.md": "41f29f62611041c6eeb6b9fa989c12a3",
"assets/assets/markdown/mediator.md": "6e2ca866b0513285cdbca3d0b9959c74",
"assets/assets/markdown/flyweight.md": "7825dc3a9447fe182d522dfb83953367",
"assets/assets/fonts/Roboto-Medium.ttf": "d08840599e05db7345652d3d417574a9",
"assets/assets/fonts/Roboto-Regular.ttf": "3e1af3ef546b9e6ecef9f3ba197bf7d2",
"assets/assets/data/design_patterns.json": "370a0c5c35aba7360642541a513178ff",
"canvaskit/skwasm.js": "1ef3ea3a0fec4569e5d531da25f34095",
"canvaskit/skwasm_heavy.js": "413f5b2b2d9345f37de148e2544f584f",
"canvaskit/skwasm.js.symbols": "0088242d10d7e7d6d2649d1fe1bda7c1",
"canvaskit/canvaskit.js.symbols": "58832fbed59e00d2190aa295c4d70360",
"canvaskit/skwasm_heavy.js.symbols": "3c01ec03b5de6d62c34e17014d1decd3",
"canvaskit/skwasm.wasm": "264db41426307cfc7fa44b95a7772109",
"canvaskit/chromium/canvaskit.js.symbols": "193deaca1a1424049326d4a91ad1d88d",
"canvaskit/chromium/canvaskit.js": "5e27aae346eee469027c80af0751d53d",
"canvaskit/chromium/canvaskit.wasm": "24c77e750a7fa6d474198905249ff506",
"canvaskit/canvaskit.js": "140ccb7d34d0a55065fbd422b843add6",
"canvaskit/canvaskit.wasm": "07b9f5853202304d3b0749d9306573cc",
"canvaskit/skwasm_heavy.wasm": "8034ad26ba2485dab2fd49bdd786837b"};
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
