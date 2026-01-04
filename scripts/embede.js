
var InfiniteAPP_URL = `https://infinitepixeltracking.com/api/pixelGetFromDb?accountName=${Shopify.shop}`;

// console.log("Infinite Fb & tiktok Extension");
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
var addToCartEventTriggered = false;
var viewProductEventTriggered = false;
var now = new Date();
var time = now.getTime();
var InfinitetiktokPixelIdsInitiate = [];
var infinitefbTiktokMarket = Shopify.country;
sessionStorage.setItem('infinitefbTiktokMarket', infinitefbTiktokMarket);
infinitefbTiktokMarket = sessionStorage.getItem('infinitefbTiktokMarket');
var DbPixels = JSON.parse(sessionStorage.getItem('infiniteFbBrowserPixel'));
var checkAnalytic = { marketing: '', analytics: '', preferences: '', sale_of_data: '' };
var requestData = {
  // "event_time": time,
  "event_source_url": window.location.origin,
  // "action_source": "website",
}
var snapRrequestData = {
  "event_time": time,
  "event_source_url": window.location.origin,
  "action_source": "website",
}
// var banner = true;
// Get Data from Cookies =================================================
function getCookieValue(cookieName) {
  const cookies = document.cookie.split('; ');
  for (const cookie of cookies) {
    const [name, value] = cookie.split('=');
    if (name === cookieName) {
      return decodeURIComponent(value); // Use decodeURIComponent to handle URL-encoded values
    }
  }
  return null; // Return null if the cookie with the specified name is not found
}
function gdprCompliece(dbData) {
  banner = window.Shopify.customerPrivacy.shouldShowBanner();
  checkAnalytic = window.Shopify.customerPrivacy.currentVisitorConsent();
  if (DbPixels != null) {
    var gdprdb = dbData[2].GDPRComplice;
    if (gdprdb == "no") {
      if (checkAnalytic.analytics == "no" || (banner == true && checkAnalytic.analytics != "yes" && checkAnalytic.analytics != "") || (banner == false && checkAnalytic.analytics == "")) {
        // window.Shopify.customerPrivacy.setTrackingConsent(
        //   {
        //     "marketing": true,
        //     "analytics": true,
        //     "preferences": true,
        //     "sale_of_data" : true,
        //   }, () => {
        //     console.log('consent was submitted');
        //   window.Shopify.customerPrivacy.setTrackingConsent(true);
        //   }
        // )
        const callback = () => { }
        window.Shopify.customerPrivacy.setTrackingConsent(true, callback);
        window.Shopify.customerPrivacy.setTrackingConsent(
          {
            "analytics": true,
            "marketing": true,
            "preferences": true,
            "sale_of_data": true,
          },
          callback
        );
        window.Shopify.customerPrivacy.setTrackingConsent(true);
      }
      // const consentCookie = getCookieValue('_tracking_consent');
      // if (consentCookie !== null) {
      //   var shop = "." + Shopify.shop;
      //   console.log("consentCookie", consentCookie);
      //   const cookieData = JSON.parse(consentCookie);
      //   if (cookieData.con.CMP.m != "1" && cookieData.con.CMP.m != "") {
      //     cookieData.reg = cookieData.reg;
      //     cookieData.con.CMP.s = "";
      //     cookieData.con.CMP.m = "1";
      //     cookieData.con.CMP.a = "1";
      //     cookieData.con.CMP.p = "1";
      //     cookieData.v = cookieData.v;
      //     cookieData.region = cookieData.region;
      //     const updatedCookieData = encodeURIComponent(JSON.stringify(cookieData));
      //     console.log("updatedCookieData", cookieData);
      //     const expirationDate = new Date(); // Set expiration date to current date
      //     expirationDate.setFullYear(expirationDate.getFullYear() + 1);
      //     document.cookie = `_tracking_consent=${updatedCookieData}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Lax; domain=${shop}`;
      //   }
      // }
    }
  }
}
function getDbData() {
  // console.log("in data")
  var xhr = new XMLHttpRequest();
  xhr.open('POST', InfiniteAPP_URL, true);
  xhr.onload = function update() {
    if (this.readyState == 4 && this.status == 200) {
      sessionStorage.setItem('infiniteFbBrowserPixel', xhr.response);
      initializeAndTrackFbPixel(JSON.parse(xhr.response));
      initializeAndTrackTiktokPixel(JSON.parse(xhr.response));
    }
  };
  xhr.send(null);
}
window.onload = function () {
  if (sessionStorage.getItem('infiniteFbBrowserPixel') == null) {
    getDbData();
  }
};
setInterval(function () {
  if (window.Shopify && window.Shopify.customerPrivacy && typeof window.Shopify.customerPrivacy.currentVisitorConsent === 'function') {
    gdprCompliece(DbPixels);
  } 
  // else {
  //   const consentCookie = getCookieValue('_tracking_consent');
  //   if (consentCookie !== null) {
  //     var shop = "." + Shopify.shop;
  //     // console.log("shop", shop);
  //     const cookieData = JSON.parse(consentCookie);
  //     if (cookieData.con.CMP.m != "1" || cookieData.con.CMP.m == "" || cookieData.con.CMP.s != "1") {
  //       cookieData.reg = cookieData.reg;
  //       cookieData.con.CMP.s = "1";
  //       cookieData.con.CMP.m = "1";
  //       cookieData.con.CMP.a = "1";
  //       cookieData.con.CMP.p = "1";
  //       cookieData.v = cookieData.v;
  //       cookieData.region = cookieData.region;
  //       const updatedCookieData = encodeURIComponent(JSON.stringify(cookieData));
  //       const expirationDate = new Date(); // Set expiration date to current date
  //       expirationDate.setFullYear(expirationDate.getFullYear() + 1);
  //       document.cookie = `_tracking_consent=${updatedCookieData}; expires=${expirationDate.toUTCString()}; path=/; SameSite=Lax; domain=${shop}`;
  //       if (window.Shopify && window.Shopify.customerPrivacy && typeof window.Shopify.customerPrivacy.setTrackingConsent === 'function') {
  //         window.Shopify.customerPrivacy.setTrackingConsent(true);
  //       }
  //     }
  //   }
  // }
}, 1000);

// Get Pixels From DB ==============================================
// setTimeout(function () {
//  if(sessionStorage.getItem('infiniteFbBrowserPixel') == null){
//     console.log("infb interval");
//     getDbData();
//  }
// }, 5000);

let infiniteFbCounter = 0;
const dbIntervalId = setInterval(function () {
  sessionStorage.setItem('fbEventId', time)
  sessionStorage.setItem('fbPageViewId', time)
  if (sessionStorage.getItem('infiniteFbBrowserPixel') == null) {
    getDbData();
  }
  infiniteFbCounter++;
  if (infiniteFbCounter >= 3) {
    clearInterval(dbIntervalId);
  }
}, 5000);
// Get Pixels From DB ==============================================
// setTimeout(function () {
//     // console.log("in data")
//     var xhr = new XMLHttpRequest();
//     xhr.open('POST', InfiniteAPP_URL, true);
//     xhr.onload = function update() {
//       if (this.readyState == 4 && this.status == 200) {
//         sessionStorage.setItem('infiniteFbBrowserPixel', xhr.response);
//       }
//     };
//     xhr.send(null);
//   }, 5000);

// Meta function ===============================================
!function (f, b, e, v, n, t, s) {
  if (f.fbq) return; n = f.fbq = function () {
    n.callMethod ?
      n.callMethod.apply(n, arguments) : n.queue.push(arguments)
  };
  if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
  n.queue = []; t = b.createElement(e); t.async = !0;
  t.src = v; s = b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t, s)
}(window, document, 'script',
  'https://connect.facebook.net/en_US/fbevents.js');
// End Meta function=========================================
// Snapchat BASE CODE TEMPLATE:
(function (e, t, n) {
  if (e.snaptr) return;
  var a = e.snaptr = function () {
    a.handleRequest ? a.handleRequest.apply(a, arguments) : a.queue.push(arguments);
  };
  a.queue = [];
  var s = 'script', r = t.createElement(s); r.async = !0;
  r.src = n;
  var u = t.getElementsByTagName(s)[0];
  u.parentNode.insertBefore(r, u);
})(window, document, 'https://sc-static.net/scevent.min.js');
// End Snapchat Base Code  Template:

//  TikTok Function ============================================================
DbPixels = JSON.parse(sessionStorage.getItem('infiniteFbBrowserPixel'));
const initializeAndTrackFbPixel = async (DbPixels) => {
  if (DbPixels[0] != undefined) {
    if (DbPixels[0].length != 0 && DbPixels[0] != []) {
      DbPixels[0].forEach(function (pixel) {
        if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
          requestData.event_source_url = `${window.location.origin}?utm_source=${pixel.utm_source}&utm_medium=${pixel.utm_medium}&utm_campaign=${pixel.utm_campaign}`;
        }
        // if (pixel.type != "specific" || (pixel.type == "specific" && (
        //   pixel.regions == null || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket))))) {
        if (pixel.type != "specific" || (pixel.type == "specific" && (
          pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
          fbq('init', pixel.pixel_id);
          fbq('trackSingle', pixel.pixel_id, 'PageView', requestData, {
            eventID: "Infinite FB & Tiktok Pixels {page_viewed}" + sessionStorage.getItem('fbPageViewId')
          });
        }
      })
      sessionStorage.setItem('fbPageViewId', time)
    }
  }
  // Server Event Fire =====================================================
  if (pixel.type != "specific" || (pixel.type == "specific" && (
    pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    var FB_APP_URL = `https://infinitepixeltracking.com/api/web/pixel?account_id=${DbPixels[2].id}`;
    fetch(FB_APP_URL, {
      method: 'POST',
      mode: 'cors',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          clientId: getRandomInt(1, 100),
          context: { document: { location: { href: window.location.origin } }, navigator: {}, window: {} },
          data: undefined,
          id: getRandomInt(1, 100),
          name: "page_viewed",
          timestamp: new Date().toISOString(),
          type: "standard"
        },
        source_url: window.location.origin,
        user_agent: navigator.userAgent,
        user_ip: localStorage.getItem('fbPixeluserIp'),
        fbp: await getCookieValue('_fbp'),
        fbc: await getCookieValue('_fbc'),
        c_user: await getCookieValue('c_user'),
        ttclid: null,
        eventId: sessionStorage.getItem('fbPageViewId'),
      }),
    }).then((data) => {
    }).catch((error) => {
      console.log('Error:', error);
    });
  }
}
const initializeAndTrackTiktokPixel = (DbPixels) => {
  if ((DbPixels[1] != undefined)) {
    if (DbPixels[1].length != 0 && DbPixels[1] != []) {
      DbPixels[1].forEach(function (pixel) {
        !function (w, d, t) {
          w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"], ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++)ttq.setAndDefer(ttq, ttq.methods[i]); ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)ttq.setAndDefer(e, ttq.methods[n]); return e }, ttq.load = function (e, n) { var i = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = i, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {}; var o = document.createElement("script"); o.type = "text/javascript", o.async = !0, o.src = i + "?sdkid=" + e + "&lib=" + t; var a = document.getElementsByTagName("script")[0]; a.parentNode.insertBefore(o, a) };
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
            ttq.load(pixel.pixel_id);
            ttq.page();
          }
        }(window, document, 'ttq');
      })
    }
  }
}
if (DbPixels != null) {
  // if (DbPixels[2].GDPRComplice == "no" || (DbPixels[2].GDPRComplice == "yes" && checkAnalytic.analytics == "yes" || (DbPixels[2].GDPRComplice == "yes" && checkAnalytic.analytics == ""))) {
    // Tiktok BASE CODE TEMPLATE:
    if ((DbPixels[1] != undefined)) {
      if (DbPixels[1].length != 0 && DbPixels[1] != []) {
        DbPixels[1].forEach(function (pixel) {
          !function (w, d, t) {
            w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || []; ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"], ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } }; for (var i = 0; i < ttq.methods.length; i++)ttq.setAndDefer(ttq, ttq.methods[i]); ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++)ttq.setAndDefer(e, ttq.methods[n]); return e }, ttq.load = function (e, n) { var i = "https://analytics.tiktok.com/i18n/pixel/events.js"; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = i, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {}; var o = document.createElement("script"); o.type = "text/javascript", o.async = !0, o.src = i + "?sdkid=" + e + "&lib=" + t; var a = document.getElementsByTagName("script")[0]; a.parentNode.insertBefore(o, a) };
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
              ttq.load(pixel.pixel_id);
              ttq.page();
            }
          }(window, document, 'ttq');

        })
      }
    }
    // End BASE CODE TEMPLATE :

    // Pinterest Base Code Template =========================
    if ((DbPixels[4] != undefined)) {
      if (DbPixels[4].length != 0 && DbPixels[4] != []) {
        DbPixels[4].forEach(function (pixel) {
          if (pixel.conversion_type == "Tag") {
            !function (e) {
              if (!window.pintrk) {
                window.pintrk = function () {
                  window.pintrk.queue.push(Array.prototype.slice.call(arguments))
                }; var
                  n = window.pintrk; n.queue = [], n.version = "3.0"; var
                    t = document.createElement("script"); t.async = !0, t.src = e; var
                      r = document.getElementsByTagName("script")[0];
                r.parentNode.insertBefore(t, r)
              }
            }("https://s.pinimg.com/ct/core.js");
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
              pintrk('load', pixel.pixel_id);
              pintrk('page');
            }
          }
        })
      }
    }
    // End Pinterest Base Code =============================
    // <--------------- Twitter conversion tracking base code ------------------------>
    if ((DbPixels[5] != undefined)) {
      if (DbPixels[5].length != 0 && DbPixels[5] != []) {
        DbPixels[5].forEach(function (pixel) {
          !function (e, t, n, s, u, a) {
            e.twq || (s = e.twq = function () {
              s.exe ? s.exe.apply(s, arguments) : s.queue.push(arguments);
            }, s.version = '1.1', s.queue = [], u = t.createElement(n), u.async = !0, u.src = 'https://static.ads-twitter.com/uwt.js',
              a = t.getElementsByTagName(n)[0], a.parentNode.insertBefore(u, a))
          }(window, document, 'script');
          twq('config', pixel.pixel_id);
        })
      }
    }
    // end Twitter Pixel=============================================
    const isoString = now.toISOString();
    const newString = isoString.slice(0, 19)
    // FB Request General Data ==================================================
    var userData = {
      "client_user_agent": window.location.origin,
    };
    if (localStorage.getItem('fbPixeluserIp')) {
      userData.client_ip_address = localStorage.getItem('fbPixeluserIp');
    }
    if (getCookieValue('_fbp') != null) {
      userData.fbp = getCookieValue('_fbp')
    }
    // if (getCookieValue('_fbc') != null) {
    //   userData.fbc = getCookieValue('_fbc');
    // }
    if (sessionStorage.getItem('fbclid') != null) {
      // userData.fbclid = sessionStorage.getItem('fbclid');
      if (getCookieValue('_fbc') != null) {
        userData.fbc = getCookieValue('_fbc');
      } else {
        userData['fbc'] = "fb.1." + Date.now() + "." + sessionStorage.getItem('fbclid');
      }
    }
    if (getCookieValue('c_user') != null) {
      userData.fb_login_id = getCookieValue('c_user');
    }
    // SnapChat Request General Data =========================================
    var SnapuserData = {
      "client_user_agent": window.location.origin,
    };
    var PintuserData = {
      "client_user_agent": window.location.origin,
    };
    if (localStorage.getItem('fbPixeluserIp')) {
      SnapuserData.client_ip_address = localStorage.getItem('fbPixeluserIp');
      PintuserData.client_ip_address = localStorage.getItem('fbPixeluserIp');
    }
    if (getCookieValue('_scid') != null) {
      SnapuserData.uuid_c1 = getCookieValue('_scid')
    }
    if (sessionStorage.getItem('ScCid')) {
      SnapuserData.click_id = sessionStorage.getItem('ScCid');
    }
    if (getCookieValue('_epik') != null) {
      PintuserData.click_id = getCookieValue('_epik')
    }
    // FB PageView Event ======================================================
    if (DbPixels[0] != undefined) {
      if (DbPixels[0].length != 0 && DbPixels[0] != []) {
        DbPixels[0].forEach(function (pixel) {
          if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
            requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
          }
          // if (pixel.type != "specific" || (pixel.type == "specific" && (
          //   pixel.regions == null || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket))))) {
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
            fbq('init', pixel.pixel_id);
            fbq('trackSingle', pixel.pixel_id, 'PageView', requestData, {
              eventID: "Infinite FB & Tiktok Pixels {page_viewed}" + sessionStorage.getItem('fbPageViewId')
            });
          }
        })
      }
    }
    // Snap PageView Event ===================================================
    if (DbPixels[3] != undefined) {
      if (DbPixels[3].length != 0 && DbPixels[3] != []) {
        DbPixels[3].forEach(function (pixel) {
          if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
            snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
          }
          // snapRrequestData.user_data = SnapuserData;
          snapRrequestData.client_dedup_id = "Infinite FB & Tiktok Pixels {page_viewed}" + sessionStorage.getItem('fbPageViewId');
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
            snaptr('init', pixel.pixel_id, SnapuserData);
            snaptr('track', 'PAGE_VIEW', snapRrequestData);
          }
        })
      }
    }
    // Twitter PageView Event =================================================
    if (DbPixels[5] != undefined) {
      if (DbPixels[5].length != 0 && DbPixels[5] != []) {
        DbPixels[5].forEach(function (pixel) {
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
            twq('event', pixel.pageview_id, {
              conversion_id: "InfinitePixels{page_viewed}" + sessionStorage.getItem('fbPageViewId') ? sessionStorage.getItem('fbPageViewId') : time
            });
          }
        })
      }
    }
    sessionStorage.setItem('fbPageViewId', time);
    // FB addToCart Event ====================================================
    if (!isSafari && DbPixels[2].id != 23033 && DbPixels[2].id != 24146 && DbPixels[2].id != 24263 && DbPixels[2].id != 26918 && DbPixels[2].id != 20441 && DbPixels[2].id != 31467 && DbPixels[2].id != 31410 && DbPixels[2].id != 32327 && DbPixels[2].id != 29195 && DbPixels[2].id != 37002 && DbPixels[2].id != 37068 && DbPixels[2].id != 37985 && DbPixels[2].id != 38126 && DbPixels[2].id != 38228 && DbPixels[2].id != 38240 && DbPixels[2].id != 27459 && DbPixels[2].id != 29438 && DbPixels[2].id != 27901 && DbPixels[2].id != 38750 && DbPixels[2].id !=  39289  && DbPixels[2].id !=  22423 && DbPixels[2].id !=  39229 && DbPixels[2].id !=  39897)  {
      (async function (ns, fetch) {
        if (typeof fetch !== 'function') {
          if (DbPixels[2].id != 15993) {
            openReplacement();
          }
          return;
        }
        ns.fetch = async function () {
          const response = fetch.apply(this, arguments);
          response.then(res => {
            // res.clone().json().then(data => console.log("response Data", data));
            console.log(res.url);
            if ([
              `${window.location.origin}/cart/add`,
              `${window.location.origin}/cart/add.js`,
              `${window.location.origin}/cart/update.js`,
              `${window.location.origin}/cart/change.js`,
              `${window.location.origin}/${window.location.pathname.split("/").slice(1, 2).join("/")}/cart/add`,
              `${window.location.origin}/${window.location.pathname.split("/").slice(1, 2).join("/")}/cart/add.js`,
              `${window.location.origin}/${window.location.pathname.split("/").slice(1, 2).join("/")}/cart/update.js`,
              `${window.location.origin}/${window.location.pathname.split("/").slice(1, 2).join("/")}/cart/change.js`,
            ].includes(res.url.split("?")[0])) {
              res.clone().json().then(data => {
                // Calling Add to Cart (ATC) event
                // if (addToCartEventTriggered == false) {
                //   addToCartEventTriggered = true;
                // For Tiktok ==========================
                // if([`${window.location.origin}/cart/update.js`].includes(res.url) && DbPixels[2].id != 15533){
                if(pageType = "product"){
                if (addToCartEventTriggered == false) {
                  console.log("In fetch");
                  console.log("data", data);
                  if (DbPixels[1].length != 0 && DbPixels[1] != []) {
                    DbPixels[1].forEach(function (pixel) {
                      if (pixel.type != "specific" || (pixel.type == "specific" && (
                        (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(data.product_id.toString())) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(data.product_id.toString()))))) {
                        if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                          InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                          ttq.load(pixel.pixel_id);
                        }
                        ttq.instance(pixel.pixel_id).track('AddToCart', {
                          contents: [
                            {
                              content_id: data.items?.[0] ? data?.items[0].id : data?.id,
                              content_name: data.items?.[0] ? data?.items[0].product_title != undefined ? data?.items[0].product_title : "Default Title" : data.product_title != undefined ? data.product_title : "Default Title",
                              quantity: data.items?.[0] ? data?.items[0].quantity : data.quantity,
                              price: data.items?.[0] ? (data?.items[0].final_price) / 100 : (data.final_price) / 100 ,
                            }],
                          content_type: 'product',
                          value: data.items?.[0] ? (data?.items[0].final_price) / 100 : (data.final_price) / 100,
                          currency: Shopify.currency.active,
                        }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
                      }
                    })
                  }
                  // }
                  // For FB Pixels ===================================
                  if (DbPixels[0].length != 0 && DbPixels[0] != []) {
                    var requestData = {
                      "event_time": time,
                      "event_source_url": window.location.origin,
                      "action_source": "website",
                      "content_ids":data.items?.[0] ? data?.items[0].id : data.id,
                      "content_type": "product_group",
                      "value": data.items?.[0] ? (data?.items[0].final_price) / 100 : (data.final_price) / 100,
                      "currency": Shopify.currency.active,
                      // "contents": [{ "id": data.id, "quantity": data.quantity }],
                      "content_name": data.items?.[0] ? data?.items[0].product_title != undefined ? data.items[0].product_title : "Default Title" : data.product_title != undefined ? data.product_title : "Default Title",
                      "num_items": data.items?.[0] ? data?.items[0].quantity : data.quantity,
                    }
                    DbPixels[0].forEach(function (pixel) {
                      if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                        requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                      }
                      if (pixel.type != "specific" || (pixel.type == "specific" && (
                        (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(data.product_id.toString())) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(data.product_id.toString()))))) {
                        console.log("fb Condition true");
                        fbq('init', pixel.pixel_id);
                        fbq('trackSingle', pixel.pixel_id, 'AddToCart', requestData, {
                          eventID: "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                        });
                      }
                    })
                  }
                  // For SnapChat ====================================
                  if (DbPixels[3].length != 0 && DbPixels[3] != []) {
                    snapRrequestData = {
                      "client_dedup_id": "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                      "event_source_url": window.location.origin,
                      "item_ids": data.items?.[0] ? [data?.items[0].id] : [data.id] ,
                      "item_category": data.items?.[0] ? data?.items[0].product_type : data?.product_type,
                      "price": data.items?.[0] ? (data?.items[0].final_price) / 100 :(data?.final_price) / 100,
                      "currency": Shopify.currency.active,
                      "description": data.items?.[0] ? data?.items[0].product_title != undefined ? data?.items[0].product_title : "Default Title" : data.product_title != undefined ? data.product_title : "Default Title" ,
                      "number_items": data.items?.[0] ? data?.items[0].quantity : data?.quantity,
                    }
                    DbPixels[3].forEach(function (pixel) {
                      if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                        snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                      }
                      // snapRrequestData.user_data = SnapuserData;
                      if (pixel.type != "specific" || (pixel.type == "specific" && (
                        (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(data.product_id.toString())) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(data.product_id.toString()))))) {
                        snaptr('init', pixel.pixel_id, SnapuserData);
                        snaptr('track', 'ADD_CART', snapRrequestData);
                      }
                    })
                  }
                  // For Pinterest ==================================
                  if (DbPixels[4].length != 0 && DbPixels[4] != []) {
                    var pintRrequestData = {
                      "event_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                      "event_source_url": window.location.origin,
                      "value":data.items?.[0] ? (data?.items[0].final_price) / 100 : (data?.final_price) / 100,
                      "currency": Shopify.currency.active,
                      "order_quantity": data.items?.[0] ? data?.items[0].quantity : data?.quantity,
                      "line_items": [{
                        "product_name": data.items?.[0] ? data?.items[0].product_title != undefined ? data?.items[0].product_title : "Default Title" : data?.product_title != undefined ? data?.product_title : "Default Title",
                        "product_id": data.items?.[0] ? data?.items[0].id : data?.id,
                        "product_price": data.items?.[0] ? (data?.items[0].final_price) / 100 : (data?.final_price) / 100,
                        "product_quantity": data.items?.[0] ? data?.items[0].quantity : data?.quantity,
                        "product_category": data.items?.[0] ? data?.items[0].product_type : data?.product_type,
                      }]

                    }
                    DbPixels[4].forEach(function (pixel) {
                      if (pixel.conversion_type == "Tag") {
                        if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                          pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                        }
                        if (pixel.type != "specific" || (pixel.type == "specific" && (
                          (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(data.product_id.toString())) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(data.product_id.toString()))))) {
                          pintrk('load', pixel.pixel_id, PintuserData);
                          pintrk('track', 'AddToCart', pintRrequestData);
                        }
                      }
                    })
                  }
                  // For Twitter Pixels ============================
                  if (DbPixels[5].length != 0 && DbPixels[5] != []) {
                    var requestData = {
                      "value": data.items?.[0] ? (data?.items[0].final_price) / 100 : (data?.final_price) / 100,
                      "currency": Shopify.currency.active,
                      "contents": [{ "content_id": data.items?.[0] ? data?.items[0].id : data?.id, "num_items": data.items?.[0] ? data?.items[0].quantity : data?.quantity, "content_name": data.items?.[0] ? data?.items[0].product_title != undefined ? data?.items[0].product_title : "Default Title" : data?.product_title != undefined ? data?.product_title : "Default Title", "content_price": data.items?.[0] ? (data?.items[0].final_price) / 100 : (data?.final_price) / 100, "content_type": data.items?.[0] ? data?.items[0].product_type : data?.product_type }],
                      conversion_id: "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                    }
                    DbPixels[5].forEach(function (pixel) {
                      if (pixel.type != "specific" || (pixel.type == "specific" && (
                        (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(data.product_id.toString())) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(data.product_id.toString()))))) {
                        twq('event', pixel.addtocart_id, requestData);
                      }
                    })
                  }
                  // ================================================
                  sessionStorage.setItem('fbEventId', time)
                  // }
                }
              }

              });
            }
          });
          return response;
        }
      }(window, window.fetch));
      if (DbPixels[2].id != 15993) {
        const open = window.XMLHttpRequest.prototype.open;
        async function openReplacement() {
          this.addEventListener("load", function () {
            if (["/cart/add.js", "/cart/add"].includes(this._url)) {
              // Calling Add to Cart (ATC) event
              addToCartEventTriggered = true;
              console.log("In XML Add to cart");
              // For Tiktok ==========================
              if (DbPixels[1].length != 0 && DbPixels[1] != []) {
                DbPixels[1].forEach(function (pixel) {
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id)) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id))))) {
                    if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                      InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                      ttq.load(pixel.pixel_id);
                    }
                    ttq.instance(pixel.pixel_id).track('AddToCart', {
                      contents: [
                        {
                          content_id: JSON.parse(this.response).id,
                          content_name: JSON.parse(this.response).product_title != undefined ? JSON.parse(this.response).product_title : "Default Title",
                          quantity: JSON.parse(this.response).quantity,
                          price: (JSON.parse(this.response).final_price) / 100,
                        }],
                      content_type: 'product',
                      value: (JSON.parse(this.response).final_price) / 100,
                      currency: Shopify.currency.active,
                    }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
                  }
                })
              }
              // For FB ======================================
              if (DbPixels[0].length != 0 && DbPixels[0] != []) {
                var requestData = {
                  "event_time": time,
                  "event_source_url": window.location.origin,
                  "action_source": "website",
                  "content_ids": JSON.parse(this.response).id,
                  "content_type": "product_group",
                  "value": (JSON.parse(this.response).final_price) / 100,
                  "currency": Shopify.currency.active,
                  // "contents": [{ "id": JSON.parse(this.response).id, "quantity": JSON.parse(this.response).quantity }],
                  "content_name": JSON.parse(this.response).product_title != undefined ? JSON.parse(this.response).product_title : "Default Title",
                  "num_items": JSON.parse(this.response).quantity,
                }
                DbPixels[0].forEach(function (pixel) {
                  if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                    requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                  }
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id)) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id))))) {
                    fbq('init', pixel.pixel_id);
                    fbq('trackSingle', pixel.pixel_id, 'AddToCart', requestData, {
                      eventID: "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                    });
                  }
                })
              }
              // For SnapChat ===========================================
              if (DbPixels[3].length != 0 && DbPixels[3] != []) {
                var snapRrequestData = {
                  "client_dedup_id": "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                  "event_source_url": window.location.origin,
                  "item_ids": [JSON.parse(this.response).id],
                  "item_category": JSON.parse(this.response).product_type,
                  "price": (JSON.parse(this.response).final_price) / 100,
                  "currency": Shopify.currency.active,
                  "description": JSON.parse(this.response).product_title != undefined ? JSON.parse(this.response).product_title : "Default Title",
                  "number_items": JSON.parse(this.response).quantity,
                }
                DbPixels[3].forEach(function (pixel) {
                  if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                    snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                  }
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id)) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id))))) {
                    snaptr('init', pixel.pixel_id, SnapuserData);
                    snaptr('track', 'ADD_CART', snapRrequestData);
                  }
                })
              }
              // For Pinterest ===========================
              if (DbPixels[4].length != 0 && DbPixels[4] != []) {
                var pintRrequestData = {
                  "event_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                  "event_source_url": window.location.origin,
                  "value": (JSON.parse(this.response).final_price) / 100,
                  "currency": Shopify.currency.active,
                  "order_quantity": JSON.parse(this.response).quantity,
                  "line_items": [{
                    "product_name": JSON.parse(this.response).product_title != undefined ? JSON.parse(this.response).product_title : "Default Title",
                    "product_id": JSON.parse(this.response).id,
                    "product_price": (JSON.parse(this.response).final_price) / 100,
                    "product_quantity": JSON.parse(this.response).quantity,
                    "product_category": JSON.parse(this.response).product_type,
                  }]

                }
                DbPixels[4].forEach(function (pixel) {
                  if (pixel.conversion_type == "Tag") {
                    if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                      pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                    }
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id)) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id))))) {
                      pintrk('load', pixel.pixel_id, PintuserData);
                      pintrk('track', 'AddToCart', pintRrequestData);
                    }
                  }
                })
              }
              // For Twitter ======================================
              if (DbPixels[5].length != 0 && DbPixels[5] != []) {
                var requestData = {
                  "value": (JSON.parse(this.response).final_price) / 100,
                  "currency": Shopify.currency.active,
                  "contents": [{ "conversion_id": JSON.parse(this.response).id, "num_items": JSON.parse(this.response).quantity, "content_name": JSON.parse(this.response).product_title != undefined ? JSON.parse(this.response).product_title : "Default Title", "content_price": (JSON.parse(this.response).final_price) / 100, "content_type": JSON.parse(this.response).product_type }],
                  "conversion_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                }
                DbPixels[5].forEach(function (pixel) {
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id)) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(JSON.parse(this.response).product_id))))) {
                    twq('event', pixel.addtocart_id, requestData);
                  }
                })
              }
              // End  ===================================
              sessionStorage.setItem('fbEventId', time)
            }
            else {
              if (addToCartEventTriggered == false) {
                selectorCall();
              }
            }
          });
          return open.apply(this, arguments);
        }
        window.XMLHttpRequest.prototype.open = openReplacement;
      }
    } else {
      if(DbPixels[2].id != 29195){
        document.addEventListener('click', event => {
          if (event.target.name == "add" || event.target.value == 'Add to cart' || event.target.classList.contains('button--xl')) {
            // Calling Add to Cart (ATC) event
            if (addToCartEventTriggered == false) {
              addToCartEventTriggered = true;
              console.log("In click Selector")
              // For Tiktok ==========================
              if (DbPixels[1] != undefined) {
                if (DbPixels[1].length != 0 && DbPixels[1] != []) {
                  DbPixels[1].forEach(function (pixel) {
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                      if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                        InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                        ttq.load(pixel.pixel_id);
                      }
                      ttq.instance(pixel.pixel_id).track('AddToCart', {
                        contents: [
                          {
                            content_id: sessionStorage.getItem('addToCartId'),
                            content_name: sessionStorage.getItem('addToCartTitle'),
                            quantity: 1,
                            price: sessionStorage.getItem('addToCartValue'),
                          }],
                        content_type: 'product',
                        value: sessionStorage.getItem('addToCartValue'),
                        currency: Shopify.currency.active,
                      }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
                    }
                  })
                }
              }
              // For FB ===================================
              var requestData = {
                "event_time": time,
                "event_source_url": window.location.origin,
                "action_source": "website",
                "content_ids": sessionStorage.getItem('addToCartId'),
                "content_type": "product_group",
                "value": sessionStorage.getItem('addToCartValue'),
                "currency": Shopify.currency.active,
                // "contents": [{ "id": sessionStorage.getItem('addToCartId'), "quantity": "1" }],
                "content_name": sessionStorage.getItem('addToCartTitle'),
                "num_items": 1,
              }
              if (DbPixels[0] != undefined) {
                if (DbPixels[0].length != 0) {
                  DbPixels[0].forEach(function (pixel) {
                    if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                      requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                    }
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                      fbq('init', pixel.pixel_id);
                      fbq('trackSingle', pixel.pixel_id, 'AddToCart', requestData, {
                        eventID: "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                      });
                    }
                  })
                }
              }
              // For Snap ============================
              var snapRrequestData = {
                "client_dedup_id": "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "item_ids": [sessionStorage.getItem('addToCartId')],
                "item_category": productType != undefined ? productType : "product",
                "price": sessionStorage.getItem('addToCartValue'),
                "currency": Shopify.currency.active,
                "description": sessionStorage.getItem('addToCartTitle') != undefined ? sessionStorage.getItem('addToCartTitle') : "Default Title",
                "number_items": 1,
              }
              if (DbPixels[3] != undefined) {
                if (DbPixels[3].length != 0) {
                  DbPixels[3].forEach(function (pixel) {
                    if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                      snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                    }
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartId')))))) {
                      snaptr('init', pixel.pixel_id, SnapuserData);
                      snaptr('track', 'ADD_CART', snapRrequestData);
                    }
                  })
  
                }
              }
              // For Pinterest  ============================
              if (DbPixels[4].length != 0 && DbPixels[4] != []) {
                var pintRrequestData = {
                  "event_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                  "event_source_url": window.location.origin,
                  "value": sessionStorage.getItem('addToCartValue'),
                  "currency": Shopify.currency.active,
                  "order_quantity": 1,
                  "line_items": [{
                    "product_name": sessionStorage.getItem('addToCartTitle') != undefined ? sessionStorage.getItem('addToCartTitle') : "Default Title",
                    "product_id": sessionStorage.getItem('addToCartId'),
                    "product_price": sessionStorage.getItem('addToCartValue'),
                    "product_quantity": 1,
                    "product_category": productType != undefined ? productType : "product",
                  }]
  
                }
                DbPixels[4].forEach(function (pixel) {
                  if (pixel.conversion_type == "Tag") {
                    if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                      pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                    }
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                      pintrk('load', pixel.pixel_id, PintuserData);
                      pintrk('track', 'AddToCart', pintRrequestData);
                    }
                  }
                })
              }
              // For Twitter ===================================
              if (DbPixels[5] != undefined) {
                if (DbPixels[5].length != 0) {
                  var requestData = {
                    "value": sessionStorage.getItem('addToCartValue'),
                    "currency": Shopify.currency.active,
                    "contents": [{ "content_id": sessionStorage.getItem('addToCartId'), "num_items": "1", "content_name": sessionStorage.getItem('addToCartTitle'), "content_price": sessionStorage.getItem('addToCartValue'), "content_type": productType != undefined ? productType : "product" }],
                    "conversion_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                  }
                  DbPixels[5].forEach(function (pixel) {
                    if (pixel.type != "specific" || (pixel.type == "specific" && (
                      (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                      twq('event', pixel.addtocart_id, requestData);
                    }
                  })
                }
              }
              // End ========================================
              sessionStorage.setItem('fbEventId', time)
            }
          }
        });
      }
    }
    async function selectorCall() {
      document.addEventListener('click', event => {
        if (event.target.name == "add" || event.target.value == 'Add to cart') {
          // Calling Add to Cart (ATC) event
          if (addToCartEventTriggered == false) {
            addToCartEventTriggered = true;
            console.log("In selector Call");
            var cartProductName = null;
            var cartValue = null;
            var cartIds = null;
            if (!sessionStorage.getItem('addToCartId')) {
              setInterval(function () {
                if (localStorage.getItem('infinitefbttAddToCart')) {
                  var addToCartInfiniteFbttLocale = JSON.parse(localStorage.getItem('infinitefbttAddToCart'));
                  cartIds = addToCartInfiniteFbttLocale.event.data.cartLine.merchandise.id;
                  cartValue = addToCartInfiniteFbttLocale.event.data.cartLine.cost.totalAmount.amount;
                  cartProductName = addToCartInfiniteFbttLocale.event.data.cartLine.merchandise.product.title;
                  localStorage.removeItem('infinitefbttAddToCart');
                  // For FB ==========================================
                  if (DbPixels[0].length != 0) {
                    if (sessionStorage.getItem('addToCartId') || cartIds != null) {
                      var requestData = {
                        "event_time": time,
                        "event_source_url": window.location.origin,
                        "action_source": "website",
                        "content_ids": sessionStorage.getItem('addToCartId') ? sessionStorage.getItem('addToCartId') : cartIds,
                        "content_type": "product_group",
                        "value": sessionStorage.getItem('addToCartValue') ? sessionStorage.getItem('addToCartValue') : cartValue,
                        "currency": Shopify.currency.active,
                        // "contents": [{ "id": sessionStorage.getItem('addToCartId'), "quantity": "1" }],
                        "content_name": sessionStorage.getItem('addToCartTitle') ? sessionStorage.getItem('addToCartTitle') : cartProductName,
                        "num_items": 1,
                      }
                      DbPixels[0].forEach(function (pixel) {
                        if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                          requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                        }
                        if (pixel.type != "specific" || (pixel.type == "specific" && (
                          (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                          fbq('init', pixel.pixel_id);
                          fbq('trackSingle', pixel.pixel_id, 'AddToCart', requestData, {
                            eventID: "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                          });
                        }
                      })
                    }
                  }
                  // For Tiktok ==========================
                  if (DbPixels[1].length != 0 && DbPixels[1] != []) {
                    DbPixels[1].forEach(function (pixel) {
                      if (pixel.type != "specific" || (pixel.type == "specific" && (
                        (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                        if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                          InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                          ttq.load(pixel.pixel_id);
                        }
                        ttq.instance(pixel.pixel_id).track('AddToCart', {
                          contents: [
                            {
                              content_id: sessionStorage.getItem('addToCartId') ? sessionStorage.getItem('addToCartId') : cartIds,
                              content_name: sessionStorage.getItem('addToCartTitle') ? sessionStorage.getItem('addToCartTitle') : cartProductName,
                              quantity: 1,
                              price: sessionStorage.getItem('addToCartValue') ? sessionStorage.getItem('addToCartValue') : cartValue,
                            }],
                          content_type: 'product',
                          value: sessionStorage.getItem('addToCartValue') ? sessionStorage.getItem('addToCartValue') : cartValue,
                          currency: Shopify.currency.active,
                        }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
                      }
                    })
                  }
                  // For Twitter ==========================================
                  if (DbPixels[5].length != 0) {
                    if (sessionStorage.getItem('addToCartId') || cartIds != null) {
                      var requestData = {
                        "value": sessionStorage.getItem('addToCartValue') ? sessionStorage.getItem('addToCartValue') : cartValue,
                        "currency": Shopify.currency.active,
                        "contents": [{ "content_id": sessionStorage.getItem('addToCartId'), "num_items": "1", "content_name": sessionStorage.getItem('addToCartTitle') ? sessionStorage.getItem('addToCartTitle') : cartProductName, "content_price": sessionStorage.getItem('addToCartValue') ? sessionStorage.getItem('addToCartValue') : cartValue, "content_type" : productType != undefined ? productType : "product" }],
                        "conversion_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId')
                      }
                      DbPixels[5].forEach(function (pixel) {
                        if (pixel.type != "specific" || (pixel.type == "specific" && (
                          (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                            twq('event', pixel.addtocart_id, requestData);
                        }
                      })
                    }
                  }
                  
                  if (!sessionStorage.getItem('addToCartId')) {
                    sessionStorage.setItem('addToCartId', cartId);
                    sessionStorage.setItem('addToCartValue', cartValue);
                    sessionStorage.setItem('addToCartTitle', cartProductName);
                  }
                }
              });
            }

            // For SnapChat  ===================================
            if (DbPixels[3].length != 0) {
              var snapRrequestData = {
                "client_dedup_id": "Infinite FB & Tiktok Pixels {product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "item_ids": [sessionStorage.getItem('addToCartId')],
                "item_category": productType != undefined ? productType : "product",
                "price": sessionStorage.getItem('addToCartValue'),
                "currency": Shopify.currency.active,
                "description": sessionStorage.getItem('addToCartTitle') != undefined ? sessionStorage.getItem('addToCartTitle') : "Default Title",
                "number_items": 1,

              }
              DbPixels[3].forEach(function (pixel) {
                if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                  snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                }
                if (pixel.type != "specific" || (pixel.type == "specific" && (
                  (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                  snaptr('init', pixel.pixel_id, SnapuserData);
                  snaptr('track', 'ADD_CART', snapRrequestData);
                }
              })
            }
            // For Pinterest  =================================
            if (DbPixels[4].length != 0 && DbPixels[4] != []) {
              var pintRrequestData = {
                "event_id": "InfinitePixels{product_added_to_cart}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "value": sessionStorage.getItem('addToCartValue'),
                "currency": Shopify.currency.active,
                "order_quantity": 1,
                "line_items": [{
                  "product_name": sessionStorage.getItem('addToCartTitle') != undefined ? sessionStorage.getItem('addToCartTitle') : "Default Title",
                  "product_id": sessionStorage.getItem('addToCartId'),
                  "product_price": sessionStorage.getItem('addToCartValue'),
                  "product_quantity": 1,
                  "product_category": productType != undefined ? productType : "product",
                }]

              }
              DbPixels[4].forEach(function (pixel) {
                if (pixel.conversion_type == "Tag") {
                  if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                    pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                  }
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                    pintrk('load', pixel.pixel_id, PintuserData);
                    pintrk('track', 'AddToCart', pintRrequestData);
                  }
                }
              })
            }
            // End ============================================
            sessionStorage.setItem('fbEventId', time)
          }
        }
      });
    }
    // FB search Event=================================================
    if (ShopifyAnalytics.meta.page.pageType == "searchresults") {
      let searchString = new URL(location.href).searchParams.get('q');
      // For Tiktok ==========================
      if (DbPixels[1].length != 0 && DbPixels[1] != []) {
        DbPixels[1].forEach(function (pixel) {
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
            if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
              InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
              ttq.load(pixel.pixel_id);
              ttq.page();
            }
            ttq.instance(pixel.pixel_id).track('Search', {
              query: searchString,
            }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
          }
        })
      }
      // For FB ==========================================
      if (DbPixels[0].length != 0 && DbPixels[0] != []) {
        var requestData = {
          "search_string": searchString,
          "event_time": time,
          "event_source_url": window.location.origin,
          "action_source": "website",
        }
        DbPixels[0].forEach(function (pixel) {
          if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
            requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
          }
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions == null || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket))))) {
            fbq('init', pixel.pixel_id);
            fbq('trackSingle', pixel.pixel_id, 'Search', requestData, {
              eventID: "Infinite FB & Tiktok Pixels {search_submitted}" + sessionStorage.getItem('fbEventId')
            });
          }
        })
      }
      // For SnapChat ==================================
      if (DbPixels[3].length != 0 && DbPixels[3] != []) {
        var snapRrequestData = {
          "client_dedup_id": "Infinite FB & Tiktok Pixels {search_submitted}" + sessionStorage.getItem('fbEventId'),
          "search_string": searchString,
          "event_source_url": window.location.origin,
        }
        DbPixels[3].forEach(function (pixel) {
          if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
            snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
          }
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions == null || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket))))) {
            snaptr('init', pixel.pixel_id, SnapuserData);
            snaptr('track', 'SEARCH', snapRrequestData);
          }
        })
      }
      // For Pinterest =================================
      if (DbPixels[4].length != 0 && DbPixels[4] != []) {
        var pintRrequestData = {
          "event_id": "InfinitePixels{search_submitted}" + sessionStorage.getItem('fbEventId'),
          "search_query": searchString,
          "event_source_url": window.location.origin,
        }
        DbPixels[4].forEach(function (pixel) {
          if (pixel.conversion_type == "Tag") {
            if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
              pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
            }
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              pixel.regions != null && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null))) {
              pintrk('load', pixel.pixel_id, PintuserData);
              pintrk('track', 'Search', pintRrequestData);
            }
          }
        });
      }
      // For Twitter ====================================
      if (DbPixels[5].length != 0 && DbPixels[5] != []) {
        DbPixels[5].forEach(function (pixel) {
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            pixel.regions == null || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket))))) {
            twq('event', pixel.search_id, {
              search_string: searchString,
              conversion_id: "InfinitePixels{search_submitted}" + sessionStorage.getItem('fbEventId')
            });
          }
        })
      }
      // End ============================================
      sessionStorage.setItem('fbEventId', time)
    }
    // FB Product Viewd Event ==================================================
    if (ShopifyAnalytics.meta.page.pageType == "product") {
      const productViewdInterval = setInterval(function () {
        if (viewProductEventTriggered == false) {
          viewProductEventTriggered = true;
          if (productId == "") {
            if (localStorage.getItem("infinitefbttProductView")) {
              let viewdata = JSON.parse(localStorage.getItem("infinitefbttProductView"));
              value = viewdata.event.data.productVariant.price.amount;
              productMainId = viewdata.event.data.productVariant.product.id;
              productId = viewdata.event.data.productVariant.id;
              productTitle = viewdata.event.data.productVariant.product.title;
              productType = viewdata.event.data.productVariant.product.type;
              sessionStorage.setItem('addToCartValue', viewdata.event.data.productVariant.price.amount);
              sessionStorage.setItem('addToCartMainId', viewdata.event.data.productVariant.product.id);
              sessionStorage.setItem('addToCartId', viewdata.event.data.productVariant.id);
              sessionStorage.setItem('addToCartTitle', viewdata.event.data.productVariant.product.title);
              sessionStorage.setItem('addToCartType', viewdata.event.data.productVariant.product.type);
              localStorage.removeItem("infinitefbttProductView");
            }
          }
          if (productId != "") {
            // For Tiktok ==========================
            if (DbPixels[1].length != 0 && DbPixels[1] != []) {
              DbPixels[1].forEach(function (pixel) {
                if (pixel.type != "specific" || (pixel.type == "specific" && (
                  (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                  if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                    InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                    ttq.load(pixel.pixel_id);
                    ttq.page();
                  }
                  ttq.instance(pixel.pixel_id).track('ViewContent', {
                    contents: [
                      {
                        content_id: productId,
                        content_name: productTitle,
                        quantity: 1,
                        price: value,
                      }],
                    content_type: 'product',
                    value: value,
                    currency: Shopify.currency.active,
                  }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
                }
              })
            }
            // For FB ==========================================
            if (DbPixels[0].length != 0 && DbPixels[0] != []) {
              if (productId == "") {
                if (localStorage.getItem("infinitefbttProductView")) {
                  let viewdata = JSON.parse(localStorage.getItem("infinitefbttProductView"));
                  value = viewdata.event.data.productVariant.price.amount;
                  productMainId = viewdata.event.data.productVariant.product.id;
                  productId = viewdata.event.data.productVariant.id;
                  productTitle = viewdata.event.data.productVariant.product.title;
                  productType = viewdata.event.data.productVariant.product.type;
                  sessionStorage.setItem('addToCartValue', viewdata.event.data.productVariant.price.amount);
                  sessionStorage.setItem('addToCartMainId', viewdata.event.data.productVariant.product.id);
                  sessionStorage.setItem('addToCartId', viewdata.event.data.productVariant.id);
                  sessionStorage.setItem('addToCartTitle', viewdata.event.data.productVariant.product.title);
                  sessionStorage.setItem('addToCartType', viewdata.event.data.productVariant.product.type);
                  localStorage.removeItem("infinitefbttProductView");
                }
              }
              if (productId != "") {
                var requestData = {
                  "event_time": time,
                  "event_source_url": window.location.origin,
                  "action_source": "website",
                  'content_ids': [productId],
                  "content_type": "product_group",
                  'value': value,
                  "currency": Shopify.currency.active,
                  "contents": [{ "id": productId, "quantity": "1" }],
                  "content_name": productTitle,
                }
                DbPixels[0].forEach(function (pixel) {
                  if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                    requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                  }
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                    console.log("ProductView Done");
                    fbq('init', pixel.pixel_id);
                    fbq('trackSingle', pixel.pixel_id, 'ViewContent', requestData, {
                      eventID: "Infinite FB & Tiktok Pixels {product_viewed}" + sessionStorage.getItem('fbEventId')
                    });
                  }
                })
              }
            }
            // For SnapChat ===================================
            if (DbPixels[3].length != 0 && DbPixels[3] != []) {
              var snapRrequestData = {
                "client_dedup_id": "Infinite FB & Tiktok Pixels {product_viewed}" + sessionStorage.getItem('fbEventId'),
                'item_ids': [productId],
                "item_category": productType != undefined ? productType : "product",
                "description": productTitle,
                'price': value,
                "currency": Shopify.currency.active,
                "number_items": "1"
              }
              DbPixels[3].forEach(function (pixel) {
                if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                  snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                }
                if (pixel.type != "specific" || (pixel.type == "specific" && (
                  (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                  snaptr('init', pixel.pixel_id, SnapuserData);
                  snaptr('track', 'VIEW_CONTENT', snapRrequestData);
                }
              })
            }
            // For Pinterest =================================
            if (DbPixels[4].length != 0 && DbPixels[4] != []) {
              var pintRrequestData = {
                "event_id": "InfinitePixels{product_viewed}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "value": value,
                "currency": Shopify.currency.active,
                "order_quantity": 1,
                "line_items": [{
                  "product_name": productTitle,
                  "product_id": productId,
                  "product_price": value,
                  "product_quantity": 1,
                  "product_category": productType != undefined ? productType : "product",
                }]
              }
              DbPixels[4].forEach(function (pixel) {
                if (pixel.conversion_type == "Tag") {
                  if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                    pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                  }
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                    pintrk('load', pixel.pixel_id, PintuserData);
                    pintrk('track', 'PageVisit', pintRrequestData);
                  }
                }
              })
            }
            // For Twitter ====================================
            if (DbPixels[5].length != 0 && DbPixels[5] != []) {
              if (productId == "") {
                if (localStorage.getItem("infinitefbttProductView")) {
                  let viewdata = JSON.parse(localStorage.getItem("infinitefbttProductView"));
                  value = viewdata.event.data.productVariant.price.amount;
                  productMainId = viewdata.event.data.productVariant.product.id;
                  productId = viewdata.event.data.productVariant.id;
                  productTitle = viewdata.event.data.productVariant.product.title;
                  productType = viewdata.event.data.productVariant.product.type;
                  sessionStorage.setItem('addToCartValue', viewdata.event.data.productVariant.price.amount);
                  sessionStorage.setItem('addToCartMainId', viewdata.event.data.productVariant.product.id);
                  sessionStorage.setItem('addToCartId', viewdata.event.data.productVariant.id);
                  sessionStorage.setItem('addToCartTitle', viewdata.event.data.productVariant.product.title);
                  sessionStorage.setItem('addToCartType', viewdata.event.data.productVariant.product.type);
                  localStorage.removeItem("infinitefbttProductView");
                }
              }
              if (productId != "") {
                DbPixels[5].forEach(function (pixel) {
                  if (pixel.type != "specific" || (pixel.type == "specific" && (
                    (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                    twq('event', pixel.contentview_id, {
                      value: value,
                      currency: Shopify.currency.active,
                      contents: [{
                        content_type: null,
                        content_id: productId,
                        content_name: productTitle,
                        content_price: value,
                        num_items: 1,
                      }],
                      conversion_id: "InfinitePixels{product_viewed}" + sessionStorage.getItem('fbEventId')
                    });

                  }
                })
              }
            }
            // End ============================================
            sessionStorage.setItem('fbEventId', time)
            clearInterval(productViewdInterval);
          }
        }
      }, 1000);
    }
    // FB Collection Viewd Event =========================================
    if (ShopifyAnalytics.meta.page.pageType == "collection") {
      let q = window.location.pathname.split("/")
      if (DbPixels[0].length != 0 && DbPixels[0] != []) {
        var requestData = {
          "event_time": time,
          "event_source_url": window.location.origin,
          "action_source": "website",
          'content_ids': collectionProducts.map(item => item.id),
          "contents": collectionProducts,
        }
        DbPixels[0].forEach(function (pixel) {
          var idsMatch = [];
          if (pixel.productIds != null) {
            idsMatch = collectionProducts.filter((item) => {
              return JSON.parse(pixel.productIds).includes(item.productId);
            });
          }
          if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
            requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
          }
          if (pixel.type != "specific" || (pixel.type == "specific" && (
            (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
            fbq('init', pixel.pixel_id);
            fbq('trackSingle', pixel.pixel_id, 'ViewCategory', requestData, {
              eventID: "Infinite FB & Tiktok Pixels {collection_viewed}" + sessionStorage.getItem('fbEventId')
            });
          }
        })
        sessionStorage.setItem('fbEventId', time)
      }
      // For Pinterest =============================================
      if (DbPixels[4].length != 0 && DbPixels[4] != []) {
        var pintRrequestData = {
          "event_id": "InfinitePixels{collection_viewed}" + sessionStorage.getItem('fbEventId'),
          "event_source_url": window.location.origin,
          "currency": Shopify.currency.active,
          "line_items": collectionProducts.map(item => ({
            "product_name": item.title,
            "product_id": item.id,
            "product_price": item.price,
            "product_quantity": 1,
            "product_category": item.type
          }))
        }
        DbPixels[4].forEach(function (pixel) {
          if (pixel.conversion_type == "Tag") {
            if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
              pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
            }
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
              pintrk('load', pixel.pixel_id, PintuserData);
              pintrk('track', 'ViewCategory', pintRrequestData);
            }
          }
        })
      }
    }
    //  FB Cart View Event =============================================
    if (ShopifyAnalytics.meta.page.pageType == 'cart') {
      if(DbPixels[2].id != 38240){
        if (DbPixels[0].length != 0 && DbPixels[0] != []) {
          DbPixels[0].forEach(function (pixel) {
            var requestData = { "event_source_url": window.location.origin };
            let idsMatch = [];
            let totalValue = 0;
            let productQuantity = 0;
            let cartProducts = [];
            if (pixel.productIds != null) {
              cartItems.map((item) => {
                if (JSON.parse(pixel.productIds).includes(item.product_id)) {
                  idsMatch.push(item.product_id);
                }
              });
            }
            if (pixel.type == "specific" && pixel.productIds != null) {
              cartItems.forEach(product => {
                if (idsMatch.includes(product.product_id)) {
                  cartProducts.push({
                    id: product.id,
                    quantity: product.quantity,
                    title: product.title,
                    price: product.price,
                    type: product.type
                  });
                  totalValue = totalValue + (product.price * product.quantity);
                  productQuantity = productQuantity + product.quantity;
                }
              });
            }
            if (pixel.type != "specific" || pixel.productIds == null) {
              cartItems.forEach(product => {
                cartProducts.push({
                  id: product.id,
                  quantity: product.quantity,
                  title: product.title,
                  price: product.price,
                  type: product.type
                });
                productQuantity = productQuantity + product.quantity;
              })
              totalValue = cartPrice;
            }
            if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
              requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
            }
            requestData = {
              ...requestData,
              "event_time": time,
              "action_source": "website",
              "value": totalValue,
              "currency": Shopify.currency.active,
              'content_ids': cartProducts.map(item => item.id),
              "content_type": "product_group",
              "contents": cartProducts,
              "num_items": cartProducts.reduce((sum, item) => sum + parseInt(item.quantity, 10), 0)
            }
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
              fbq('init', pixel.pixel_id);
              fbq('trackSingle', pixel.pixel_id, 'ViewCart', requestData, {
                eventID: "Infinite FB & Tiktok Pixels {cart_viewed}" + sessionStorage.getItem('fbEventId')
              });
            }
          })
          sessionStorage.setItem('fbEventId', time)
        }
      }
    }
    // Checkout started Event ============================================
    document.addEventListener('click', event => {
      if (event.target.name == "checkout" || event.target.textContent == 'Checkout' || event.target.getAttribute('href') == "/checkout" || event.target.getAttribute('onclick') == "window.location='/checkout'" || event.target.getAttribute('name') == "checkout") {

        // For Tiktok ==============================================
        if (DbPixels[1].length != 0 && DbPixels[1] != []) {
          if (ShopifyAnalytics.meta.page.pageType == 'cart') {
            DbPixels[1].forEach(function (pixel) {
              var tiktokCartProducts = [];
              var idsMatch = [];
              let quantityByEntire = 0;
              let totalValue = 0;
              if (pixel.type == "specific" && pixel.productIds != null) {
                tikTokCart.forEach(product => {
                  if (JSON.parse(pixel.productIds).includes(product.product_id)) {
                    console.log("in Ids match condition");
                    idsMatch.push(product.product_id);
                    tiktokCartProducts.push({
                      content_id: product.content_id,
                      quantity: product.quantity,
                      content_name: product.content_name,
                      price: product.price
                    });
                    quantityByEntire += product.quantity;
                    totalValue = totalValue + (product.price * product.quantity);
                  }
                });
              }
              console.log("tikTokCart", tikTokCart);
              if (pixel.type != "specific" || pixel.productIds == null) {
                console.log("in ids null condition");
                tikTokCart.forEach(product => {
                  idsMatch.push(product.product_id);
                  tiktokCartProducts.push({
                    content_id: product.content_id,
                    quantity: product.quantity,
                    content_name: product.content_name,
                    price: product.price
                  });
                  quantityByEntire += product.quantity;
                  totalValue = cartPrice;
                });
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
                if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                  InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                  console.log("in condition true check pixel id")
                  ttq.load(pixel.pixel_id);
                }
                ttq.instance(pixel.pixel_id).track('InitiateCheckout', {
                  contents: tiktokCartProducts,
                  content_type: 'product_group',
                  value: totalValue,
                  currency: Shopify.currency.active,
                }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
              }
            })
          } else {
            console.log("in else initiate cart")
            DbPixels[1].forEach(function (pixel) {
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                  InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                  ttq.load(pixel.pixel_id);
                }
                ttq.instance(pixel.pixel_id).track('InitiateCheckout', {
                  contents: [{
                    content_id: sessionStorage.getItem('addToCartId'),
                    content_name: sessionStorage.getItem('addToCartTitle'),
                    quantity: 1,
                    price: sessionStorage.getItem('addToCartValue'),
                  }],
                  content_type: 'product_group',
                  value: sessionStorage.getItem('addToCartValue'),
                  currency: Shopify.currency.active,
                }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
              }
            })
          }
        }
        // For FB ====================================================
        if (DbPixels[0].length != 0 && DbPixels[0] != []) {
          var requestData = {};
          DbPixels[0].forEach(function (pixel) {
            let idsMatch = [];
            let totalValue = 0;
            let productQuantity = 0;
            let cartProducts = [];
            if (pixel.productIds != null) {
              cartItems.map((item) => {
                if (JSON.parse(pixel.productIds).includes(item.product_id)) {
                  idsMatch.push(item.product_id);
                }
              });
            }
            if (pixel.type == "specific" && pixel.productIds != null) {
              cartItems.forEach(product => {
                if (idsMatch.includes(product.product_id)) {
                  cartProducts.push({
                    id: product.id,
                    quantity: product.quantity,
                    title: product.title,
                    price: product.price,
                    type: product.type
                  });
                  totalValue = totalValue + (product.price * product.quantity);
                  productQuantity = productQuantity + product.quantity;
                }
              });
            }
            if (pixel.type != "specific" || pixel.productIds == null) {
              cartItems.forEach(product => {
                cartProducts.push({
                  id: product.id,
                  quantity: product.quantity,
                  title: product.title,
                  price: product.price,
                  type: product.type
                });
                totalValue = cartPrice;
                productQuantity = productQuantity + product.quantity;
              })
            }
            if (ShopifyAnalytics.meta.page.pageType == 'cart') {
              requestData = {
                // "event_time": time,
                "event_source_url": window.location.origin,
                "action_source": "website",
                "value": totalValue,
                "currency": Shopify.currency.active,
                'content_ids': cartProducts.map(item => item.id),
                "content_type": "product_group",
                "contents": cartProducts,
                "num_items": cartProducts.reduce((sum, item) => sum + parseInt(item.quantity, 10), 0)
              }
              if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
                fbq('init', pixel.pixel_id);
              }
            }
            else {
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                var requestData = {
                  "event_time": time,
                  "event_source_url": window.location.origin,
                  "action_source": "website",
                  "value": sessionStorage.getItem('addToCartValue'),
                  "currency": Shopify.currency.active,
                  'content_ids': [sessionStorage.getItem('addToCartId')],
                  "content_type": "product_group",
                  "contents": [{
                    id: sessionStorage.getItem('addToCartId'), quantity: 1,
                    title: sessionStorage.getItem('addToCartTitle')
                  }],
                  "num_items": 1
                }
                fbq('init', pixel.pixel_id);
                fbq('trackSingle', pixel.pixel_id, 'InitiateCheckout', requestData, {
                  eventID: "Infinite FB & Tiktok Pixels {checkout_started}" + sessionStorage.getItem('fbEventId')
                });
              }
            }
          })
        }
        // For SnapChat ============================================
        if (DbPixels[3].length != 0 && DbPixels[3] != []) {
          var snapRrequestData = {};
          DbPixels[3].forEach(function (pixel) {
            let idsMatch = [];
            let totalValue = 0;
            let productQuantity = 0;
            let cartProducts = [];
            if (pixel.productIds != null) {
              cartItems.map((item) => {
                if (JSON.parse(pixel.productIds).includes(item.product_id)) {
                  idsMatch.push(item.product_id);
                }
              });
            }
            if (pixel.type == "specific" && pixel.productIds != null) {
              cartItems.forEach(product => {
                if (idsMatch.includes(product.product_id)) {
                  cartProducts.push({
                    id: product.id,
                    quantity: product.quantity,
                    title: product.title,
                    price: product.price,
                    type: product.type
                  });
                  totalValue = totalValue + (product.price * product.quantity);
                  productQuantity = productQuantity + product.quantity;
                }
              });
            }
            if (pixel.type != "specific" || pixel.productIds == null) {
              cartItems.forEach(product => {
                cartProducts.push({
                  id: product.id,
                  quantity: product.quantity,
                  title: product.title,
                  price: product.price,
                  type: product.type
                });
                totalValue = cartPrice;
                productQuantity = productQuantity + product.quantity;
              })
            }
            if (ShopifyAnalytics.meta.page.pageType == 'cart') {
              snapRrequestData = {
                "client_dedup_id": "Infinite FB & Tiktok Pixels {checkout_started}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "item_ids": cartProducts.map(item => item.id),
                "item_category": "product_group",
                "currency": Shopify.currency.active,
                "price": totalValue,
                "description": cartProducts.map(item => item.title),
                "number_items": cartProducts.reduce((sum, item) => sum + parseInt(item.quantity, 10), 0),
              }
              if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
                snaptr('init', pixel.pixel_id, SnapuserData);
                snaptr('track', 'START_CHECKOUT', snapRrequestData);
              }
            }
            else {
              snapRrequestData = {
                "client_dedup_id": "Infinite FB & Tiktok Pixels {checkout_started}" + sessionStorage.getItem('fbEventId'),
                "event_source_url": window.location.origin,
                "item_ids": [sessionStorage.getItem('addToCartId')],
                "item_category": "product_group",
                "currency": Shopify.currency.active,
                "price": sessionStorage.getItem('addToCartValue'),
                "description": sessionStorage.getItem('addToCartTitle'),
                "number_items": 1,
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                snaptr('init', pixel.pixel_id, SnapuserData);
                snaptr('track', 'START_CHECKOUT', snapRrequestData);
              }
            }
          })
        }
        // For Pinterest ==========================================
        if (DbPixels[4].length != 0 && DbPixels[4] != []) {
          if (ShopifyAnalytics.meta.page.pageType == 'cart') {
            var pintRrequestData = {};
            DbPixels[4].forEach(function (pixel) {
              if (pixel.conversion_type == "Tag") {
                let idsMatch = [];
                let totalValue = 0;
                let productQuantity = 0;
                let cartProducts = [];
                if (pixel.productIds != null) {
                  cartItems.map((item) => {
                    if (JSON.parse(pixel.productIds).includes(item.product_id)) {
                      idsMatch.push(item.product_id);
                    }
                  });
                }
                if (pixel.type == "specific" && pixel.productIds != null) {
                  cartItems.forEach(product => {
                    if (idsMatch.includes(product.product_id)) {
                      cartProducts.push({
                        id: product.id,
                        quantity: product.quantity,
                        title: product.title,
                        price: product.price,
                        type: product.type
                      });
                      totalValue = totalValue + (product.price * product.quantity);
                      productQuantity = productQuantity + product.quantity;
                    }
                  });
                }
                if (pixel.type != "specific" || pixel.productIds == null) {
                  cartItems.forEach(product => {
                    cartProducts.push({
                      id: product.id,
                      quantity: product.quantity,
                      title: product.title,
                      price: product.price,
                      type: product.type
                    });
                    totalValue = cartPrice;
                    productQuantity = productQuantity + product.quantity;
                  })
                }
                pintRrequestData = {
                  "event_id": "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId'),
                  "event_source_url": window.location.origin,
                  "value": totalValue,
                  "currency": Shopify.currency.active,
                  "order_quantity": cartProducts.reduce((sum, item) => sum + parseInt(item.quantity, 10), 0),
                  "line_items": cartProducts.map(item => ({
                    "product_name": item.title,
                    "product_id": item.id,
                    "product_price": item.price,
                    "product_quantity": item.quantity,
                    "product_category": item.type
                  }))
                }
                if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                  pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                }
                if (pixel.type != "specific" || (pixel.type == "specific" && (
                  (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
                  pintrk('load', pixel.pixel_id, PintuserData);
                  pintrk('track', 'PageVisit', pintRrequestData);
                }
              }
            })
          } else {
            var pintRrequestData = {
              "event_id": "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId'),
              "event_source_url": window.location.origin,
              "value": sessionStorage.getItem('addToCartValue'),
              "currency": Shopify.currency.active,
              "order_quantity": 1,
              "line_items": [{
                "product_name": sessionStorage.getItem('addToCartTitle'),
                "product_id": sessionStorage.getItem('addToCartId'),
                "product_price": sessionStorage.getItem('addToCartValue'),
                "product_quantity": 1,
              }]
            }
            DbPixels[4].forEach(function (pixel) {
              if (pixel.conversion_type == "Tag") {
                if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                  pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
                }
                if (pixel.type != "specific" || (pixel.type == "specific" && (
                  (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                  pintrk('load', pixel.pixel_id, PintuserData);
                  pintrk('track', 'PageVisit', pintRrequestData);
                }
              }
            })
          }
        }
        // For FB ====================================================
        if (DbPixels[5].length != 0 && DbPixels[5] != []) {
          DbPixels[5].forEach(function (pixel) {
            var requestData = {};
            let idsMatch = [];
            let totalValue = 0;
            let productQuantity = 0;
            let cartProducts = [];
            if (pixel.productIds != null) {
              cartItems.map((item) => {
                if (JSON.parse(pixel.productIds).includes(item.product_id)) {
                  idsMatch.push(item.product_id);
                }
              });
            }
            if (pixel.type == "specific" && pixel.productIds != null) {
              cartItems.forEach(product => {
                if (idsMatch.includes(product.product_id)) {
                  cartProducts.push({
                    content_id: product.id,
                    num_items: product.quantity,
                    content_name: product.title,
                    content_price: product.price,
                    content_type: product.type
                  });
                  totalValue = totalValue + (product.price * product.quantity);
                  productQuantity = productQuantity + product.quantity;
                }
              });
            }
            if (pixel.type != "specific" || pixel.productIds == null) {
              cartItems.forEach(product => {
                cartProducts.push({
                  content_id: product.id,
                  num_items: product.quantity,
                  content_name: product.title,
                  content_price: product.price,
                  content_type: product.type
                });
                totalValue = cartPrice;
                productQuantity = productQuantity + product.quantity;
              })
            }
            if (ShopifyAnalytics.meta.page.pageType == 'cart') {
              requestData = {
                value: totalValue,
                currency: Shopify.currency.active,
                contents: cartProducts,
                conversion_id: "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId')
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && idsMatch.length != 0) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && idsMatch.length != 0)))) {
                twq('event', pixel.checkoutstart_id, requestData);
              }
            }
            else {
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                var requestData = {
                  "value": sessionStorage.getItem('addToCartValue'),
                  "currency": Shopify.currency.active,
                  "contents": [{
                    content_id: sessionStorage.getItem('addToCartId'), content_price: sessionStorage.getItem('addToCartValue'), num_items: 1,
                    content_name: sessionStorage.getItem('addToCartTitle')
                  }],
                  conversion_id: "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId')
                }
                twq('event', pixel.checkoutstart_id, requestData);

              }
            }
          })
        }
        // End =================================================
        sessionStorage.setItem('fbEventId', time)
      }
    });
    document.addEventListener('click', function (event) {
      if (event.target.classList.contains('shopify-payment-button__button')) {
        // For Tiktok ==============================================
        if (DbPixels[1].length != 0 && DbPixels[1] != []) {
          DbPixels[1].forEach(function (pixel) {
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
              if (!InfinitetiktokPixelIdsInitiate.includes(pixel.pixel_id)) {
                InfinitetiktokPixelIdsInitiate.push(pixel.pixel_id);
                ttq.load(pixel.pixel_id);
              }
              ttq.instance(pixel.pixel_id).track('InitiateCheckout', {
                contents: [{
                  content_id: sessionStorage.getItem('addToCartId'),
                  content_name: sessionStorage.getItem('addToCartTitle'),
                  quantity: 1,
                  price: sessionStorage.getItem('addToCartValue'),
                }],
                content_type: 'product_group',
                value: sessionStorage.getItem('addToCartValue'),
                currency: Shopify.currency.active,
              }, { event_id: "InfiniteTiktok" + sessionStorage.getItem('fbEventId') });
            }
          })
        }
        // For FB =====================================================
        if (DbPixels[0].length != 0 && DbPixels[0] != []) {
          var requestData = {
            "event_time": time,
            "event_source_url": window.location.origin,
            "action_source": "website",
            "value": sessionStorage.getItem('addToCartValue'),
            "currency": Shopify.currency.active,
            'content_ids': [sessionStorage.getItem('addToCartId')],
            "content_type": "product_group",
            "contents": [{
              id: sessionStorage.getItem('addToCartId'), quantity: 1,
              title: sessionStorage.getItem('addToCartTitle')
            }],
            "num_items": 1
          }
          DbPixels[0].forEach(function (pixel) {
            if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
              requestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
            }
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
              fbq('init', pixel.pixel_id);
              fbq('trackSingle', pixel.pixel_id, 'InitiateCheckout', requestData, {
                eventID: "Infinite FB & Tiktok Pixels {checkout_started}" + sessionStorage.getItem('fbEventId')
              });
            }
          })
        }
        // For SnapChat ==============================================
        if (DbPixels[3].length != 0 && DbPixels[3] != []) {
          var snapRrequestData = {
            "client_dedup_id": "Infinite FB & Tiktok Pixels {checkout_started}" + sessionStorage.getItem('fbEventId'),
            "event_source_url": window.location.origin,
            "item_ids": [sessionStorage.getItem('addToCartId')],
            "item_category": sessionStorage.getItem('addToCartType') != undefined ? sessionStorage.getItem('addToCartType') : "product",
            "currency": Shopify.currency.active,
            "price": sessionStorage.getItem('addToCartValue'),
            "description": sessionStorage.getItem('addToCartTitle'),
            "number_items": 1,
          }
          DbPixels[3].forEach(function (pixel) {
            if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
              snapRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
            }
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
              snaptr('init', pixel.pixel_id, SnapuserData);
              snaptr('track', 'START_CHECKOUT', snapRrequestData);
            }
          })
        }
        if (DbPixels[4].length != 0 && DbPixels[4] != []) {
          var pintRrequestData = {
            "event_id": "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId'),
            "event_source_url": window.location.origin,
            "value": sessionStorage.getItem('addToCartValue'),
            "currency": Shopify.currency.active,
            "order_quantity": 1,
            "line_items": [{
              "product_name": sessionStorage.getItem('addToCartTitle'),
              "product_id": sessionStorage.getItem('addToCartId'),
              "product_price": sessionStorage.getItem('addToCartValue'),
              "product_quantity": 1,
              "product_category": sessionStorage.getItem('addToCartType') != undefined ? sessionStorage.getItem('addToCartType') : "product"
            }]
          }
          DbPixels[4].forEach(function (pixel) {
            if (pixel.conversion_type == "Tag") {
              if (pixel.utm_source !== undefined && pixel.utm_medium !== undefined && pixel.utm_campaign !== undefined) {
                pintRrequestData.event_source_url = window.location.origin + "?utm_source=" + pixel.utm_source + "&utm_medium=" + pixel.utm_medium + "&utm_campaign=" + pixel.utm_campaign;
              }
              if (pixel.type != "specific" || (pixel.type == "specific" && (
                (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
                pintrk('load', pixel.pixel_id, PintuserData);
                pintrk('track', 'PageVisit', pintRrequestData);
              }
            }
          })
        }
        // For Twitter =====================================================
        if (DbPixels[5].length != 0 && DbPixels[5] != []) {
          var requestData = {
            "value": sessionStorage.getItem('addToCartValue'),
            "currency": Shopify.currency.active,
            "contents": [{
              content_id: sessionStorage.getItem('addToCartId'), content_price: sessionStorage.getItem('addToCartValue'), num_items: 1,
              content_name: sessionStorage.getItem('addToCartTitle')
            }],
            conversion_id: "InfinitePixels{checkout_started}" + sessionStorage.getItem('fbEventId')
          }
          DbPixels[5].forEach(function (pixel) {
            if (pixel.type != "specific" || (pixel.type == "specific" && (
              (pixel.regions == null && pixel.productIds == null) || (pixel.regions && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && pixel.productIds == null) || (pixel.regions == null && pixel.productIds && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId'))) || (pixel.regions && pixel.productIds && JSON.parse(pixel.regions).includes(infinitefbTiktokMarket) && JSON.parse(pixel.productIds).includes(sessionStorage.getItem('addToCartMainId')))))) {
              twq('event', pixel.checkoutstart_id, requestData);
            }
          })
        }
        // End ====================================================
        sessionStorage.setItem('fbEventId', time)
      }
    });

  // }
}