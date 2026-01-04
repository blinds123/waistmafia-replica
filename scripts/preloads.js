
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.BVYsYAdG.js","/cdn/shopifycloud/checkout-web/assets/c1/app.Bbmm7v-D.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en.NFT7mTMc.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.ZnX2u1ul.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.Bm6oW2ox.js","/cdn/shopifycloud/checkout-web/assets/c1/RememberMeDescriptionText.DQA2JHQ_.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.DDzpLgA4.js","/cdn/shopifycloud/checkout-web/assets/c1/PaymentButtons.CsMXg843.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblemsLineItemList.D61399NL.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalPickup.D54dc89k.js","/cdn/shopifycloud/checkout-web/assets/c1/useShopPayButtonClassName.D0zC6wjC.js","/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment.D7ifbws0.js","/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice.DJ41Ozet.js","/cdn/shopifycloud/checkout-web/assets/c1/useAddressManager.DlfwijN0.js","/cdn/shopifycloud/checkout-web/assets/c1/useShopPayPaymentRequiredMethod.Be2b19PZ.js","/cdn/shopifycloud/checkout-web/assets/c1/PayButtonSection.D4aABzu4.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.uqo5uGH4.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.CkZ4yv5T.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.9SF7yT8i.js","/cdn/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.CIOi2yaW.js","/cdn/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.DgYp__da.js","/cdn/shopifycloud/checkout-web/assets/c1/index.DLxj32eA.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CjGn_Lz5.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.BE3bhd3W.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/LocalizationExtensionField.Ca9titpM.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/LocalPickup.Cuz4ryjJ.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.WW3cs_z5.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useShopPayButtonClassName.CBpWLJzT.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.D6OuIVjc.css"];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/funnel_sans/funnelsans_n4.934cf734d91ff41742502c51a110c7b425b9af86.woff2?h1=d2Fpc3RtYWZpYS5jb20&hmac=b6d2b254c6df68bb425cd0336b107a97bdcbee3baec970c4834d44be327ee254","https://fonts.shopifycdn.com/funnel_sans/funnelsans_n7.284361696a1cbd3808a72b342957b835d2217afe.woff2?h1=d2Fpc3RtYWZpYS5jb20&hmac=14a45b7947fd5eacc901a54c70eb25e77b31530cac394f6b3c122942dfebb210"];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0636/1556/5923/files/WAIST_MAFIA_2_1_x320.png?v=1753472147","https://cdn.shopify.com/s/files/1/0636/1556/5923/files/3840x2160-black-solid-color-background_2000x.jpg?v=1753472545"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  