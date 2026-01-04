const Vt = () => {
  try {
    const i = "kaching_local_storage_test";
    return localStorage.setItem(i, i), localStorage.removeItem(i), !0;
  } catch {
    return !1;
  }
}, G = Vt() ? window.localStorage : window.sessionStorage, W = () => new URLSearchParams(window.location.search).get("kaching");
let X;
const Mt = () => (X === void 0 && (X = W() === "off"), X);
let Y;
const H = () => (Y === void 0 && (Y = W() === "debug"), Y);
let Z;
const vt = () => (Z === void 0 && (Z = W() === "dev"), Z);
let tt;
const xt = () => (tt === void 0 && (tt = W() === "info"), tt), $t = async (i, t, e, n, r) => {
  try {
    const a = "kaching_visited_deal_blocks", l = G.getItem(a), s = l ? JSON.parse(l) : [];
    if (s.includes(t))
      return;
    s.push(t), G.setItem(a, JSON.stringify(s)), await fetch("https://bundles-stats.kachingappz.app/impressions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        shopDomain: i,
        dealBlockId: t,
        productId: e,
        abTestVariantId: n,
        sessionId: r
      }),
      keepalive: !0
    });
  } catch (a) {
    console.error(a);
  }
}, k = async (i, t = {}, e = 1) => {
  if (p("sendStorefrontEvent", { name: i, data: t }), Math.random() > e)
    return;
  const n = window.location.href;
  return await fetch(
    "https://storefront-events.kachingappz.app/bundles/events",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        event: { name: i, data: t, url: n, shop: window.Shopify.shop }
      })
    }
  );
};
let ut = !1;
const dt = async (i, t, e, n = 0.1) => {
  if (ut || Math.random() > n || t === "Failed to fetch" || t && (t.includes(
    "Cannot define multiple custom elements with the same tag name"
  ) || t.includes(
    "Failed to execute 'define' on 'CustomElementRegistry'"
  ) || t.includes("CustomElementRegistry.define")))
    return;
  const r = window.location.href, a = window.Shopify.shop;
  return ut = !0, await fetch(
    "https://storefront-events.kachingappz.app/bundles/errors",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        error: { filename: i, message: t, stack: e, url: r, shop: a }
      })
    }
  );
}, Gt = () => {
  const i = ["kaching-bundles.js", "kaching-bundles-block.js"];
  window.addEventListener("error", async function(t) {
    const e = async (n) => {
      const { filename: r, message: a, error: l } = n;
      for (const s of i)
        if (r.includes(s)) {
          if (H() || pt()) {
            p("Error", n);
            return;
          }
          await dt(r, a, l.stack);
        }
    };
    try {
      await e(t);
    } catch (n) {
      console.error(n);
    }
  }), window.addEventListener("unhandledrejection", async function(t) {
    const e = async (n) => {
      if (typeof n.reason != "object")
        return;
      const { message: r, stack: a } = n.reason;
      if (a) {
        for (const l of i)
          if (a.includes(l)) {
            if (H() || pt()) {
              p("Unhandled rejection", n);
              return;
            }
            await dt(l, r, a);
          }
      }
    };
    try {
      await e(t);
    } catch (n) {
      console.error(n);
    }
  });
};
function p(i, t = null) {
  !H() && !vt() || console.debug("[Kaching Bundles]", i, t);
}
function w(i, t = null) {
  !xt() && !H() && !vt() || console.info("[Kaching Bundles]", i, t);
}
const Lt = () => {
  const i = (n) => {
    window.dispatchEvent(new Event(n));
  }, t = history.pushState;
  history.pushState = function(...r) {
    const a = t.apply(this, r);
    return i("pushstate"), i("locationchange"), a;
  };
  const e = history.replaceState;
  history.replaceState = function(...r) {
    const a = e.apply(this, r);
    return i("replacestate"), i("locationchange"), a;
  }, F(window, "popstate", () => {
    i("locationchange");
  });
}, it = (i, t, e, n = 0) => {
  const r = Object.getPrototypeOf(i);
  if (r.hasOwnProperty(t)) {
    const a = Object.getOwnPropertyDescriptor(
      r,
      t
    );
    if (!a.configurable)
      return;
    Object.defineProperty(i, t, {
      configurable: !0,
      get: function(...l) {
        return a.get.apply(this, l);
      },
      set: function(...l) {
        const s = this[t];
        a.set.apply(this, l);
        const o = this[t];
        return typeof e == "function" && setTimeout(e.bind(this, s, o), n), o;
      }
    });
  }
}, D = (i, t = document) => {
  try {
    return t.querySelector(i);
  } catch {
    return null;
  }
}, b = (i, t = document) => {
  try {
    return [...t.querySelectorAll(i)];
  } catch {
    return [];
  }
}, F = (i, t, e) => i.addEventListener(t, e), J = (i) => document.createElement(i), Rt = (i, t) => i && i.classList.add(t), T = (i, t, e) => i.setAttribute(t, e), O = (i) => i.dataset, U = (i) => {
  const t = D(i);
  if (!t)
    return;
  const e = JSON.parse(t.textContent);
  return p("jsonFromElement", e), e;
}, Qt = (i, t) => {
  let e = 0, n = i;
  for (; n !== t && n !== document.body; )
    e++, n = n.parentNode;
  if (n !== t)
    throw new Error(
      "The specified child node is not a descendant of the parent node."
    );
  return e;
}, Ut = (i, t) => {
  if (i === t)
    return i;
  const e = /* @__PURE__ */ new Set();
  let n = i;
  for (; n; )
    e.add(n), n = n.parentElement;
  for (n = t; n; ) {
    if (e.has(n))
      return n;
    n = n.parentElement;
  }
  return document.documentElement;
}, et = (i, t, e = 1 / 0) => {
  let n = null, r = 1 / 0;
  for (const a of t) {
    const l = Ut(i, a), s = Qt(i, l);
    s > e || s < r && (n = a, r = s);
  }
  return n;
}, pt = () => {
  const i = document.currentScript;
  return i ? i.src.includes("kaching-bundles-dev") : !1;
}, K = (i, t = {}) => {
  const e = window.Shopify.routes, r = (e && e.root || "/") + i, a = new URLSearchParams();
  for (const [s, o] of Object.entries(t))
    a.append(s, o);
  const l = a.toString();
  return l ? `${r}?${l}` : r;
}, M = (i, t) => {
  new MutationObserver((n, r) => {
    for (const a of n)
      a.type === "childList" && a.removedNodes.forEach((l) => {
        l.contains(i) && (r.disconnect(), t());
      });
  }).observe(document.body, { childList: !0, subtree: !0 });
}, zt = (i, t) => i.reduce((e, n, r) => {
  const a = Math.floor(r / t);
  return e[a] || (e[a] = []), e[a].push(n), e;
}, []), jt = (i, t = 300, e = 100) => {
  let n = 0;
  const r = () => {
    window.Shopify.analytics ? i() : n < t ? (n++, setTimeout(r, e)) : k(
      "shopify_analytics_missing",
      {
        userAgent: navigator.userAgent
      },
      0.1
    );
  };
  r();
}, Ht = () => {
  const i = /\b__kaching_/, t = ["script", "style"], e = (r) => {
    const a = document.createTreeWalker(r, NodeFilter.SHOW_TEXT, {
      acceptNode: (s) => {
        const o = s.parentElement;
        return !o || t.includes(o.tagName.toLowerCase()) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    let l;
    for (; l = a.nextNode(); ) {
      const s = l.textContent || "";
      if (i.test(s)) {
        const o = l.parentElement;
        if (o.classList.contains("properties-key-value-key"))
          continue;
        if (o.tagName.toLowerCase() === "dt") {
          const c = o.nextElementSibling;
          (c == null ? void 0 : c.tagName.toLowerCase()) === "dd" && (c.style.display = "none");
        }
        o.style.display = "none", k(
          "kaching_property_hidden",
          {
            text: s,
            element: o.tagName
          },
          0.01
        );
      }
    }
  };
  new MutationObserver((r) => {
    for (const a of r)
      for (const l of a.addedNodes)
        l.nodeType === Node.ELEMENT_NODE && e(l);
  }).observe(document.body, {
    childList: !0,
    subtree: !0
  }), e(document.body);
}, Jt = () => {
  const i = document.querySelector('link[href*="kaching-bundles.css"]');
  if (!i) return;
  const t = i.closest(
    'div[data-block-type="liquid"]'
  );
  t && (t.dataset.blockType = "liquid-kaching-fix");
}, L = ({
  country: i,
  language: t
}) => {
  const e = [];
  return i && e.push(`country: ${i}`), t && e.push(`language: ${t}`), e.length > 0 ? `@inContext(${e.join(", ")})` : "";
}, Kt = async (i, {
  productId: t,
  country: e,
  language: n
}) => {
  var a;
  const r = L({ country: e, language: n });
  return ((a = (await i.query(
    `
      query FetchComplementaryProductGIDs($productGID: ID!) ${r} {
        productRecommendations(productId: $productGID, intent: COMPLEMENTARY) {
          id
        }
      }
    `,
    {
      variables: {
        productGID: `gid://shopify/Product/${t}`
      }
    }
  )).productRecommendations) == null ? void 0 : a.map((l) => l.id)) || [];
}, St = async (i, {
  useExternalMetafieldNamespace: t
}) => {
  var n;
  const e = (n = (await i.query(
    `
      query FetchDealBlocks($metafieldNamespace: String!) {
        shop {
          metafield(namespace: $metafieldNamespace, key: "deal_blocks") {
            value
          }
        }
      }
    `,
    {
      variables: {
        metafieldNamespace: "$app:kaching_bundles"
      }
    }
  )).shop.metafield) == null ? void 0 : n.value;
  return e ? JSON.parse(e) : [];
}, Wt = async (i, t, e = 200) => (t = t.filter(Boolean).filter((n) => !n.startsWith("placeholder")), t.length === 0 ? [] : (await i.query(
  `
      query FetchMediaImages($mediaImageIds: [ID!]!, $size: Int!) {
        nodes(ids: $mediaImageIds) {
          ... on MediaImage {
            id
            image {
              url(transform: { maxWidth: $size, maxHeight: $size })
            }
          }
        }
      }
    `,
  {
    variables: {
      mediaImageIds: t,
      size: e
    }
  }
)).nodes.filter(Boolean).map((n) => ({
  gid: n.id,
  url: n.image.url
}))), Xt = async (i, {
  country: t,
  language: e,
  blockVisibility: n,
  excludedProductGIDs: r,
  selectedProductGIDs: a,
  selectedCollectionGIDs: l,
  limit: s = 250
}) => {
  switch (n) {
    case "selected-products":
      return a.slice(0, s);
    case "all-products":
    case "excluded-products": {
      const o = L({ country: t, language: e });
      let c = (await i.query(
        `
          query FetchProductGIDs($limit: Int!) ${o} {
            products(first: $limit) {
              nodes {
                id
              }
            }
          }
        `,
        {
          variables: {
            limit: s
          }
        }
      )).products.nodes.map((d) => d.id);
      return n === "excluded-products" && (c = c.filter(
        (d) => !r.includes(d)
      )), c;
    }
    case "selected-collections": {
      const o = L({ country: t, language: e }), c = (await i.query(
        `
          query FetchCollectionProductGIDs($collectionGIDs: [ID!]!, $limit: Int!) ${o} {
            nodes(ids: $collectionGIDs) {
              ... on Collection {
                products(first: $limit) {
                  nodes {
                    id
                  }
                }
              }
            }
          }
        `,
        {
          variables: {
            collectionGIDs: l,
            limit: s
          }
        }
      )).nodes.filter((d) => d !== null).flatMap(
        (d) => d.products.nodes.map((f) => f.id)
      );
      return Array.from(new Set(c)).slice(0, s);
    }
  }
}, Pt = `
  id
  availableForSale
  price {
    amount
  }
  compareAtPrice {
    amount
  }
  selectedOptions {
    name
    value
  }
  image {
    id
    url(transform: { maxWidth: 200, maxHeight: 200 })
  }
  unitPriceMeasurement {
    quantityUnit
    quantityValue
    referenceUnit
    referenceValue
  }
  sellingPlanAllocations(first: 100) @include(if: $includeSellingPlans) {
    nodes {
      sellingPlan {
        id
      }
      priceAdjustments {
        price {
          amount
        }
      }
    }
  }
  quantityAvailable @include(if: $includeAvailableQuantity)
`, z = async (i, {
  country: t,
  language: e,
  productIds: n,
  includeSellingPlans: r = !0,
  includeAvailableQuantity: a = !0,
  useExternalMetafieldNamespace: l = !1
}) => {
  if (!n.length)
    return [];
  const s = n.map((d) => typeof d == "string" && d.startsWith("gid://") ? d : `gid://shopify/Product/${d}`), o = L({ country: t, language: e });
  let c = (await i.query(
    `
      query FetchProducts($productGIDs: [ID!]!, $includeSellingPlans: Boolean!, $includeAvailableQuantity: Boolean!, $metafieldNamespace: String!) ${o} {
        nodes(ids: $productGIDs) {
          ... on Product {
            id
            handle
            onlineStoreUrl
            availableForSale
            title
            featuredImage {
              url
            }
            options {
              name
              optionValues {
                id
                name
                swatch {
                  color
                  image {
                    previewImage {
                      url(transform: { maxWidth: 200, maxHeight: 200 })
                    }
                  }
                }
              }
            }
            variants(first: 250) {
              nodes {
                ${Pt}
              }
            }
            collections(first: 50) {
              nodes {
                id
              }
            }
            metafield: metafield(namespace: $metafieldNamespace, key: "text") {
              value
            }
            metafield2: metafield(namespace: $metafieldNamespace, key: "text2") {
              value
            }
            metafield3: metafield(namespace: $metafieldNamespace, key: "text3") {
              value
            }
            metafield4: metafield(namespace: $metafieldNamespace, key: "text4") {
              value
            }
            legacy_metafield_text: metafield(namespace: "kaching_bundles", key: "text") {
              value
            }
            legacy_metafield_text2: metafield(namespace: "kaching_bundles", key: "text2") {
              value
            }
            requiresSellingPlan
            sellingPlanGroups(first: 100) @include(if: $includeSellingPlans) {
              nodes {
                sellingPlans(first: 100) {
                  nodes {
                    id
                    name
                    priceAdjustments {
                      adjustmentValue {
                        __typename
                        ... on SellingPlanPercentagePriceAdjustment {
                          adjustmentPercentage
                        }
                        ... on SellingPlanFixedAmountPriceAdjustment {
                          adjustmentAmount {
                            amount
                          }
                        }
                        ... on SellingPlanFixedPriceAdjustment {
                          price {
                            amount
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    `,
    {
      variables: {
        productGIDs: s,
        includeSellingPlans: r,
        includeAvailableQuantity: a,
        metafieldNamespace: l ? "app--2935586817--kaching_bundles" : "$app:kaching_bundles"
      }
    }
  )).nodes.filter(
    (d) => d != null
  );
  return c = await Promise.all(
    c.map(
      (d) => Yt(i, d, {
        includeSellingPlans: r,
        includeAvailableQuantity: a
      })
    )
  ), c.map(Zt);
}, Yt = async (i, t, e) => {
  if (t.variants.nodes.length < 250)
    return t;
  const n = /* @__PURE__ */ new Set(), r = [], a = [], l = async (s) => {
    let o = !0, c = null;
    for (; o; ) {
      const d = await i.query(
        `
          query($productGID: ID!, $cursor: String, $reverse: Boolean, $includeSellingPlans: Boolean!, $includeAvailableQuantity: Boolean!) {
            product(id: $productGID) {
              variants(first: 250, after: $cursor, reverse: $reverse) {
                nodes {
                  ${Pt}
                }
                pageInfo {
                  endCursor
                  hasNextPage
                }
              }
            }
          }
        `,
        {
          variables: {
            productGID: t.id,
            cursor: c,
            reverse: s,
            ...e
          }
        }
      ), { nodes: f, pageInfo: y } = d.product.variants;
      for (const h of f) {
        if (n.has(h.id)) {
          o = !1;
          break;
        }
        n.add(h.id), s ? a.push(h) : r.push(h);
      }
      y.hasNextPage || (o = !1), c = y.endCursor;
    }
  };
  return await Promise.all([
    l(!1),
    l(!0)
  ]), t.variants.nodes = [...r, ...a.reverse()], t;
}, Zt = (i) => {
  var a, l, s, o, c, d, f, y;
  const t = i.variants.nodes.map(
    ({ unitPriceMeasurement: h, ..._ }) => {
      var v, u, m, C, A;
      return {
        id: Number(_.id.split("/").pop()),
        availableForSale: _.availableForSale,
        price: Math.round(Number(_.price.amount) * 100),
        compareAtPrice: _.compareAtPrice ? Math.round(Number(_.compareAtPrice.amount) * 100) : null,
        options: _.selectedOptions.map((g) => g.value),
        imageId: _.image ? Number(_.image.id.split("/").pop()) : null,
        image: ((v = _.image) == null ? void 0 : v.url) || null,
        sellingPlans: ((u = _.sellingPlanAllocations) == null ? void 0 : u.nodes.map((g) => ({
          id: Number(g.sellingPlan.id.split("/").pop()),
          price: g.priceAdjustments.length > 0 ? Math.round(Number(g.priceAdjustments[0].price.amount) * 100) : Math.round(Number(_.price.amount) * 100)
        }))) || [],
        inventoryManagement: null,
        // Storefront API does not return inventory management, only available in liquid
        inventoryPolicy: null,
        // Storefront API does not return inventory policy, only available in liquid
        inventoryQuantity: (m = _.quantityAvailable) != null ? m : null,
        unitPriceQuantityValue: (h == null ? void 0 : h.quantityValue) || null,
        unitPriceQuantityUnit: ((C = h == null ? void 0 : h.quantityUnit) == null ? void 0 : C.toLowerCase()) || null,
        unitPriceReferenceValue: (h == null ? void 0 : h.referenceValue) || null,
        unitPriceReferenceUnit: ((A = h == null ? void 0 : h.referenceUnit) == null ? void 0 : A.toLowerCase()) || null
      };
    }
  ), e = i.options.map((h, _) => {
    const v = h.optionValues.map((u) => {
      var m, C, A, g;
      return {
        id: Number(u.id.split("/").pop()),
        defaultName: u.name,
        name: u.name,
        swatch: {
          color: ((m = u.swatch) == null ? void 0 : m.color) || null,
          image: ((g = (A = (C = u.swatch) == null ? void 0 : C.image) == null ? void 0 : A.previewImage) == null ? void 0 : g.url) || null
        }
      };
    });
    return {
      defaultName: h.name,
      name: h.name,
      position: _ + 1,
      optionValues: te(v, _, t)
    };
  }), n = (h) => {
    const _ = h.priceAdjustments[0];
    if (!_)
      return null;
    const v = _.adjustmentValue;
    switch (v.__typename) {
      case "SellingPlanPercentagePriceAdjustment":
        return {
          type: "percentage",
          value: v.adjustmentPercentage
        };
      case "SellingPlanFixedAmountPriceAdjustment":
        return {
          type: "fixed_amount",
          value: Number(v.adjustmentAmount.amount) * 100
        };
      case "SellingPlanFixedPriceAdjustment":
        return {
          type: "price",
          value: Number(v.price.amount) * 100
        };
      default:
        throw new Error(
          `Unknown price adjustment type: ${v.__typename}`
        );
    }
  }, r = ((a = i.sellingPlanGroups) == null ? void 0 : a.nodes.flatMap(
    (h) => h.sellingPlans.nodes.map((_) => ({
      id: Number(_.id.split("/").pop()),
      name: _.name,
      priceAdjustment: n(_)
    }))
  )) || [];
  return {
    id: Number(i.id.split("/").pop()),
    handle: i.handle,
    url: i.onlineStoreUrl,
    availableForSale: i.availableForSale,
    title: i.title,
    image: ((l = i.featuredImage) == null ? void 0 : l.url) || null,
    collectionIds: i.collections.nodes.map(
      (h) => Number(h.id.split("/").pop())
    ),
    options: e,
    selectedVariantId: Number(
      i.variants.nodes[0].id.split("/").pop()
    ),
    variants: t,
    requiresSellingPlan: i.requiresSellingPlan,
    sellingPlans: r,
    metafields: {
      text: ((s = i.metafield) == null ? void 0 : s.value) || null,
      text2: ((o = i.metafield2) == null ? void 0 : o.value) || null,
      text3: ((c = i.metafield3) == null ? void 0 : c.value) || null,
      text4: ((d = i.metafield4) == null ? void 0 : d.value) || null
    },
    legacyMetafields: {
      kaching_bundles: {
        text: ((f = i.legacy_metafield_text) == null ? void 0 : f.value) || null,
        text2: ((y = i.legacy_metafield_text2) == null ? void 0 : y.value) || null
      }
    }
  };
}, te = (i, t, e) => i.filter((n) => e.filter(
  (r) => r.options[t] === n.name
).length > 0), ee = async (i, t, e) => {
  const n = t.map((a) => `gid://shopify/Product/${a}`), r = L({
    country: e == null ? void 0 : e.country,
    language: e == null ? void 0 : e.language
  });
  return (await i.query(
    `
      query FetchProductsInDefaultLanguage($productGIDs: [ID!]!) ${r} {
        nodes(ids: $productGIDs) {
          ... on Product {
            id
            options {
              name
              optionValues {
                id
                name
              }
            }
          }
        }
        localization {
          country {
            isoCode
          }
          language {
            isoCode
          }
        }
      }
    `,
    {
      variables: {
        productGIDs: n
      }
    }
  )).nodes.filter((a) => a != null).map(ne);
}, ne = (i) => {
  const t = i.options.map(
    (e, n) => ({
      defaultName: e.name,
      position: n + 1,
      optionValues: e.optionValues.map((r) => ({
        id: Number(r.id.split("/").pop()),
        defaultName: r.name
      }))
    })
  );
  return {
    id: Number(i.id.split("/").pop()),
    options: t
  };
}, ie = (i) => [
  ...re(i),
  ...ae(i),
  ...se(i),
  ...oe(i),
  ...le(i),
  ...ce(i),
  ...ue(i)
].filter((t) => t != null && !t.includes("placeholder")), re = (i) => i.dealBars.map((t) => t.mediaImageGID).filter((t) => t != null), ae = (i) => i.dealBars.map(
  ({ freeGifts: t }) => (t || []).map((e) => e.mediaImageGID)
).reduce((t, e) => t.concat(e), []).filter((t) => t != null), se = (i) => i.dealBars.map(({ upsells: t }) => (t || []).map((e) => e.mediaImageGID)).reduce((t, e) => t.concat(e), []).filter((t) => t != null), oe = (i) => i.swatchOptions ? i.swatchOptions.reduce((t, e) => {
  const n = e.images.map((r) => r.mediaImageGID).filter((r) => r != null);
  return [...t, ...n];
}, []) : [], le = (i) => {
  if (!i.collectionBreaksEnabled || !i.collectionBreaks)
    return [];
  const t = i.collectionBreaks.mediaImageGID;
  return t ? [t] : [];
}, ce = (i) => {
  var t, e;
  return i.progressiveGifts ? [
    ...((t = i.progressiveGifts.gifts) == null ? void 0 : t.map((n) => n.mediaImageGID)) || [],
    (e = i.progressiveGifts.style) == null ? void 0 : e.lockedMediaImageGID
  ].filter((n) => n != null) : [];
}, ue = (i) => !i.checkboxUpsellsEnabled || !i.checkboxUpsells ? [] : i.checkboxUpsells.upsells.map((t) => t.mediaImageGID).filter((t) => t != null), de = (i) => {
  const t = [
    ...pe(i),
    ...he(i),
    ...fe(i),
    ...me(i),
    ...ge(i),
    ..._e(i)
  ];
  return Array.from(new Set(t.filter((e) => e != null)));
}, pe = (i) => i.dealBars.flatMap(
  ({ freeGifts: t }) => t ? t.map((e) => e.productGID) : []
).filter((t) => t != null), he = (i) => {
  var t;
  return i.progressiveGiftsEnabled ? ((t = i.progressiveGifts) == null ? void 0 : t.gifts.map((e) => e.productGID).filter((e) => e != null)) || [] : [];
}, fe = (i) => i.dealBars.flatMap(({ upsells: t }) => t ? t.map((e) => e.productGID) : []).filter((t) => t != null), me = (i) => i.dealBars.filter((t) => t.dealBarType === "bundle").flatMap(
  ({ bundleProducts: t }) => t ? t.map((e) => e.productGID) : []
).filter((t) => t != null).filter((t) => t !== "default"), ge = (i) => !i.checkboxUpsellsEnabled || !i.checkboxUpsells ? [] : i.checkboxUpsells.upsells.map((t) => t.productGID).filter((t) => t != null), _e = (i) => i.dealBars.filter((t) => t.dealBarType === "sku").flatMap(({ productGID: t }) => t ? [t] : []);
class N {
  constructor(t, e) {
    this.storefrontApiVersion = "2025-10", this.storefrontAccessToken = e, this.shopifyDomain = t;
  }
  async query(t, e) {
    var s, o;
    const n = (s = e == null ? void 0 : e.variables) != null ? s : {};
    let r = `https://${this.shopifyDomain}/api/${this.storefrontApiVersion}/graphql.json`;
    const a = (o = t.match(/query\s+(\w+)/)) == null ? void 0 : o[1];
    a && (r += `?operation_name=${a}`);
    const l = await (await fetch(r, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": this.storefrontAccessToken
      },
      body: JSON.stringify({
        query: t,
        variables: n
      })
    })).text();
    if (!l)
      throw new Error("Empty graphql response");
    return JSON.parse(l).data;
  }
}
class Tt extends Error {
  constructor(t) {
    super(t), this.name = "CartFetchError";
  }
}
const st = "kaching_session_id", ye = async () => {
  try {
    be();
    const i = R();
    await we() !== i && await ve(i);
  } catch (i) {
    if (i instanceof Tt)
      console.error(i);
    else
      throw i;
  }
}, be = () => {
  const i = new URL(window.location.href), t = new URLSearchParams(i.search), e = t.get("preview_kaching_session_id");
  e && (G.setItem(st, e), t.delete("preview_kaching_session_id"), i.search = t.toString(), window.history.replaceState({}, "", i.toString()));
}, R = () => G.getItem(st) || ke(), ke = () => {
  const i = Ce();
  return G.setItem(st, i), i;
}, Ce = () => typeof crypto != "undefined" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : Ie(), Ie = () => "10000000-1000-4000-8000-100000000000".replace(
  /[018]/g,
  (i) => (+i ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +i / 4).toString(16)
), we = async () => {
  const i = await fetch(K("cart.js"));
  if (!i.ok)
    throw new Tt("Failed to fetch cart");
  return (await i.json()).attributes._kaching_session_id;
}, ve = async (i) => await fetch(K("cart/update.js"), {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    attributes: {
      _kaching_session_id: i
    }
  })
}), At = (i, t) => {
  const e = i.slice(-1);
  return parseInt(e, 16) % t + 1;
};
let x, V = null, Dt, Et = [];
const Se = async (i) => {
  Et = i;
}, Bt = async () => {
  if (V)
    return V;
  V = (async () => {
    if (!x.storefrontAccessToken)
      return;
    const i = new N(
      x.shopifyDomain,
      x.storefrontAccessToken
    );
    Dt = await St(i, {
      useExternalMetafieldNamespace: !1
    });
  })();
  try {
    await V;
  } catch (i) {
    throw V = null, i;
  }
}, Pe = async () => {
  var e;
  await Bt();
  const i = Dt.filter((n) => {
    if (!n.abTestVariantId)
      return !0;
    const r = R(), a = At(
      r,
      n.abTestVariantsCount
    );
    return n.abTestVariantNumber === a;
  }), t = (e = Et.find(
    (n) => n.locale === x.locale
  )) == null ? void 0 : e.translations;
  return i.map((n) => {
    const r = (t == null ? void 0 : t.dealBlocks[n.id]) || {};
    return Te(n, r);
  });
}, Te = (i, t) => {
  var h, _, v;
  const e = (u) => {
    switch (u.dealBarType) {
      case void 0:
      case "quantity-break":
        return n(u);
      case "bxgy":
        return r(u);
      case "bundle":
        return a(u);
      case "subscription":
        return l(u);
      case "sku":
        return s(u);
      default:
        return null;
    }
  }, n = (u) => ({
    id: u.id,
    title: t[u.title] || u.title,
    mediaImageGID: u.mediaImageGID,
    freeGifts: [
      ...c(u.freeGifts),
      ...d(u.id, i.progressiveGifts)
    ],
    upsells: f(u.upsells),
    dealBarType: "quantity-break",
    quantity: Number(u.quantity),
    discount: nt(u.discountType, u.discountValue)
  }), r = (u) => ({
    id: u.id,
    title: t[u.title] || u.title,
    mediaImageGID: u.mediaImageGID,
    freeGifts: c(u.freeGifts),
    upsells: f(u.upsells),
    dealBarType: "bxgy",
    buyQuantity: Number(u.buyQuantity),
    getQuantity: Number(u.getQuantity)
  }), a = (u) => ({
    id: u.id,
    title: t[u.title] || u.title,
    mediaImageGID: u.mediaImageGID,
    freeGifts: c(u.freeGifts),
    upsells: f(u.upsells),
    dealBarType: "bundle",
    bundleProducts: o(u.bundleProducts)
  }), l = (u) => ({
    id: u.id,
    title: t[u.title] || u.title,
    mediaImageGID: u.mediaImageGID,
    freeGifts: c(u.freeGifts),
    upsells: [],
    dealBarType: "subscription"
  }), s = (u) => ({
    id: u.id,
    title: t[u.title] || u.title,
    mediaImageGID: u.mediaImageGID,
    freeGifts: c(u.freeGifts),
    upsells: f(u.upsells),
    dealBarType: "sku"
  }), o = (u) => u.map((m) => ({
    id: m.id,
    productId: m.productGID === "default" ? "default" : B(m.productGID),
    variantId: m.variantGID ? B(m.variantGID) : null,
    quantity: Number(m.quantity),
    discount: nt(
      m.discountType,
      m.discountValue
    )
  })), c = (u) => u ? u.filter((C) => C.productGID).map((C) => {
    var A, g;
    return {
      id: C.id,
      productId: B(C.productGID),
      variantId: C.variantGIDs && ((A = C.variantGIDs) != null && A[0]) ? B(C.variantGIDs[0]) : null,
      variantIds: C.variantGIDs ? C.variantGIDs.map(B) : null,
      quantity: Number(C.quantity),
      applyOnlyForSubscriptions: (g = C.applyOnlyForSubscriptions) != null ? g : !1
    };
  }) : [], d = (u, m) => {
    if (!m)
      return [];
    const C = i.dealBars.findIndex((I) => I.id === u);
    return m.gifts.filter((I) => I.giftType === "product").filter((I) => I.productGID).filter(
      (I) => C + 1 >= I.unlockAtBar
    ).map((I) => ({
      id: I.id,
      productId: B(I.productGID),
      variantId: null,
      variantIds: null,
      quantity: 1,
      applyOnlyForSubscriptions: !1
    }));
  }, f = (u) => u ? u.map((m) => ({
    id: m.id,
    productId: m.productGID ? B(m.productGID) : null,
    variantId: m.variantGIDs && m.variantGIDs[0] ? B(m.variantGIDs[0]) : null,
    variantIds: m.variantGIDs ? m.variantGIDs.map(B) : null,
    quantity: Number(m.quantity),
    discount: nt(m.discountType, m.discountValue)
  })) : [];
  return {
    id: i.id,
    nanoId: i.nanoId,
    collectionBreaksEnabled: (h = i.collectionBreaksEnabled) != null ? h : !1,
    differentVariantsEnabled: i.differentVariantsEnabled,
    marketId: (_ = i.marketId) != null ? _ : null,
    currency: (v = i.currency) != null ? v : null,
    dealBars: i.dealBars.filter((u) => "showAsSoldOutEnabled" in u ? !u.showAsSoldOutEnabled : !0).map(e).filter((u) => u !== null)
  };
}, nt = (i, t) => !i || i === "default" ? null : {
  type: i,
  value: Number(t)
}, B = (i) => Number(i.split("/").pop()), Ae = (i) => (x = i, {
  fetchDeals: Pe
});
function ht(i) {
  const t = i.properties && typeof i.properties == "object" ? i.properties : {};
  ot(t);
  const e = {
    id: Number(i.id),
    quantity: Number(i.quantity) || 1,
    properties: t
  };
  return i.selling_plan && (e.selling_plan = Number(i.selling_plan)), i.parent_id && (e.parent_id = Number(i.parent_id)), e;
}
function ot(i) {
  if (!i.__kaching_bundles) return;
  const t = i.__kaching_bundles;
  if (typeof t == "string")
    try {
      const e = atob(t);
      JSON.parse(e), i.__kaching_bundles = e;
    } catch {
    }
}
function ft(i) {
  try {
    return JSON.parse(i), !1;
  } catch {
    return !0;
  }
}
function mt(i) {
  const t = new URLSearchParams(i), e = new FormData();
  return t.forEach((n, r) => {
    e.append(r, n);
  }), e;
}
function De(i) {
  const t = new URLSearchParams();
  return i.forEach((e, n) => {
    t.append(n, e);
  }), t.toString();
}
function gt(i) {
  return Array.from(i.keys()).some(
    (e) => e.startsWith("items[")
  ) ? Be(i) : Ee(i);
}
function Ee(i) {
  const t = i.get("id");
  if (!t)
    return k("intercept_cart_request_error", {
      type: "processing",
      error: "Missing item id in form data",
      body: i
    }), null;
  const e = {};
  i.forEach((l, s) => {
    const o = s.match(/^properties\[(.+)\]$/);
    o && (e[o[1]] = l);
  }), ot(e);
  const n = {
    id: Number(t),
    quantity: Number(i.get("quantity")) || 1,
    properties: e
  }, r = i.get("selling_plan");
  r && (n.selling_plan = Number(r));
  const a = i.get("parent_id");
  return a && (n.parent_id = Number(a)), [n];
}
function Be(i) {
  const t = /* @__PURE__ */ new Map();
  if (i.forEach((n, r) => {
    const a = r.match(/^items\[(\d+)\]\[(.+)\]$/);
    if (!a) return;
    const l = Number(a[1]), s = a[2];
    t.has(l) || t.set(l, { properties: {} });
    const o = t.get(l);
    switch (s) {
      case "id":
        o.id = Number(n);
        break;
      case "quantity":
        o.quantity = Number(n);
        break;
      case "selling_plan":
        o.selling_plan = Number(n);
        break;
      case "parent_id":
        o.parent_id = Number(n);
        break;
      default: {
        const c = s.match(/^properties\]\[(.+)$/);
        c && (o.properties[c[1]] = n);
      }
    }
  }), t.size === 0) return null;
  const e = [];
  for (const [, n] of t) {
    if (!n.id) continue;
    ot(n.properties);
    const r = {
      id: n.id,
      quantity: n.quantity || 1,
      properties: n.properties
    };
    n.selling_plan && (r.selling_plan = n.selling_plan), n.parent_id && (r.parent_id = n.parent_id), e.push(r);
  }
  return e.length > 0 ? e : null;
}
function _t(i, t) {
  const e = new FormData();
  if (i.forEach((n, r) => {
    qe(r) || e.append(r, n);
  }), t.length === 1) {
    const n = t[0];
    if (e.append("id", String(n.id)), e.append("quantity", String(n.quantity)), n.selling_plan && e.append("selling_plan", String(n.selling_plan)), n.parent_id && e.append("parent_id", String(n.parent_id)), n.properties)
      for (const [r, a] of Object.entries(n.properties))
        e.append(`properties[${r}]`, String(a));
  } else
    t.forEach(
      (n, r) => Ne(e, n, r)
    );
  return e;
}
function qe(i) {
  return ["id", "quantity", "selling_plan", "parent_id"].includes(i) || i.startsWith("properties[") || i.startsWith("items[");
}
function Ne(i, t, e) {
  if (i.append(`items[${e}][id]`, String(t.id)), i.append(`items[${e}][quantity]`, String(t.quantity)), t.selling_plan && i.append(`items[${e}][selling_plan]`, String(t.selling_plan)), t.parent_id && i.append(`items[${e}][parent_id]`, String(t.parent_id)), t.properties)
    for (const [n, r] of Object.entries(t.properties))
      i.append(`items[${e}][properties][${n}]`, String(r));
}
function Fe(i) {
  try {
    const t = JSON.parse(i);
    return !t || typeof t != "object" ? (k("intercept_cart_request_error", {
      type: "processing",
      error: "Failed to parse JSON body",
      body: i
    }), null) : Array.isArray(t.items) ? t.items.filter(
      (e) => e && typeof e == "object" && "id" in e
    ).map((e) => ht(e)) : t.id ? [ht(t)] : null;
  } catch {
    return k("intercept_cart_request_error", {
      type: "processing",
      error: "Failed to parse JSON body",
      body: i
    }), null;
  }
}
function Oe(i, t) {
  try {
    const e = JSON.parse(i), n = [
      "id",
      "quantity",
      "selling_plan",
      "parent_id",
      "properties"
    ], r = {};
    for (const [a, l] of Object.entries(e))
      !n.includes(a) && a !== "items" && (r[a] = l);
    return t.length === 1 ? Object.assign(r, t[0]) : r.items = t, JSON.stringify(r);
  } catch {
    return t.length === 1 ? JSON.stringify(t[0]) : JSON.stringify({ items: t });
  }
}
const yt = /* @__PURE__ */ new WeakMap();
class Ve {
  constructor() {
    this._registeredDeals = /* @__PURE__ */ new Map(), this._fallbackDeal = null, this._fallbackDealTimeout = null, this._enabled = !1;
  }
  registerDeal(t, e, n) {
    const r = this._registeredDeals.get(t) || [];
    r.push({ getItems: n, product: e }), this._registeredDeals.set(t, r), p("CartInterceptor deal registered", {
      dealId: t,
      totalDeals: r.length
    }), !this._enabled && (this._enabled = !0, this._interceptFetchRequests(), this._interceptXHRRequests(), this._interceptCartFormSubmits(), p("CartInterceptor enabled"));
  }
  setFallbackDeal(t, e) {
    p("CartInterceptor fallback deal set", { dealId: t }), this._fallbackDealTimeout && clearTimeout(this._fallbackDealTimeout), this._fallbackDeal = { dealId: t, product: e }, this._fallbackDealTimeout = window.setTimeout(() => {
      this._fallbackDeal = null, this._fallbackDealTimeout = null;
    }, 2e3);
  }
  _interceptFetchRequests() {
    const t = window.fetch.bind(window);
    window.fetch = async (e, n) => {
      var a, l;
      const r = this._getModifiedBody(e, n == null ? void 0 : n.body);
      if (r) {
        w("Intercepting cart/add request, merging bundle items"), k(
          "intercept_cart_request",
          {
            type: "fetch",
            theme: (a = window.Shopify.theme) == null ? void 0 : a.schema_name
          },
          0.01
        );
        try {
          return await t(e, { ...n, body: r });
        } catch (s) {
          return p("Modified request failed, retrying with original", { error: s }), k("intercept_cart_request_error", {
            type: "fetch",
            theme: (l = window.Shopify.theme) == null ? void 0 : l.schema_name,
            error: s instanceof Error ? s.message : String(s)
          }), t(e, n);
        }
      }
      return t(e, n);
    };
  }
  _interceptXHRRequests() {
    const t = XMLHttpRequest.prototype.open, e = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function(n, r, a = !0, l, s) {
      return yt.set(this, r), t.call(this, n, r, a, l, s);
    }, XMLHttpRequest.prototype.send = function(n) {
      var a, l;
      const r = yt.get(this);
      if (r) {
        const s = rt._getModifiedBody(r, n);
        if (s) {
          w("Intercepting XHR cart/add request, merging bundle items"), k("intercept_cart_request", {
            type: "xhr",
            theme: (a = window.Shopify.theme) == null ? void 0 : a.schema_name
          });
          try {
            return e.call(this, s);
          } catch (o) {
            return p("Modified XHR request failed, retrying with original", {
              error: o
            }), k("intercept_cart_request_error", {
              type: "xhr",
              theme: (l = window.Shopify.theme) == null ? void 0 : l.schema_name,
              error: o instanceof Error ? o.message : String(o)
            }), e.call(this, n);
          }
        }
      }
      return e.call(this, n);
    };
  }
  _interceptCartFormSubmits() {
    const t = async (e) => {
      var s, o;
      if (e.defaultPrevented || !(e.target instanceof HTMLFormElement))
        return;
      const n = e.target, r = n.action;
      if (!r.includes("/cart/add"))
        return;
      const a = new FormData(n);
      if (this._getModifiedBody(r, a)) {
        e.preventDefault(), k("intercept_cart_request", {
          type: "form",
          theme: (s = window.Shopify.theme) == null ? void 0 : s.schema_name
        });
        try {
          const c = await fetch(r, {
            method: "POST",
            body: a
          });
          if (!c.ok)
            throw new Error(`HTTP ${c.status}`);
          window.location.href = "/cart";
        } catch (c) {
          p("Fetch request failed, submitting original form", {
            error: c
          }), k("intercept_cart_request_error", {
            type: "form",
            theme: (o = window.Shopify.theme) == null ? void 0 : o.schema_name,
            error: c instanceof Error ? c.message : String(c)
          }), n.submit();
        }
      }
    };
    document.addEventListener("submit", t), setTimeout(() => {
      document.removeEventListener("submit", t), document.addEventListener("submit", t);
    }, 3e3);
  }
  _getModifiedBody(t, e) {
    try {
      const n = typeof t == "string" ? t : t instanceof URL ? t.href : t.url;
      if (!this._isInterceptableUrl(n))
        return null;
      if (p("Request body", e), typeof e != "string" && !(e instanceof FormData))
        return k("intercept_cart_request_error", {
          type: "processing",
          error: "Invalid body type"
        }), null;
      const r = this._parseOriginalItems(e);
      if (p("Original items", r), !r)
        return null;
      const a = this._findBundleItems(r);
      if (p("Bundle items", a), !a)
        return null;
      const l = this._mergeItems(r, a);
      if (p("Merged items", l), JSON.stringify(r) === JSON.stringify(l))
        return null;
      const s = this._updateBody(e, l);
      return p("Updated body", s), s;
    } catch (n) {
      return p("CartInterceptor error, falling back to original request", {
        error: n
      }), k("intercept_cart_request_error", {
        type: "processing",
        error: n instanceof Error ? n.message : String(n)
      }), null;
    }
  }
  _isInterceptableUrl(t) {
    return t.includes("cart/add") && !t.includes("kaching_bundles=true") && !t.includes("kaching-cart=true");
  }
  _parseOriginalItems(t) {
    if (t instanceof FormData)
      return gt(t);
    if (ft(t)) {
      const e = mt(t);
      return gt(e);
    }
    return Fe(t);
  }
  _findBundleItems(t) {
    var l, s;
    const e = t.find(
      (o) => o.properties.__kaching_bundles
    ), n = e ? JSON.parse(e.properties.__kaching_bundles).deal : (l = this._fallbackDeal) == null ? void 0 : l.dealId;
    if (!n)
      return null;
    const r = this._fallbackDeal;
    if (!e && r) {
      if (!t.some(
        (c) => r.product.variants.some((d) => d.id === c.id)
      ))
        return null;
      k("fallback_deal_used", {
        theme: (s = window.Shopify.theme) == null ? void 0 : s.schema_name
      });
    }
    const a = this._registeredDeals.get(n);
    if (!(a != null && a.length))
      return p("No registered deals found", { dealId: n }), null;
    for (const { getItems: o, product: c } of a) {
      const d = o();
      if (e ? d.some(
        (y) => t.some(
          (h) => h.id === y.id && h.properties.__kaching_bundles === y.properties.__kaching_bundles
        )
      ) : d.length > 0 && c.id === (r == null ? void 0 : r.product.id)) return d;
    }
    return p("No matching items found for deal", { dealId: n }), null;
  }
  _mergeItems(t, e) {
    t = t.map((s) => ({
      ...s
    }));
    const n = t.find(
      (s) => s.properties.__kaching_bundles
    );
    if (!n && this._fallbackDeal) {
      const s = t.filter(
        (o) => !this._fallbackDeal.product.variants.some((c) => c.id === o.id) && !e.some((c) => c.id === o.id)
      );
      return [...e, ...s];
    }
    const r = {};
    if (n) {
      for (const [o, c] of Object.entries(n.properties))
        o !== "__kaching_bundles" && (r[o] = c);
      const s = e.find(
        (o) => o.id === n.id && o.properties.__kaching_bundles === n.properties.__kaching_bundles
      );
      s && (n.quantity = s.quantity, s.selling_plan && (n.selling_plan = s.selling_plan));
    }
    return [...e.filter(
      (s) => !t.some(
        (o) => o.id === s.id && o.properties.__kaching_bundles === s.properties.__kaching_bundles
      )
    ).map((s) => {
      const o = JSON.parse(
        s.properties.__kaching_bundles
      );
      return o != null && o.main ? {
        ...s,
        properties: {
          ...r,
          ...s.properties
        }
      } : s;
    }), ...t];
  }
  _updateBody(t, e) {
    if (t instanceof FormData)
      return _t(t, e);
    if (ft(t)) {
      const n = mt(t), r = _t(n, e);
      return De(r);
    }
    return Oe(t, e);
  }
}
const rt = new Ve(), j = async (i, t, e, n) => {
  var o;
  if (!t || e.length === 0) return;
  const r = Me(n);
  if (r.length === 0) return;
  const a = e.map((c) => c.id), l = (o = r.find((c) => c.localization)) == null ? void 0 : o.localization, s = new N(
    i,
    t
  );
  try {
    const c = await ee(
      s,
      a,
      l
    );
    for (const d of e) {
      const f = c.find(
        (y) => y.id === d.id
      );
      f && xe(d, f);
    }
  } catch (c) {
    console.error("[Kaching Bundles] Failed to fetch swatches", c), setTimeout(() => {
      throw c;
    }, 0);
  }
}, Me = (i) => i.map((e) => e.swatchOptions || []).reduce((e, n) => e.concat(n), []).filter((e) => e != null).filter((e) => e.swatchType !== "default"), xe = (i, t) => {
  for (const e of t.options) {
    const n = i.options.find(
      (r) => r.position === e.position
    );
    if (n) {
      n.defaultName = e.defaultName;
      for (const r of e.optionValues) {
        const a = n.optionValues.find(
          (l) => l.id === r.id
        );
        a && (a.defaultName = r.defaultName);
      }
    }
  }
}, bt = (i, t, e) => {
  if (p("_updateNativePrice", {
    discountedPrice: i,
    fullPrice: t
  }), t.amount > 0) {
    let n = b(
      "[data-kaching-price-compare]"
    );
    if (e.customSelectors.priceCompare && (n = b(
      e.customSelectors.priceCompare
    )), n.length > 0)
      for (const r of n)
        t.amount > i.amount ? (r.innerHTML = t.formatted, r.style.display = "") : r.style.display = "none";
    else {
      const r = [
        ".price--large .price__sale .price-item--regular",
        // Dawn, Shrine
        ".price--medium .price__sale .price-item--regular",
        // Be Yours
        ".lumin-price .price__sale .price-item--regular",
        // Architect, Beauty
        ".product-page-price .price__sale .price-item--regular",
        // Craft, Atlas
        ".f-price--large .f-price__sale .f-price-item--regular",
        // Sleek
        'gp-product-price div[type="compare"]',
        // Gempages
        "gp-product-price .gp-product-compare-price",
        // Gempages
        "product-price .compare-at-price",
        // Horizon
        ".pp-product-price .pp-price-item--sale",
        // Page Pilot
        ".product__price-and-badge .product__price--compare",
        // Palo Alto
        ".product-block--price span[data-compare-price]",
        // Impulse
        ".main-product__block-price .m-price__sale .m-price-item--regular",
        // Minimog
        ".product-info__price compare-at-price",
        // Impact
        '.product-info__block-item[data-block-type="price"] compare-at-price',
        // Prestige
        ".product-form__info-item .price--compare",
        // Warehouse
        '[data-product-type="compare_at_price"]',
        // PageFly
        ".product__price-wrapper .price__container .price__sale del",
        // Marble
        ".product__price-wrapper .price__container .product__price span:not(.visually-hidden)"
        // Marble
      ].flatMap((a) => b(a));
      for (const a of r)
        a.innerHTML = t.formatted;
    }
  }
  if (i.amount > 0) {
    let n = b("[data-kaching-price]");
    if (e.customSelectors.price && (n = b(
      e.customSelectors.price
    )), n.length > 0)
      for (const r of n)
        r.innerHTML = i.formatted;
    else {
      const r = [
        ".price--large .price__regular .price-item--regular",
        // Dawn, Shrine
        ".price--large .price__sale .price-item--sale",
        // Dawn, Shrine
        ".price--medium .price__regular .price-item--regular",
        // Be Yours
        ".price--medium .price__sale .price-item--sale",
        // Be Yours
        ".lumin-price .price__regular .price-item--regular",
        // Architect, Beauty
        ".lumin-price .price__sale .price-item--sale",
        // Architect, Beauty
        ".product-page-price .price__regular .price-item--regular",
        // Craft, Atlas
        ".product-page-price .price__sale .price-item--sale",
        // Craft, Atlas
        ".f-price--large .f-price__regular .f-price-item--regular",
        // Sleek
        ".f-price--large .f-price__sale .f-price-item--sale",
        // Sleek
        'gp-product-price div[type="regular"]',
        // Gempages
        "gp-product-price .gp-price:not(.gp-product-compare-price)",
        // Gempages
        "product-price .price",
        // Horizon
        ".pp-product-price .pp-price-item--regular",
        // Page Pilot
        ".product__price-and-badge .product__price--regular",
        // Palo Alto
        ".product-block--price span[data-product-price]",
        // Impulse
        ".main-product__block-price .m-price__sale .m-price-item--sale",
        // Minimog
        ".product-info__price sale-price",
        // Impact
        '.product-info__block-item[data-block-type="price"] sale-price',
        // Prestige
        ".product-form__info-item .price:not(.price--compare)",
        // Warehouse
        '[data-product-type="price"]',
        // PageFly
        ".product__price-wrapper .price__container .price__sale ins"
        // Marble
      ].flatMap((a) => b(a));
      for (const a of r)
        a.innerHTML = i.formatted;
    }
  }
  if (i.amount > 0 && t.amount > 0) {
    const n = Math.round(
      (t.amount - i.amount) / t.amount * 100
    ), r = b("[data-kaching-price-badge]");
    if (r.length > 0)
      for (const a of r)
        n > 0 ? (a.innerHTML = a.innerHTML.replace(
          /\d+%/,
          `${n}%`
        ), a.style.display = "") : a.style.display = "none";
    else {
      const a = [
        ".price--large .price__badge-sale",
        // Dawn, Shrine
        ".lumin-price .price__badge-sale",
        // Architect
        ".product-page-price .price__badge-sale",
        // Craft, Atlas
        "gp-product-tag div[data-gp-text]",
        // Gempages
        ".product__price-and-badge span[data-price-off-amount]",
        // Palo Alto
        ".product-block--price span[data-save-price]",
        // Impulse
        ".product-info__price on-sale-badge"
        // Impact
      ].flatMap((l) => b(l));
      for (const l of a) {
        if (/\d/.test(l.innerHTML) && !l.innerHTML.includes("%")) {
          l.style.display = "none";
          continue;
        }
        l.innerHTML = l.innerHTML.replace(/\d+%/, `${n}%`);
      }
    }
  }
}, kt = window;
class $e {
  constructor(t, e, n, r, a, l, s) {
    var o, c, d, f;
    if (this._items = [], this._clickedAddToCartBeforeFormSubmit = !1, this._isFirstVariantChange = !0, w("Deal block id:", a.id), w("Deal block settings", a), w("Config", n), w("Product", l), w("Deal block widget", { widget: t }), w("Cart form", { form: (o = e.addToCartForm()) == null ? void 0 : o.form }), w("Add to cart button", {
      button: (c = e.addToCartButton()) == null ? void 0 : c.button
    }), w("Quantity input", { input: e.quantityInput() }), w("Variant picker", {
      picker: (d = e.variantPicker()) == null ? void 0 : d.elements()
    }), this._dealBlockElement = t, this._productBlock = e, this._globalConfig = n, this._translations = r, this._dealBlockSettings = a, this._product = l, this._otherProductsFromLiquid = s, this._subscriptionsEnabled = !!a.subscriptionsEnabled || a.dealBars.some((y) => y.dealBarType === "subscription"), this._country = this._globalConfig.country, this._language = this._globalConfig.locale.split("-")[0].toUpperCase(), this._globalConfig.featureFlags.initialize_with_form_variant) {
      let y = this._product.selectedVariantId || this._product.variants[0].id;
      const h = (f = this._productBlock.addToCartForm()) == null ? void 0 : f.currentVariantId();
      h && this._product.variants.some((_) => _.id == h) && (y = h), this._currentVariantId = y;
    } else
      this._currentVariantId = this._product.selectedVariantId || this._product.variants[0].id;
    this._initialize();
  }
  _initialize() {
    T(
      this._dealBlockElement,
      "deal-block-id",
      this._dealBlockSettings.id
    ), T(
      this._dealBlockElement,
      "config",
      JSON.stringify(this._globalConfig)
    ), T(
      this._dealBlockElement,
      "translations",
      JSON.stringify(this._translations)
    ), T(
      this._dealBlockElement,
      "deal-block",
      JSON.stringify(this._dealBlockSettings)
    ), T(
      this._dealBlockElement,
      "product",
      JSON.stringify(this._product)
    ), T(
      this._dealBlockElement,
      "current-variant-id",
      String(this._currentVariantId)
    ), T(
      this._dealBlockElement,
      "other-products",
      JSON.stringify(this._otherProductsFromLiquid)
    ), this._loadMediaImagesAsync(), this._loadOtherProductsAsync(), this._loadCollectionBreaksProductsAsync(), this._loadComplementaryProductsAsync(), this._subscriptionsEnabled && (window.kachingSubscriptionsHidden = !0);
    const t = !!this._productBlock.addToCartForm(), e = !t && this._globalConfig.featureFlags.intercept_cart_request === !0 && !!this._globalConfig.customSelectors.addToCartButton;
    !t && !e || this._addEventListeners(e);
  }
  async _loadMediaImagesAsync() {
    if (!this._globalConfig.storefrontAccessToken)
      return;
    const t = new N(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken
    ), e = ie(this._dealBlockSettings), n = await Wt(t, e, 300);
    T(
      this._dealBlockElement,
      "media-images",
      JSON.stringify(n)
    );
  }
  async _loadOtherProductsAsync() {
    if (!this._globalConfig.storefrontAccessToken)
      return;
    const t = de(this._dealBlockSettings);
    if (!t.length)
      return;
    const e = new N(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken
    ), n = await z(e, {
      country: this._country,
      language: this._language,
      productIds: t,
      includeSellingPlans: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_selling_plans"
      ),
      includeAvailableQuantity: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_product_inventory"
      ),
      useExternalMetafieldNamespace: !1
    });
    await j(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken,
      n,
      [this._dealBlockSettings]
    ), T(
      this._dealBlockElement,
      "other-products",
      JSON.stringify(n)
    );
  }
  async _loadCollectionBreaksProductsAsync() {
    if (!this._globalConfig.storefrontAccessToken)
      return;
    const { collectionBreaksEnabled: t, collectionBreaks: e } = this._dealBlockSettings;
    if (!t || !e)
      return;
    const n = (e.excludedProducts || []).map(
      ({ id: f }) => f
    ), r = (e.selectedProducts || []).map(
      ({ id: f }) => f
    ), a = (e.selectedCollections || []).map(({ id: f }) => f), l = new N(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken
    );
    let s = await Xt(l, {
      country: this._country,
      language: this._language,
      blockVisibility: e.visibility,
      excludedProductGIDs: n,
      selectedProductGIDs: r,
      selectedCollectionGIDs: a
    });
    s = s.slice(0, 250);
    const o = zt(s, 50);
    let d = (await Promise.all(
      o.map(
        (f) => z(l, {
          country: this._country,
          language: this._language,
          productIds: f.map((y) => Number(y.split("/").pop())),
          includeSellingPlans: this._globalConfig.accessScopes.includes(
            "unauthenticated_read_selling_plans"
          ),
          includeAvailableQuantity: this._globalConfig.accessScopes.includes(
            "unauthenticated_read_product_inventory"
          ),
          useExternalMetafieldNamespace: !1
        })
      )
    )).flat();
    d = d.filter(
      (f) => f.availableForSale
    ), d.sort((f, y) => f.id === this._product.id ? -1 : y.id === this._product.id ? 1 : 0), await j(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken,
      d,
      [this._dealBlockSettings]
    ), T(
      this._dealBlockElement,
      "collection-breaks-products",
      JSON.stringify(d)
    ), setTimeout(() => {
      this._preloadImages(d);
    }, 1e3);
  }
  async _loadComplementaryProductsAsync() {
    if (!this._dealBlockSettings.dealBars.some(
      (a) => {
        var l;
        return (l = a.upsells) == null ? void 0 : l.some(
          (s) => s.productSource === "complementary"
        );
      }
    ) || !this._globalConfig.storefrontAccessToken)
      return;
    const e = new N(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken
    ), n = await Kt(
      e,
      {
        country: this._country,
        language: this._language,
        productId: this._product.id
      }
    );
    if (!n.length)
      return;
    let r = await z(e, {
      country: this._country,
      language: this._language,
      productIds: n.map(
        (a) => Number(a.split("/").pop())
      ),
      includeSellingPlans: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_selling_plans"
      ),
      includeAvailableQuantity: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_product_inventory"
      ),
      useExternalMetafieldNamespace: !1
    });
    r = r.filter(
      (a) => a.availableForSale
    ), await j(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken,
      r,
      [this._dealBlockSettings]
    ), T(
      this._dealBlockElement,
      "complementary-products",
      JSON.stringify(r)
    );
  }
  _preloadImages(t) {
    for (const e of t) {
      const n = e.variants[0].image || e.image;
      if (n) {
        const r = new Image();
        r.src = n;
      }
    }
  }
  _addEventListeners(t) {
    if (this._listenForVariantUrlChange(), this._listenForQuantityInputChange(), this._listenForBlockVariantSelect(), this._listenForBlockVariantsChange(), t || (this._listenForFormVariantIdChange(), this._listenForFormSellingPlanChange()), !window.kachingBundlesDisableAddToCartHandling) {
      if (this._globalConfig.featureFlags.intercept_cart_request) {
        const e = this._dealBlockSettings.nanoId || this._dealBlockSettings.id;
        rt.registerDeal(e, this._product, () => this._items);
      }
      this._listenForAddToCartClick();
    }
  }
  /* Native variant change handling */
  _listenForVariantUrlChange() {
    Lt(), F(kt, "locationchange", () => {
      const e = new URLSearchParams(kt.location.search).get("variant");
      e && (p("listenForVariantUrlChange", e), this._handleNativeVariantChange(Number(e)));
    });
  }
  _listenForFormVariantIdChange() {
    const t = this._productBlock.addToCartForm();
    t && t.onVariantIdChange((e) => {
      p("listenForFormVariantIdChange", e), this._handleNativeVariantChange(e);
    });
  }
  _handleNativeVariantChange(t) {
    if (p("handleNativeVariantChange", {
      variantId: t,
      currentVariantId: this._currentVariantId
    }), t != this._currentVariantId && this._product.variants.find((e) => e.id == t)) {
      if (this._globalConfig.featureFlags.remove_variant_change_delay ? window.kachingBundlesCurrentVariantChangeInProgress || (this._currentVariantId = t) : this._currentVariantId = t, this._globalConfig.featureFlags.remove_variant_change_delay) {
        if (window.kachingBundlesCurrentVariantChangeInProgress) {
          p("handleNativeVariantChange", "skipping");
          return;
        }
      } else if (this._dealBlockElement.dataset.nativeVariantChangeInProgress || window.kachingBundlesCurrentVariantChangeInProgress) {
        p("handleNativeVariantChange", "skipping");
        return;
      }
      this._dealBlockElement.dataset.nativeVariantChangeInProgress = "true", setTimeout(
        () => {
          delete this._dealBlockElement.dataset.nativeVariantChangeInProgress;
        },
        this._globalConfig.featureFlags.remove_variant_change_delay ? 1e3 : 500
      ), T(
        this._dealBlockElement,
        "current-variant-id",
        String(t)
      );
    }
  }
  _listenForFormSellingPlanChange() {
    if (!this._globalConfig.featureFlags.observe_form_selling_plan)
      return;
    const t = this._productBlock.addToCartForm();
    t && t.onSellingPlanChange((e) => {
      p("listenForFormSellingPlanChange", e), T(
        this._dealBlockElement,
        "selling-plan-id",
        e ? String(e) : ""
      );
    });
  }
  /* Native quantity input */
  _listenForQuantityInputChange() {
    this._productBlock.onQuantityInputChange((t) => {
      if (p("_listenForQuantityInputChange", t), !window.kachingBundlesQuantityChangeInProgress) {
        if (!this._globalConfig.keepQuantityInput || window.kachingBundlesCurrentVariantChangeInProgress || this._dealBlockElement.dataset.nativeVariantChangeInProgress) {
          this._changeQuantityInput();
          return;
        }
        this._globalConfig.keepQuantityInput && T(this._dealBlockElement, "quantity", String(t));
      }
    });
  }
  _changeQuantityInput() {
    const t = this._productBlock.quantityInput();
    if (!t || this._items.length === 0 || window.kachingBundlesDisableAddToCartHandling && !this._globalConfig.keepQuantityInput)
      return;
    window.kachingBundlesQuantityChangeInProgress = !0;
    const e = this._items.filter(
      (a) => this._isMainProductItem(a)
    ), r = (e.find(({ id: a }) => a == this._currentVariantId) || e[0]).quantity;
    p("_updateQuantityInput", r), t.value = String(r), this._globalConfig.shopifyDomain === "119a01-bf.myshopify.com" && t.dispatchEvent(new Event("input", { bubbles: !0 })), t.dispatchEvent(new Event("change", { bubbles: !0 })), setTimeout(() => {
      delete window.kachingBundlesQuantityChangeInProgress;
    }, 100);
  }
  /* Block variants change handling */
  _listenForBlockVariantSelect() {
    F(this._dealBlockElement, "variant-selected", (t) => {
      const { variantId: e } = t.detail;
      p("listenForBlockVariantSelect", e), this._changeCurrentVariant(e);
    });
  }
  _listenForBlockVariantsChange() {
    F(this._dealBlockElement, "variants-changed", (t) => {
      var a, l, s;
      clearTimeout(this._updateQuantityInputTimeoutHandle);
      const { pricing: e } = t.detail;
      this._items = this._dealBlockElement.items(), w("Selected items changed", this._items);
      const n = this._items.filter(
        (o) => this._isMainProductItem(o)
      ), r = n.find((o) => o.id == this._currentVariantId) || n[0];
      if (r) {
        if (this._changeCurrentVariant(r.id), (a = this._productBlock.addToCartForm()) == null || a.updateItem(r), this._changeQuantityInput(), (l = this._productBlock.addToCartButton()) == null || l.updatePrice(e.discountedPrice), clearTimeout(this._updateAddToCartButtonPriceTimeoutHandle), this._updateAddToCartButtonPriceTimeoutHandle = setTimeout(
          () => {
            var o;
            return (o = this._productBlock.addToCartButton()) == null ? void 0 : o.updatePrice(e.discountedPrice);
          },
          2e3
        ), (s = this._productBlock.addToCartForm()) == null || s.toggleAcceleratedCheckoutButtons(this._items.length <= 1), this._isFirstVariantChange && (this._updateQuantityInputTimeoutHandle = setTimeout(() => {
          this._changeQuantityInput(), delete this._updateQuantityInputTimeoutHandle;
        }, 1e3), this._isFirstVariantChange = !1), this._dealBlockSettings.updateNativePrice) {
          clearTimeout(this._updateNativePriceTimeoutHandle);
          const o = this._dealBlockSettings.updateNativePriceType === "item" ? e.discountedPricePerItem : e.discountedPrice, c = this._dealBlockSettings.updateNativePriceType === "item" ? e.fullPricePerItem : e.fullPrice;
          bt(o, c, this._globalConfig), this._updateNativePriceTimeoutHandle = setTimeout(() => {
            bt(o, c, this._globalConfig);
          }, 1e3);
        }
        this._reconvertPrices();
      }
    });
  }
  _reconvertPrices() {
    var t, e, n, r;
    p("reconvertPrices");
    try {
      (t = window.bucksCC) != null && t.reConvert && window.bucksCC.reConvert(), (e = window.baCurr) != null && e.refreshConversion && window.baCurr.refreshConversion(), (n = window.DoublyGlobalCurrency) != null && n.convertAll && window.DoublyGlobalCurrency.convertAll(), (r = window.conversionBearAutoCurrencyConverter) != null && r.convertPricesOnPage && window.conversionBearAutoCurrencyConverter.convertPricesOnPage(), window.mlvedaload && window.mlvedaload();
    } catch (a) {
      console.error(a);
    }
  }
  _changeCurrentVariant(t) {
    const e = this._product.variants.find((a) => a.id == t);
    if (p("_changeCurrentVariant", {
      variantId: t,
      currentVariantId: this._currentVariantId
    }), this._currentVariantId == t || (this._currentVariantId = t, !e))
      return;
    const n = this._productBlock.variantPicker();
    if (!n)
      return;
    (this._globalConfig.featureFlags.remove_variant_change_delay ? !this._dealBlockElement.dataset.nativeVariantChangeInProgress : !0) && (clearTimeout(window.kachingBundlesCurrentVariantChangeInProgress), window.kachingBundlesCurrentVariantChangeInProgress = setTimeout(() => {
      delete window.kachingBundlesCurrentVariantChangeInProgress;
    }, 1e3));
    for (const [a, l] of e.options.entries()) {
      const s = this._product.options[a], o = s.name, c = s.optionValues.find(
        (d) => d.name === l
      ).id;
      n.select(
        a + 1,
        c,
        o,
        l,
        this._product.id,
        e.id
      );
    }
  }
  /* Add to cart */
  _listenForAddToCartClick() {
    const t = this._productBlock.addToCartButton();
    if (!t)
      return;
    if (this._globalConfig.featureFlags.intercept_cart_request) {
      const a = this._dealBlockSettings.nanoId || this._dealBlockSettings.id;
      t.onClick(() => {
        rt.setFallbackDeal(a, this._product);
      });
    }
    const e = () => window.kachingBundlesDisableAddToCartHandling ? !1 : this._dealBlockSettings.skipCart || this._isUpcartAppEnabled() || this._isOpusAppEnabled() || this._isKrakenCartAppEnabled() ? !0 : this._globalConfig.featureFlags.intercept_cart_request ? !1 : this._items.length > 1, n = async () => {
      var a;
      if (this._dealBlockSettings.skipCart) {
        await this._addAllItemsToCart(), window.kachingCartApi && (p("Kaching Cart update tiered promotions bar"), await window.kachingCartApi.updateTieredPromotionsBar()), window.location.href = K("checkout");
        return;
      }
      if (this._isUpcartAppEnabled()) {
        try {
          window.upcartOpenCart && window.upcartOpenCart();
        } catch (l) {
          console.error("upcartOpenCart error", l);
        }
        await this._addAllItemsToCart(), window.upcartRefreshCart && window.upcartRefreshCart();
        return;
      }
      if (this._isOpusAppEnabled()) {
        try {
          window.opusOpen && window.opusOpen();
        } catch (l) {
          console.error("opusOpen error", l);
        }
        await this._addAllItemsToCart(), window.opusRefreshCart && window.opusRefreshCart();
        return;
      }
      if (this._isKrakenCartAppEnabled()) {
        try {
          (a = window.KrakenCart) != null && a.toggleCart && window.KrakenCart.toggleCart(!0);
        } catch (l) {
          console.error("KrakenCart error", l);
        }
        await this._addAllItemsToCart();
        return;
      }
      return this._addItemsExceptCurrentToCart();
    }, r = () => this._dealBlockSettings.skipCart || this._isUpcartAppEnabled() || this._isOpusAppEnabled() || this._isKrakenCartAppEnabled();
    t.onClickIfConditionMet(
      e,
      n,
      r
    ), !this._globalConfig.featureFlags.intercept_cart_request && (this._setupUpcart(), this._setupOpus(), this._setupKrakenCart());
  }
  _setupUpcart() {
    window.upcartShouldSkipAddToCartInterceptor = !0;
    const t = window.upcartShouldSkipAddToCart;
    window.upcartShouldSkipAddToCart = (e) => typeof t == "function" && t(e) === !0 ? !0 : e.includes("kaching_bundles=true");
  }
  _setupOpus() {
    [
      "the-gloria-skincare.myshopify.com",
      "xzxihx-8t.myshopify.com",
      "e76602-61.myshopify.com"
    ].includes(this._globalConfig.shopifyDomain) && (window.OpusNoATC = !0);
  }
  _setupKrakenCart() {
    window.krakenCartIsFormATCEnabled = !1;
  }
  _isUpcartAppEnabled() {
    return this._globalConfig.featureFlags.intercept_cart_request || this._globalConfig.shopifyDomain === "qu1udi-ws.myshopify.com" ? !1 : !!D("#UpcartPopup") || !!window.upcartDocumentOrShadowRoot;
  }
  _isOpusAppEnabled() {
    return this._globalConfig.featureFlags.intercept_cart_request || ![
      "the-gloria-skincare.myshopify.com",
      "xzxihx-8t.myshopify.com",
      "e76602-61.myshopify.com"
    ].includes(this._globalConfig.shopifyDomain) ? !1 : window.opusActive || !1;
  }
  _isKrakenCartAppEnabled() {
    var t;
    return this._globalConfig.featureFlags.intercept_cart_request ? !1 : ((t = window.KrakenCart) == null ? void 0 : t.isActive) && window.KrakenCart.isActive() || !1;
  }
  async _addItemsExceptCurrentToCart() {
    var s;
    p("addItemsExceptCurrentToCart", this._items);
    const t = (s = this._productBlock.addToCartForm()) == null ? void 0 : s.currentVariantId();
    setTimeout(() => {
      t != this._currentVariantId && k("different_current_variant_v3", {
        form: t,
        object: this._currentVariantId
      });
    });
    const e = this._items.findIndex(
      (o) => this._isMainProductItem(o) && o.id == t
    ), n = this._items.filter(
      (o, c) => c !== e
    ), r = n.filter((o) => o.parent_id), a = n.filter((o) => !o.parent_id), l = [
      ...r.reverse(),
      ...a
    ].map(({ parent_id: o, ...c }) => c);
    w("Adding only extra items to cart", l), await this._makeAddToCartRequest({
      items: l,
      partial: !0
    });
  }
  async _addAllItemsToCart() {
    var e, n;
    p("addAllItemsToCart", this._items);
    let t = this._items;
    t.length === 0 && (t = [
      {
        id: (n = (e = this._productBlock.addToCartForm()) == null ? void 0 : e.currentVariantId()) != null ? n : this._currentVariantId,
        quantity: 1,
        properties: {}
      }
    ]), w("Adding all items to cart", t), await this._makeAddToCartRequest({ items: t });
  }
  _collectProperties() {
    const e = b(
      '[name^="properties"]'
    ).map((n) => [n.name.match(/properties\[(.*)\]/)[1], n.value]).filter(([n]) => n !== "__kaching_bundles");
    return Object.fromEntries(e);
  }
  _isMainProductItem(t) {
    const e = this._kachingBundlesProperty(t);
    return e ? e.main || !1 : !0;
  }
  _kachingBundlesProperty(t) {
    return t.properties.__kaching_bundles ? JSON.parse(
      t.properties.__kaching_bundles
    ) : null;
  }
  async _makeAddToCartRequest({
    items: t,
    partial: e = !1
  }) {
    const n = this._collectProperties(), r = t.map((s) => {
      var o;
      return !this._isMainProductItem(s) && !((o = this._kachingBundlesProperty(s)) != null && o.collectionBreaksProduct) ? s : {
        ...s,
        properties: { ...n, ...s.properties }
      };
    });
    setTimeout(() => this._logCollectionBreakProperties(n));
    const a = { kaching_bundles: "true" };
    e && (a.partial = "true");
    const l = {
      "Content-Type": "application/json"
    };
    e || (l["X-Kaching-Cart-Ignore"] = "1"), await fetch(K("cart/add.js", a), {
      method: "POST",
      body: JSON.stringify({ items: r }),
      headers: l
    });
  }
  _logCollectionBreakProperties(t) {
    if (!this._dealBlockSettings.collectionBreaksEnabled)
      return;
    const e = Object.fromEntries(
      Object.entries(t).filter(
        ([n]) => !n.startsWith("__kaching_")
      )
    );
    Object.keys(e).length !== 0 && k("collection_break_properties", {
      properties: e
    });
  }
}
class Ge {
  constructor(t) {
    this._submitInProgress = !1, this._ignoreClick = !1, this._clickHandler = null, this._onClickCallback = null, this.button = t;
  }
  onClick(t) {
    this._onClickCallback = t;
  }
  onClickIfConditionMet(t, e, n) {
    this._clickHandler = {
      condition: t,
      callback: e,
      shouldPreventDefault: n
    }, this._registerClickHandler();
  }
  replaceButton(t) {
    w("New add to cart button", { button: t }), this.button = t, this._clickHandler && this._registerClickHandler();
  }
  _registerClickHandler() {
    if (!this._clickHandler)
      return;
    const t = async (n) => {
      this._onClickCallback && this._onClickCallback();
      const r = this._clickHandler.condition(), a = this._clickHandler.shouldPreventDefault();
      if (this._ignoreClick || w("Add to cart button clicked"), p("AddToCartButton#interceptClick", {
        conditionMet: r,
        preventDefault: a,
        submitInProgress: this._submitInProgress,
        ignoreClick: this._ignoreClick
      }), !!r) {
        if (this._submitInProgress) {
          this._submitInProgress = !1;
          return;
        }
        if (!this._ignoreClick) {
          if (this._submitInProgress = !0, this._ignoreClick = !0, this.button.disabled = !0, setTimeout(() => {
            this._ignoreClick = !1;
          }, 1e3), n.preventDefault(), n.stopPropagation(), n.stopImmediatePropagation(), await this._clickHandler.callback(), this.button.disabled = !1, a) {
            this._submitInProgress = !1;
            return;
          }
          await new Promise((l) => setTimeout(l, 200)), this.button.click();
        }
      }
    };
    this.button.addEventListener("click", t, !0);
  }
  updatePrice(t) {
    const e = this._findAddToCartPriceElement(this.button);
    e && (e.innerHTML = t.amount > 0 ? t.formatted : "");
  }
  _findAddToCartPriceElement(t) {
    if (!t.childNodes.length)
      return null;
    const e = t.childNodes[0].nodeValue;
    if (e && e.match(/\d/) && !e.match(/\p{L}{4}/u) && !e.includes("%"))
      return t;
    for (const n of t.childNodes) {
      const r = this._findAddToCartPriceElement(n);
      if (r)
        return r;
    }
    return null;
  }
}
class Le {
  constructor(t, e, n, r) {
    this._acceleratedCheckoutButtonsEnabled = !0, this._currentItem = null, this._variantIdChangeCallback = null, this._sellingPlanChangeCallback = null, this._variantIdIntervalId = null, this._sellingPlanObserver = null, p("AddToCartForm", {
      form: t,
      addQuantityInput: e,
      allowSellingPlanUpdate: n
    }), this.form = t, this._addQuantityInput = e, this._allowSellingPlanUpdate = n, this._abTestRunning = r, this._addAbTestSessionId();
  }
  _addAbTestSessionId() {
    if (!this._abTestRunning)
      return;
    const t = this._findOrCreateInput(
      "properties[__kaching_session_id]"
    );
    t.value = R();
  }
  updateItem(t) {
    p("AddToCartForm#updateItem", [this.form, t]), this._currentItem = t, this._updateIdInput(t.id), this._updateQuantityInput(t.quantity), this._updateKachingBundlesPropertyInput(t.properties), this._updateSellingPlanInput(t.selling_plan);
  }
  currentVariantId() {
    const t = this._findInput("id");
    if (t)
      return Number(t.value);
  }
  onVariantIdChange(t) {
    this._variantIdChangeCallback = t, this._registerVariantIdObserver();
  }
  _registerVariantIdObserver() {
    if (!this._variantIdChangeCallback)
      return;
    this._variantIdIntervalId !== null && (window.clearInterval(this._variantIdIntervalId), this._variantIdIntervalId = null);
    const t = this._variantIdChangeCallback, e = D('input[name="id"]', this.form);
    e && it(e, "value", (r, a) => {
      r !== a && a && t(Number(a));
    });
    const n = D(
      'select[name="id"]',
      this.form
    );
    if (n) {
      let r;
      this._variantIdIntervalId = window.setInterval(() => {
        const a = n.value;
        r !== a && a && (r = a, t(Number(a)));
      }, 100);
    }
  }
  onSellingPlanChange(t) {
    this._sellingPlanChangeCallback = t, this._registerSellingPlanObserver();
  }
  _registerSellingPlanObserver() {
    if (this._allowSellingPlanUpdate || !this._sellingPlanChangeCallback)
      return;
    this._sellingPlanObserver && (this._sellingPlanObserver.disconnect(), this._sellingPlanObserver = null);
    const t = this._sellingPlanChangeCallback;
    let e, n = null;
    const r = (a) => {
      const l = a == null ? void 0 : a.value;
      e !== l && (e = l, t(l ? Number(l) : void 0)), a !== n && (n = a, a && it(a, "value", (s, o) => {
        e !== o && (e = o, t(o ? Number(o) : void 0));
      }));
    };
    r(this._findInput("selling_plan")), this._sellingPlanObserver = new MutationObserver((a) => {
      a.some((l) => l.type === "childList") && r(this._findInput("selling_plan"));
    }), this._sellingPlanObserver.observe(this.form, {
      childList: !0,
      subtree: !0
    });
  }
  toggleAcceleratedCheckoutButtons(t) {
    const e = "kaching-bundles-form--different-variants-selected";
    this._acceleratedCheckoutButtonsEnabled = t, t ? this.form.classList.remove(e) : this.form.classList.add(e);
  }
  _cleanupObservers() {
    this._variantIdIntervalId !== null && (window.clearInterval(this._variantIdIntervalId), this._variantIdIntervalId = null), this._sellingPlanObserver && (this._sellingPlanObserver.disconnect(), this._sellingPlanObserver = null);
  }
  replaceForm(t) {
    w("New add to cart form", { form: t }), this._cleanupObservers(), this.form = t, this._addAbTestSessionId(), this.toggleAcceleratedCheckoutButtons(
      this._acceleratedCheckoutButtonsEnabled
    ), this._currentItem && this.updateItem(this._currentItem), this._registerVariantIdObserver(), this._registerSellingPlanObserver();
  }
  _updateIdInput(t) {
    const e = this._findOrCreateInput("id"), n = String(t);
    this._ensureSelectOptionExists(e, n), e.disabled = !1, e.value = n;
  }
  _updateQuantityInput(t) {
    p("AddToCartForm#_updateQuantityInput", t);
    let e = null;
    this._addQuantityInput ? e = this._findOrCreateInput("quantity") : e = this._findInput("quantity"), e && (e.disabled = !1, e.value = String(t));
  }
  _updateKachingBundlesPropertyInput(t) {
    var e, n;
    if (t.__kaching_bundles) {
      const r = this._findOrCreateInput(
        "properties[__kaching_bundles]"
      );
      r.disabled = !1, r.value = this._encodeBundlesProperty(
        t.__kaching_bundles
      );
      const a = (n = (e = window.Shopify.theme) == null ? void 0 : e.schema_name) == null ? void 0 : n.toLowerCase();
      a != null && a.includes("pipeline") && (r.dataset.morphSkip = "true");
    } else {
      const r = this._findInput("properties[__kaching_bundles]");
      r == null || r.remove();
    }
  }
  _encodeBundlesProperty(t) {
    var n, r;
    const e = (r = (n = window.Shopify.theme) == null ? void 0 : n.schema_name) == null ? void 0 : r.toLowerCase();
    return e != null && e.includes("shrine pro") || e != null && e.includes("ascendify") ? btoa(t) : t;
  }
  _updateSellingPlanInput(t) {
    if (this._allowSellingPlanUpdate)
      if (t) {
        const e = this._findOrCreateInput("selling_plan");
        e.disabled = !1, e.value = String(t);
      } else {
        const e = this._findInput("selling_plan");
        e == null || e.remove();
      }
  }
  _findOrCreateInput(t) {
    return this._findInput(t) || this._createInput(t);
  }
  _ensureSelectOptionExists(t, e) {
    if (!(t instanceof HTMLSelectElement)) return;
    if (!Array.from(t.options).some(
      (r) => r.value === e
    )) {
      const r = J("option");
      r.value = e, r.text = "", t.appendChild(r);
    }
  }
  _findInput(t) {
    return D(
      `[name="${t}"]`,
      this.form
    );
  }
  _createInput(t) {
    const e = J("input");
    return e.type = "hidden", e.name = t, this.form.prepend(e), e;
  }
}
const qt = [
  'form[action*="/cart/add"]',
  "form[data-instant-form-product-url]"
  // Instant page builder
], at = [
  '[data-pf-type^="ProductATC"]',
  // PageFly sometimes uses ProductATC2
  "button.gp-button-atc",
  // Gempages
  "gp-product-button button",
  // Gempages v7
  "x-buy-button",
  // Minimog
  "button.button--addToCart",
  // Booster
  'button[type="submit"]',
  'input[type="submit"]'
], Nt = [
  // Gempages
  [
    '[data-icon="gpicon-product-cartbutton"]',
    '[data-icon="gpicon-product-quantity"]'
  ],
  // Gempages v7
  ["gp-product-button", "gp-product-quantity"],
  // Dawn (and other free themes)
  ["product-form", ".product-form__quantity"],
  // PageFly app
  ['[data-pf-type="ProductATC"]', '[data-pf-type="ProductQuantity"]'],
  // Debut
  [".product-form__item--submit", 'label[for="Quantity-product-template"]'],
  // Debutify
  [".product-single__add-to-cart", ".product-single__quantity"],
  // Impact
  [".product-info__buy-buttons", ".product-info__quantity-selector"],
  // Prestige
  [
    ".ProductForm__BuyButtons, .ProductForm__AddToCart",
    ".ProductForm__QuantitySelector"
  ],
  // Prestige (v7)
  ['[data-block-type="buy-buttons"]', '[data-block-type="quantity-selector"]'],
  // Envy
  [".product-page--submit-action", ".quantity-controls__outer"],
  // Warehouse
  [".product-form__payment-container", ".product-form__info-item--quantity"],
  // Atlantic
  ["[data-product-submit]", ".product-quantity-input"],
  // Empire
  [".product-form--atc", ".product-form--atc-qty"],
  // Turbo
  [".purchase-details", ".purchase-details__quantity"],
  // Expanse
  [".product-single__form .payment-buttons", ".product__quantity"],
  // Minimal
  [".product-form--wide", ".product-single__quantity"],
  // Brooklyn
  [".product-single__add-to-cart", ".product-single__quantity"],
  // Blockshop
  [".product-form--button-container", null],
  // Venture
  [".product-form__item--submit", ".product-form__item--quantity"],
  // Showcase
  [".product-detail__form__action", null],
  // Palo Alto
  [".product__submit__buttons", null],
  // Symmetry
  [".buy-buttons-row", ".quantity-wrapper"],
  // Kalles, Unsen
  [".t4s-product-form__buttons", "[data-quantity-wrapper]"],
  // Alchemy
  [".qty-wrapper--with-payment-button", ".product-qty"],
  // Baseline
  [".shopify-product-form", ".product-quantity-block"],
  // Shapes
  [".shopify-product-form", ".product-block-quantity-selector"],
  // Colors
  [".type_buy_buttons", ".type_quantity_selector"],
  // Motion
  [".product-single__form .add-to-cart", ".product__quantity"],
  // Avenue
  [".purchase-section", ".quantity.form"],
  // Ella
  [".product-form__buttons", ".quantity_selector"],
  // Booster
  [".product__atc", ".quantity--input"],
  // Focal
  [".product-form__payment-container", ".quantity-selector"],
  // EComposer
  [".ecom-product-single__add-to-cart", ".ecom-product-single__quantity"],
  // Solodrop
  [".product-form__submit", ".product__quantity"],
  // Enterprise
  [".product-info__add-to-cart", "quantity-input"],
  // Yuva
  [".yv-checkout-btn", ".yv-product-quantity"],
  // Reformation
  [".product-add-to-cart-container", "quantity-selector"],
  // Pipeline
  [".product__block__buttons", ".product__block__quantity"],
  // Minimog
  ["x-buy-button", "x-quantity-input"],
  // Xtra
  [".submit:has(.overlay-buy_button)", ".input-amount"],
  // Instant page builder
  [
    '[data-instant-action-type="redirect-to-cart"]',
    '[data-instant-type="container"]:has(> .instant-quantity-input)'
  ]
];
class $ {
  static find(t, e) {
    let n = t.parentElement;
    for (; n; ) {
      if (e) {
        const l = b(
          e,
          n
        );
        if (l.length > 0)
          return new $(l);
      }
      const r = D(
        [
          "variant-selects",
          "variant-radios",
          "variant-picker",
          "product-variants",
          "gp-product-variants",
          ".gf_variants-wrapper",
          '[data-pf-type="ProductVariantSwatches"]',
          ".product-selectors",
          ".product-block-variant-picker",
          "dm-variant-selects",
          "simple-variant-picker"
        ].join(", "),
        n
      );
      if (r) return new $([r]);
      let a = b(
        [
          ".selector-wrapper",
          ".radio-wrapper",
          ".variant-wrapper",
          "div[data-product-option]",
          ".pp-variant-picker"
        ].join(", "),
        n
      );
      if (window.Shopify.shop && ["28212b.myshopify.com", "9bd9ad.myshopify.com"].includes(
        window.Shopify.shop
      ) && (a = b(
        ".selector-wrapper, .radio-wrapper, .variant-wrapper, .select-wrapper, div[data-product-option]",
        n
      )), a.length > 0) {
        const l = a.filter(
          (s) => !a.some(
            (o) => o !== s && o.contains(s)
          )
        );
        return new $(l);
      }
      n = n.parentElement;
    }
    return null;
  }
  constructor(t) {
    this._elements = t;
  }
  elements() {
    return this._elements;
  }
  hide() {
    for (const t of this._elements)
      t.style.display = "none", t.parentElement.classList.add(
        "kaching-bundles--variant-selects-hidden"
      );
  }
  select(t, e, n, r, a, l) {
    p("VariantPicker#select", [
      t,
      e,
      n,
      r
    ]), this._clickRadioInput(
      t,
      e,
      n,
      r,
      a
    ) || this._setSelectValue(t, n, r) || this._setSelectVariantId(l);
  }
  _clickRadioInput(t, e, n, r, a) {
    const l = this._elements.map((c) => [...c.querySelectorAll("input")]).flat();
    let s = l.filter(
      (c) => [
        n,
        `${n}-${t}`,
        `options[${n}]`,
        `option${t}`,
        `option-${a}-${t - 1}`
      ].includes(c.name.trim())
    );
    s.length || (s = l.filter(
      (c) => c.dataset.optionPosition ? Number(c.dataset.optionPosition) === t : !1
    )), s.length || (s = l.filter((c) => c.type === "radio"));
    const o = s.find(
      (c) => c.value == r || c.value === String(e)
    );
    return o ? (p("VariantPicker#_clickRadioInput", o), o.click(), !0) : !1;
  }
  _setSelectValue(t, e, n) {
    const a = this._elements.map((s) => [...s.querySelectorAll("select")]).flat().find((s) => !!([`options[${e}]`, `option${t}`].includes(s.name) || s.dataset.index === `option${t}` || s.dataset.optionName === e || s.id === `SingleOptionSelector-product-${t - 1}` || s.id === `p-variant-dropdown-${t}`));
    return !a || ![...a.options].find(
      (s) => s.value == n
    ) ? !1 : a.value === n ? (p("VariantPicker#_setSelectValue - already set", {
      variantSelect: a,
      optionValue: n
    }), !0) : (p("VariantPicker#_setSelectValue", { variantSelect: a, optionValue: n }), a.value = n, a.dispatchEvent(new Event("change", { bubbles: !0 })), !0);
  }
  _setSelectVariantId(t) {
    const n = this._elements.map((r) => [...r.querySelectorAll("select")]).flat().find(
      (r) => [...r.options].find((a) => Number(a.value) === t)
    );
    return n ? n.value === String(t) ? (p("VariantPicker#_setSelectVariantId - already set", {
      variantSelect: n,
      variantId: t
    }), !0) : (p("VariantPicker#_setSelectVariantId", { variantSelect: n, variantId: t }), n.value = String(t), n.dispatchEvent(new Event("change", { bubbles: !0 })), !0) : !1;
  }
}
class Re {
  constructor(t, e, n) {
    this._variantPicker = null, this._quantityInput = null, this._onQuantityChange = null, this._addToCartForm = null, this._addToCartButton = null, this._placeholder = t, this._globalConfig = e, this._dealBlockSettings = n;
  }
  initialize() {
    this._findVariantPicker(), this._observeVariantPickerRemoval(), this._findQuantityInput(), this._listenForQuantityInputChange(), this._observeQuantityInputRemoval(), this._findAddToCartForm(), this._observeAddToCartFormRemoval(), this._findAddToCartButton(), this._observeAddToCartButtonRemoval();
  }
  variantPicker() {
    return this._variantPicker;
  }
  quantityInput() {
    return this._quantityInput;
  }
  addToCartForm() {
    return this._addToCartForm;
  }
  addToCartButton() {
    return this._addToCartButton;
  }
  onQuantityInputChange(t) {
    this._onQuantityChange = t;
  }
  _findVariantPicker() {
    const t = $.find(
      this._placeholder,
      this._globalConfig.customSelectors.variantPicker
    );
    t && (this._dealBlockSettings.hideVariantPicker && t.hide(), this._variantPicker = t);
  }
  _observeVariantPickerRemoval() {
    this._variantPicker && M(this._variantPicker.elements()[0], () => {
      var t, e;
      this._findVariantPicker(), w("New variant picker", {
        picker: (t = this._variantPicker) == null ? void 0 : t.elements()
      }), k(
        "variant_picker_removed",
        {
          recreated: !!this._variantPicker,
          theme: (e = window.Shopify.theme) == null ? void 0 : e.schema_name
        },
        0.01
      ), this._observeVariantPickerRemoval();
    });
  }
  _findQuantityInput() {
    const t = this._findQuantityElements(), n = et(
      this._placeholder,
      t,
      6
    );
    if (!n)
      return;
    this._globalConfig.keepQuantityInput || (n.style.display = "none");
    const r = n.matches("input") ? n : n.querySelector("input");
    this._quantityInput = r;
  }
  _listenForQuantityInputChange() {
    this._quantityInput && (F(this._quantityInput, "change", () => {
      this._onQuantityChange && this._onQuantityChange(Number(this._quantityInput.value));
    }), it(this._quantityInput, "value", (t, e) => {
      t !== e && this._onQuantityChange && this._onQuantityChange(Number(e));
    }));
  }
  _observeQuantityInputRemoval() {
    this._quantityInput && M(this._quantityInput, () => {
      var t;
      this._findQuantityInput(), this._listenForQuantityInputChange(), w("New quantity input", {
        input: this._quantityInput
      }), k(
        "quantity_input_removed",
        {
          recreated: !!this._quantityInput,
          theme: (t = window.Shopify.theme) == null ? void 0 : t.schema_name
        },
        0.01
      ), this._observeQuantityInputRemoval();
    });
  }
  _findQuantityElements() {
    const t = this._globalConfig.customSelectors.quantity;
    if (t) {
      const e = b(t);
      if (e.length)
        return e;
    }
    for (const [e, n] of Nt) {
      if (!n)
        continue;
      const r = b(n);
      if (r.length)
        return r;
    }
    return b(".product-form__quantity");
  }
  _findAddToCartForm() {
    const t = this._findCartForm();
    if (!t)
      return;
    const e = !!this._dealBlockSettings.subscriptionsEnabled || this._dealBlockSettings.dealBars.some(
      (n) => n.dealBarType === "subscription"
    );
    this._addToCartForm = new Le(
      t,
      !this._quantityInput,
      e,
      !!this._dealBlockSettings.abTestVariantNumber
    );
  }
  _findCartForm() {
    let t = this._placeholder.parentElement;
    for (; t; ) {
      for (const e of qt)
        for (const n of [
          this._globalConfig.customSelectors.addToCartButton,
          ...at,
          "button"
        ]) {
          if (!n)
            continue;
          const r = D(
            `${e} ${n}`,
            t
          );
          if (r)
            return r.closest(e);
        }
      t = t.parentElement;
    }
    return null;
  }
  _observeAddToCartFormRemoval() {
    var e;
    const t = (e = this._addToCartForm) == null ? void 0 : e.form;
    window.Shopify.designMode || !t || M(t, () => {
      var r, a;
      const n = this._findCartForm();
      n && ((r = this._addToCartForm) == null || r.replaceForm(n), k(
        "cart_form_removed",
        {
          theme: (a = window.Shopify.theme) == null ? void 0 : a.schema_name
        },
        0.01
      ), this._observeAddToCartFormRemoval());
    });
  }
  _findAddToCartButton() {
    const t = this._findAddToCartButtonElement() || this._findFormlessAddToCartButtonElement();
    if (!t) {
      this._warnAboutMissingAddToCartButton(), this._addToCartButton = null;
      return;
    }
    this._addToCartButton = new Ge(t);
  }
  _findAddToCartButtonElement() {
    var r;
    const t = (r = this.addToCartForm()) == null ? void 0 : r.form;
    if (!t)
      return null;
    if (this._globalConfig.customSelectors.addToCartButton) {
      const a = D(
        this._globalConfig.customSelectors.addToCartButton,
        t
      );
      if (a)
        return a;
    }
    const e = [];
    for (const a of at) {
      const l = b(a, t);
      e.push(...l);
    }
    const n = et(
      this._placeholder,
      e
    );
    return n || t.querySelector("button");
  }
  _findFormlessAddToCartButtonElement() {
    if (this._addToCartForm || this._globalConfig.featureFlags.intercept_cart_request !== !0 || !this._globalConfig.customSelectors.addToCartButton)
      return null;
    const t = this._globalConfig.customSelectors.addToCartButton;
    if (!t)
      return null;
    const e = b(t);
    return e.length === 0 ? null : et(
      this._placeholder,
      e,
      3
    );
  }
  _observeAddToCartButtonRemoval() {
    this._addToCartButton && M(this._addToCartButton.button, () => {
      var e;
      let t = this._findAddToCartButtonElement() || this._findFormlessAddToCartButtonElement();
      t ? this._addToCartButton.replaceButton(t) : this._addToCartButton = null, k(
        "add_to_cart_button_removed",
        {
          recreated: !!t,
          theme: (e = window.Shopify.theme) == null ? void 0 : e.schema_name
        },
        0.01
      ), this._observeAddToCartButtonRemoval();
    });
  }
  _warnAboutMissingAddToCartButton() {
    new URLSearchParams(window.location.search).get("source") !== "visualPreviewInitialLoad" && console.log(
      "%c[Kaching Bundles] Add to cart button not found. Please add a selector to the settings page or contact support.",
      "background: #f8d7da; color: #721c24; padding: 8px; border-left: 4px solid #f5c6cb;"
    );
  }
}
const Qe = (i, t, e, n, r) => {
  if (!e.stickyAtcEnabled || document.querySelector(".kaching-bundles-sticky-atc-wrapper"))
    return;
  const a = document.createElement("div");
  a.classList.add("kaching-bundles-sticky-atc-wrapper"), document.body.appendChild(a);
  const l = document.createElement("div");
  l.classList.add("kaching-bundles-sticky-atc-spacer"), a.appendChild(l);
  const s = document.createElement("kaching-bundles-sticky-atc");
  s.style.transition = "none", setTimeout(() => {
    s.style.transition = "";
  }, 100), s.setAttribute(
    "sticky-atc",
    JSON.stringify(e.stickyAtc)
  ), s.setAttribute("config", JSON.stringify(i)), s.setAttribute("translations", JSON.stringify(n)), s.setAttribute("product", JSON.stringify(r)), s.setAttribute("deal-block", JSON.stringify(e)), a.appendChild(s), s.addEventListener(
    "kaching-bundles-sticky-atc-clicked",
    () => {
      const f = t.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({
        top: f,
        behavior: "smooth"
      });
    }
  ), new IntersectionObserver(
    ([d]) => {
      const f = d.boundingClientRect.top < 0 && !d.isIntersecting;
      s.classList.toggle(
        "kaching-bundles-sticky-atc--visible",
        f
      );
    },
    {
      root: null,
      threshold: 0,
      rootMargin: "0px"
    }
  ).observe(t), new ResizeObserver(() => {
    const d = s.offsetHeight;
    l.style.height = `${d}px`;
  }).observe(s);
};
class Ct {
  constructor(t) {
    this._globalConfig = t, setTimeout(() => {
      const e = document.querySelector(
        'link[href*="kaching-bundles.css"]'
      );
      e && M(e, () => {
        var n;
        k(
          "css_removed",
          {
            theme: (n = window.Shopify.theme) == null ? void 0 : n.schema_name
          },
          0.01
        );
      });
    }, 100);
  }
  initialize() {
    this._setupTranslations();
    const t = b(
      "kaching-bundle, kaching-bundle-deals"
    );
    this._addProductIdForPlaceholders(t), t.length === 0 && this._addPlaceholders(), this._initializePlaceholders(), this._globalConfig.abTestsRunning && ye(), this._setupPlaceholderObserver();
  }
  _setupTranslations() {
    const t = U("script#kaching-bundles-translations") || [], e = t.find(
      (n) => n.locale === this._globalConfig.locale
    );
    this._translations = e == null ? void 0 : e.translations, Se(t);
  }
  _addProductIdForPlaceholders(t) {
    const e = U("script.kaching-bundles-product[data-main]");
    if (e)
      for (const n of t)
        n.getAttribute("product-id") || n.setAttribute("product-id", e.id);
  }
  _addPlaceholders() {
    if (!D("script.kaching-bundles-deal-block-settings"))
      return;
    const t = this._findPosition();
    if (!t)
      return;
    const e = U("script.kaching-bundles-product[data-main]"), n = e && e.id || this._globalConfig.productId, r = J("kaching-bundle");
    r.setAttribute("product-id", n), t.parentElement.insertBefore(r, t);
  }
  async _initializePlaceholders() {
    const t = [
      // kaching-bundle-deals is a legacy tag
      ...b("kaching-bundle, kaching-bundle-deals")
    ].filter((s) => s.getAttribute("product-id"));
    if (p("_initializePlaceholders", t), t.length === 0) {
      window.kachingBundlesInitialized = !0, window.dispatchEvent(new CustomEvent("kaching-bundles-initialized"));
      return;
    }
    if (t.filter(
      (s) => !O(s).initialized
    ).length === 0)
      return;
    const n = await this._fetchPlaceholdersData(t);
    p("placeholdersData", n);
    const r = Array.from(n.values()).map(({ dealBlock: s }) => s).filter((s) => s != null), a = Array.from(n.values()).map(({ product: s }) => s).filter((s) => s != null);
    await j(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken,
      a,
      r
    );
    const l = R();
    for (const s of t) {
      const { product: o, dealBlock: c } = n.get(s);
      if (!o || !c) {
        O(s).initialized = "skipped";
        continue;
      }
      await this._initializePlaceholder(
        s,
        o,
        c,
        l
      );
    }
    window.kachingBundlesInitialized = !0, window.dispatchEvent(new CustomEvent("kaching-bundles-initialized"));
  }
  async _initializePlaceholder(t, e, n, r) {
    var h, _;
    const a = e.id;
    this._globalConfig.webPixel ? (p("Tracking view with web pixel", window.Shopify.analytics), jt(() => {
      window.Shopify.analytics.publish("kaching_bundle_viewed", {
        product_id: a,
        deal_block_id: n.id,
        ab_test_variant_id: n.abTestVariantId,
        session_id: r
      });
    })) : (p("Tracking view without web pixel (legacy)"), setTimeout(() => {
      $t(
        this._globalConfig.shopifyDomain,
        n.id,
        a,
        n.abTestVariantId,
        r
      );
    }, 2e3));
    const l = {
      ...this._globalConfig.defaultTranslations,
      ...(h = this._translations) == null ? void 0 : h.system
    }, s = (_ = this._translations) == null ? void 0 : _.dealBlocks[n.id], o = { ...l, ...s }, c = b(
      "script.kaching-bundles-product:not([data-main])"
    ).map((v) => JSON.parse(v.textContent));
    await import("./kaching-bundles-block.js");
    const d = { ...this._globalConfig };
    d.currencyRate = Ue(
      this._globalConfig.currencyRate,
      n.currency
    ), n.dealBars.some(
      (v) => v.dealBarType === "quantity-break" && v.quantitySelector
    ) && (d.keepQuantityInput = !1);
    const f = new Re(t, d, n);
    f.initialize();
    const y = J(
      "kaching-bundles-block"
    );
    for (new $e(
      y,
      f,
      d,
      o,
      n,
      e,
      c
    ); t.firstChild; )
      t.removeChild(t.firstChild);
    t.appendChild(y), O(t).initialized = "true", ze(y), Qe(
      this._globalConfig,
      y,
      n,
      o,
      e
    );
  }
  _setupPlaceholderObserver() {
    if (window.Shopify.designMode)
      return;
    new MutationObserver((e) => {
      var r;
      e.some(
        (a) => Array.from(a.addedNodes).some((l) => {
          if (!(l instanceof HTMLElement)) return !1;
          const s = (o) => o.tagName === "KACHING-BUNDLE" && !O(o).initialized;
          return s(l) || Array.from(l.querySelectorAll("kaching-bundle")).some(
            (o) => s(o)
          );
        })
      ) && (this._globalConfig.featureFlags.reinitialize_morphed_placeholders ? (w("Initializing new kaching-bundle placeholder"), this._initializePlaceholders()) : document.querySelector(
        "#replo-fullpage-element, #replo-element-styles"
      ) || k(
        "kaching_bundle_added_v8",
        {
          theme: (r = window.Shopify.theme) == null ? void 0 : r.schema_name
        },
        0.01
      ));
    }).observe(document.body, {
      childList: !0,
      subtree: !0
    });
  }
  async _fetchPlaceholdersData(t) {
    var C, A;
    const e = t.map(
      (g) => Number(g.getAttribute("product-id"))
    ), n = this._globalConfig.locale === this._globalConfig.liquidLocale ? b("script.kaching-bundles-product[data-main]") : [], r = new Map(
      n.map((g) => {
        const I = JSON.parse(g.textContent);
        return I.variants.length === 250 ? null : [I.id, I];
      }).filter((g) => g !== null)
    ), a = e.filter(
      (g) => !r.has(g)
    ), l = b(
      "script.kaching-bundles-deal-block-settings"
    ), s = /* @__PURE__ */ new Map();
    for (const g of e) {
      const I = l.filter(
        (E) => Number(O(E).productId) === g
      );
      I.length && s.set(
        g,
        I.map(
          (E) => E.textContent ? JSON.parse(E.textContent) : null
        )
      );
    }
    const o = e.filter(
      (g) => !s.has(g)
    ), c = this._globalConfig.storefrontAccessToken ? new N(
      this._globalConfig.shopifyDomain,
      this._globalConfig.storefrontAccessToken
    ) : null, d = c && a.length > 0 ? z(c, {
      country: this._globalConfig.country,
      language: this._globalConfig.locale.split("-")[0].toUpperCase(),
      productIds: a,
      includeSellingPlans: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_selling_plans"
      ),
      includeAvailableQuantity: this._globalConfig.accessScopes.includes(
        "unauthenticated_read_product_inventory"
      ),
      useExternalMetafieldNamespace: !1
    }) : [], f = c && o.length > 0 ? St(c, { useExternalMetafieldNamespace: !1 }) : [], [y, h] = await Promise.all([
      d,
      f
    ]), _ = new Map(
      a.map((g) => [
        g,
        y.find((I) => I.id == g)
      ])
    ), v = new Map([...r, ..._]), u = R(), m = /* @__PURE__ */ new Map();
    for (const g of t) {
      const I = Number(g.getAttribute("product-id")), E = v.get(I);
      if (!E)
        continue;
      const lt = ((C = s.get(I)) == null ? void 0 : C.filter((S) => S)) || h;
      lt.sort((S, q) => {
        const ct = !!S.marketId, Ot = !!q.marketId;
        return ct === Ot ? 0 : ct ? -1 : 1;
      });
      let P = this._findApplicableDealBlocks(
        lt,
        E
      );
      p("applicableDealBlocks", P), P = P.filter((S) => S.marketId ? S.marketId === this._globalConfig.marketId : !0), P = P.filter((S) => {
        if (!S.abTestVariantId)
          return !0;
        const q = At(
          u,
          S.abTestVariantsCount
        );
        return S.abTestVariantNumber === q;
      }), this._globalConfig.b2bCustomer && (P = P.filter(
        (S) => !S.excludeB2bCustomers
      )), this._globalConfig.requireCustomerLogin && !this._globalConfig.isLoggedIn && (P = []);
      const Q = (A = g.getAttribute("manual-deal-block-id")) == null ? void 0 : A.trim();
      if (Q) {
        const S = P.findIndex(
          (q) => q.id === Q || q.nanoId === Q
        );
        if (w("Manual deal override", {
          deal: P[S],
          manualDealBlockId: Q,
          manualDealBlockIndex: S
        }), S > 0) {
          const [q] = P.splice(
            S,
            1
          );
          P.unshift(q);
        }
      }
      if (!P.length) {
        m.set(g, {
          product: E,
          dealBlock: null
        });
        continue;
      }
      m.set(g, {
        product: E,
        dealBlock: P[0]
      });
    }
    return m;
  }
  _findApplicableDealBlocks(t, e) {
    const n = [], r = t.filter(
      (o) => o.blockVisibility === "selected-products"
    );
    for (const o of r)
      o.selectedProductIds.map(Number).includes(e.id) && n.push(o);
    const a = t.filter(
      (o) => o.blockVisibility === "selected-collections"
    );
    for (const o of a)
      e.collectionIds.some(
        (c) => o.selectedCollectionIds.map(Number).includes(c)
      ) && n.push(o);
    const l = t.filter(
      (o) => o.blockVisibility === "excluded-products"
    );
    for (const o of l)
      !o.excludedProductIds.map(Number).includes(e.id) && !(o.excludedCollectionIds || []).some(
        (c) => e.collectionIds.includes(c)
      ) && n.push(o);
    const s = t.filter(
      (o) => o.blockVisibility === "all-products"
    );
    for (const o of s)
      n.push(o);
    return n;
  }
  _findPosition() {
    const t = this._findGempagesPosition();
    if (t)
      return t;
    const e = this._findThemePosition();
    if (e)
      return e;
    const n = this._findDefaultPosition();
    return n || null;
  }
  // Temporary
  _findGempagesPosition() {
    const t = b("gp-product-button");
    for (const e of t)
      if (!e.closest("gp-sticky"))
        return e;
    return null;
  }
  _findThemePosition() {
    for (const t of Nt) {
      const e = D(t[0]);
      if (e) {
        if (e.closest(
          ".dbtfy-sticky-addtocart, .cart-drawer, cart-drawer, cart-items"
        ))
          continue;
        return setTimeout(() => {
          var r;
          const n = e.closest(
            '[class*="cart"], [class*="Cart"]'
          );
          n && n.tagName.toLowerCase() !== "body" && !n.classList.toString().includes("add-to-cart") && !n.classList.toString().includes("AddToCart") && !n.classList.toString().includes("icartShopifyCartContent") && k(
            "theme_position_in_cart_drawer_v8",
            {
              selector: t[0],
              classes: n.classList.toString(),
              theme: (r = window.Shopify.theme) == null ? void 0 : r.schema_name
            },
            0.01
          );
        }), e;
      }
    }
    return null;
  }
  _findDefaultPosition() {
    for (const t of qt)
      for (const e of [
        this._globalConfig.customSelectors.addToCartButton,
        ...at,
        "button"
      ]) {
        if (!e)
          continue;
        const n = D(
          `${t} ${e}`
        );
        if (n)
          return n.parentElement;
      }
    return null;
  }
}
function Ue(i, t) {
  var e;
  return t ? ((e = window.Shopify.currency) == null ? void 0 : e.active) === t.currencyCode ? 1 : 1 / t.currencyRate * i : i;
}
function ze(i) {
  const t = () => typeof window.FastClick != "undefined" || typeof window.T4SThemeSP != "undefined" && typeof window.T4SThemeSP.FastClick != "undefined" || typeof window.BEEThemeSP != "undefined" && typeof window.BEEThemeSP.FastClick != "undefined", e = setInterval(() => {
    t() && (clearInterval(e), b("*", i).forEach(
      (n) => Rt(n, "needsclick")
    ));
  }, 500);
}
const It = (i) => {
  var t;
  ((t = window.Shopify.theme) == null ? void 0 : t.theme_store_id) === 801 ? setTimeout(() => new Ct(i).initialize(), 100) : new Ct(i).initialize();
}, Ft = () => {
  if (Mt()) {
    const r = b(
      "style#kaching-bundles-custom-css"
    );
    for (const a of r)
      a.remove();
    return;
  }
  const i = U(
    "script#kaching-bundles-config"
  );
  if (!i)
    return;
  w("Shopify domain:", i.shopifyDomain), Gt();
  const t = window.Shopify.currency;
  t && (i.currencyRate = Number(t.rate));
  const e = window.Shopify.country;
  e && (i.country = e);
  const n = window.Shopify.locale;
  n && (i.locale = n), window.kachingBundlesKeepQuantityInput && (i.keepQuantityInput = !0), It(i), window.Shopify.designMode && F(window, "shopify:section:load", () => {
    It(i);
  }), Ht(), Jt(), window.kachingBundlesApi = Ae(i), setTimeout(() => {
    Bt();
  }, 1e3);
};
window.__kachingBundlesInitializeInternal = Ft;
const wt = () => {
  window.kachingBundlesDisableAutoInitialize || Ft();
};
document.readyState === "loading" ? (p("Waiting for DOMContentLoaded"), document.addEventListener("DOMContentLoaded", wt)) : wt();
