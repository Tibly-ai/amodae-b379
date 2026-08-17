window.cxs && window.cxs.setOptions({ prefix: "c2-" });
window.wsb=window.wsb||{};window.wsb["Theme13"]=window.wsb["Theme13"]||window.radpack("@widget/LAYOUT/bs-layout13-Theme-publish-Theme").then(function(t){return new t.default();});
window.wsb["FreemiumAd"]=function({adEndpoint:e,isPublish:t,containerId:a}){const o=1e4,r=/<script[^>]*>([\s\S]*)<\/script>/;let l,n,c;function i(e){e.preventDefault(),e.stopPropagation();const t=new CustomEvent("editor",{detail:{type:"showModal",modal:"plans",source:"freemiumAd"}});window.dispatchEvent(t)}function s(e){if(c=document.getElementById(a),!c)return;l=document.createElement("div"),l.style.cssText="width:100%;",c.prepend(l),n=document.createElement("div"),n.setAttribute("data-freemium-ad",!0),n.style.cssText=`overflow:hidden;width:100%;z-index:${o};position:fixed;left:0;`,n.innerHTML=(e||"").replace(r,""),c.prepend(n);const s=`${n.offsetHeight}px`;if(l.style.minHeight=s,window.requestAnimationFrame((()=>{const e=document.querySelector("[data-stickynav]");e&&"fixed"===e.style.position&&(e.style.top=s)})),t){const t=r.exec(e);if(t){const e=document.createElement("script");e.appendChild(document.createTextNode(t[1])),document.head.appendChild(e)}}else n.addEventListener("click",i,{useCapture:!0})}return function(){const a=t&&sessionStorage.getItem(e)||"";a?s(a):window.fetch(e).then((e=>e.ok&&e.text())).then((t=>{t&&(sessionStorage.setItem(e,t),s(t))})).catch((()=>{}))}(),function(){!t&&n&&n.removeEventListener("click",i,{useCapture:!0}),c&&(c.removeChild(l),c.removeChild(n))}};
window.wsb["FreemiumAd"](JSON.parse("{\"adEndpoint\":\"/markup/ad\",\"isPublish\":true,\"containerId\":\"freemium-ad-20551\"}"));
window.wsb["DynamicFontScaler"]=function({
    containerId,
    targetId,
    fontSizes,
    maxLines,
    prioritizeDefault
  }) {
    if (typeof document === 'undefined') return;
    let prevWindowWidth;
    const container = document.getElementById(containerId);
    const target = document.getElementById(targetId);
    function fits(scaler) {
      return getContentWidth(scaler) <= container.clientWidth && getNumLines(scaler) <= maxLines;
    }
    function fontSizeValue(scaler) {
      return parseInt(getComputedPropertyValue(scaler, 'font-size') || 0, 10);
    }
    function getScalerWithSmallestFont(scalerElements) {
      return scalerElements.sort((first, second) => {
        return fontSizeValue(first) - fontSizeValue(second);
      })[0];
    }
    function getBestFit(scalerElements) {
      if (scalerElements.length === 1) return scalerElements[0];
      const fitsList = scalerElements.filter(fits);
      if (fitsList.length === 1) return fitsList[0];
      if (!fitsList.length) return getScalerWithSmallestFont(scalerElements);

      // all scalers fit, so return the largest one in font-size pixels
      const orderedList = fitsList.sort((first, second) => {
        return fontSizeValue(second) - fontSizeValue(first);
      });
      return orderedList[0];
    }
    function calculateBestFit() {
      if (!container || !target || prevWindowWidth === window.innerWidth) return;

      // Don't apply dynamic font scaling to elements that have been manually sized by the C1
      if (target.hasAttribute('data-font-scaled')) {
        reset();
        return;
      }
      prevWindowWidth = window.innerWidth; // Keep track of the window width, as we don't care about height changes

      const scalerElements = getScalers();
      if (container.clientWidth && scalerElements.length) {
        const prevContainerWidth = container.style.width || '';
        container.style.width = '100%';
        initScalers(scalerElements);
        const bestFit = getBestFit(scalerElements);
        hideScalers(scalerElements);
        container.style.width = prevContainerWidth;
        const bestFitPx = getComputedPropertyValue(bestFit, 'font-size');
        const lastSize = target.getAttribute('data-last-size');
        if (bestFitPx && bestFitPx !== lastSize) {
          if (prioritizeDefault) {
            const currentSizePx = getComputedPropertyValue(target, 'font-size');
            // The current default size fits, so just keep that
            if (parseInt(bestFitPx, 10) >= parseInt(currentSizePx, 10)) return;
          }
          target.setAttribute('data-last-size', bestFitPx);
          let styleElement = document.querySelector(`#${targetId}-style`);
          if (!styleElement) {
            styleElement = document.createElement('style');
            styleElement.id = `${targetId}-style`;
            document.head.appendChild(styleElement);
          }
          styleElement.textContent = `#${target.id} { font-size: ${bestFitPx} !important; }`;
        }
      }
    }
    function reset() {
      target && target.removeAttribute('data-last-size');
      const styleElement = document.querySelector(`#${targetId}-style`);
      styleElement && styleElement.parentNode.removeChild(styleElement);
    }
    function getScalers() {
      return Array.prototype.slice.call(container.querySelectorAll(`[data-scaler-id="scaler-${containerId}"]`)).sort((first, second) => fontSizes.indexOf(first.getAttribute('data-size')) - fontSizes.indexOf(second.getAttribute('data-size')));
    }
    function getContentWidth(el) {
      const paddingLeft = parseInt(getComputedPropertyValue(el, 'padding-left') || 0, 10);
      const paddingRight = parseInt(getComputedPropertyValue(el, 'padding-right') || 0, 10);
      return el.scrollWidth + paddingLeft + paddingRight;
    }
    function getComputedPropertyValue(el, property) {
      return document.defaultView.getComputedStyle(el).getPropertyValue(property);
    }
    function getNumLines(el) {
      const containerHeight = el.offsetHeight;
      const lineHeight = parseInt(getComputedPropertyValue(el, 'line-height'), 10) || 1;
      return Math.floor(containerHeight / lineHeight);
    }
    function initScalers(elements) {
      elements.forEach(el => {
        el.style.display = 'inline-block';
        el.style.maxWidth = `${container.clientWidth}px`;
      });
    }
    function hideScalers(elements) {
      elements.forEach(el => {
        el.style.display = 'none';
        el.style.maxWidth = '';
      });
    }
    calculateBestFit();
    window.addEventListener('resize', calculateBestFit);
    return () => {
      reset();
      window.removeEventListener('resize', calculateBestFit);
    };
  };
window.wsb["DynamicFontScaler"](JSON.parse("{\"containerId\":\"tagline-container-20558\",\"targetId\":\"dynamic-tagline-20559\",\"fontSizes\":[\"xxxlarge\",\"xxlarge\",\"xlarge\"],\"maxLines\":4}"));
window.wsb["DynamicFontScaler"](JSON.parse("{\"containerId\":\"tagline-container-20560\",\"targetId\":\"dynamic-tagline-20561\",\"fontSizes\":[\"xxxlarge\",\"xxlarge\",\"xlarge\"],\"maxLines\":4}"));
window.wsb['context-bs-1']=JSON.parse("{\"env\":\"production\",\"renderMode\":\"PUBLISH\",\"fonts\":[\"playfair-display\",\"source-sans-pro\",\"montserrat\"],\"colors\":[\"#ded6ad\"],\"fontScale\":\"large\",\"locale\":\"en-US\",\"language\":\"en\",\"resellerId\":1,\"internalLinks\":{\"531271ee-fbb0-41f9-8cb8-12ba97f847da\":{\"pageId\":\"287f429b-ed6e-416e-aa2a-319409973b79\",\"widgetId\":null,\"routePath\":\"/\"}},\"isHomepage\":true,\"navigationMap\":{\"287f429b-ed6e-416e-aa2a-319409973b79\":{\"isFlyoutMenu\":false,\"active\":true,\"pageId\":\"287f429b-ed6e-416e-aa2a-319409973b79\",\"name\":\"Home\",\"href\":\"/\",\"target\":\"\",\"visible\":true,\"requiresAuth\":false,\"tags\":[],\"rel\":\"\",\"type\":\"page\",\"showInFooter\":false}},\"dials\":{\"colors\":[{\"id\":\"#ded6ad\",\"meta\":{\"primary\":\"rgb(222, 214, 173)\",\"accent\":\"rgb(17, 17, 17)\",\"neutral\":\"rgb(255, 255, 255)\"}}],\"fonts\":{\"primary\":{\"id\":\"playfair-display\",\"description\":\"Distinctive fonts that presents a 21st century take on a vintage, professional feel.\",\"tags\":[\"serif\",\"classic\",\"conservative\"],\"meta\":{\"order\":30,\"primary\":{\"id\":\"playfair-display\",\"name\":\"Playfair Display\",\"url\":\"//fonts.googleapis.com/css?family=Playfair+Display:400,700,900&display=swap\",\"family\":\"'Playfair Display', Georgia, serif\",\"size\":16,\"weight\":400,\"weights\":[400,700,900]},\"alternate\":{\"id\":\"open-sans\",\"name\":\"Open Sans\",\"url\":\"//fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,700,700i,800&display=swap\",\"family\":\"'Open Sans', arial, sans-serif\",\"size\":16,\"weight\":400,\"weights\":[300,400,700,800],\"styles\":{\"letterSpacing\":\"normal\",\"textTransform\":\"none\"}}},\"overridesAlternate\":[{\"locales\":[\"ja-JP\"],\"meta\":{\"alternate\":{\"family\":\"Open Sans, MS Mincho, '\uFF2D\uFF33 \uFF30\u660E\u671D', serif\"}}},{\"locales\":[\"ko-KR\"],\"meta\":{\"alternate\":{\"family\":\"Open Sans, '\uBC14\uD0D5', Batang, '\uBC14\uD0D5\uCCB4', BatangChe, serif\"}}},{\"locales\":[\"th-TH\"],\"meta\":{\"alternate\":{\"family\":\"Open Sans, Krungthep, Thonburi, Tahoma, sans-serif\"}}},{\"locales\":[\"zh-CN\",\"zh-SG\"],\"meta\":{\"alternate\":{\"family\":\"Open Sans, '\u534E\u6587\u9ED1\u4F53', STHeiti, Heiti SC, sans-serif\"}}},{\"locales\":[\"zh-HK\",\"zh-TW\"],\"meta\":{\"alternate\":{\"family\":\"Open Sans, Hiragino Sans GB, sans-serif\"}}}],\"overridesPrimary\":[{\"locales\":[\"vi-VN\",\"ta-IN\",\"mr-IN\",\"hi-IN\"],\"meta\":{\"primary\":{\"family\":\"Georgia, serif\"}}},{\"locales\":[\"ja-JP\"],\"meta\":{\"primary\":{\"family\":\"Playfair Display, Hiragino Mincho Pro, '\u30D2\u30E9\u30AE\u30CE\u660E\u671DPro', Hiragino Mincho ProN, '\u30D2\u30E9\u30AE\u30CE\u660E\u671DProN', serif\"}}},{\"locales\":[\"ko-KR\"],\"meta\":{\"primary\":{\"family\":\"Playfair Display, '\uC560\uD50C\uACE0\uB515', Apple SD Gothic Neo, '\uC560\uD50C\uACE0\uB515', AppleGothic, sans-serif\"}}},{\"locales\":[\"th-TH\"],\"meta\":{\"primary\":{\"family\":\"Playfair Display, Thonburi, Tahoma, sans-serif\"}}},{\"locales\":[\"zh-CN\",\"zh-SG\"],\"meta\":{\"primary\":{\"family\":\"Playfair Display, Hiragino Sans GB, sans-serif\"}}},{\"locales\":[\"zh-HK\",\"zh-TW\"],\"meta\":{\"primary\":{\"family\":\"Playfair Display, '\u5137\u9ED1 Pro', LiHei Pro, sans-serif\"}}}]},\"alternate\":{\"id\":\"source-sans-pro\",\"description\":\"\",\"tags\":[],\"meta\":{\"order\":20,\"alternate\":{\"id\":\"source-sans-pro\",\"name\":\"Source Sans Pro\",\"url\":\"//fonts.googleapis.com/css?family=Source+Sans+Pro:300,300i,400,400i,700,700i&display=swap\",\"family\":\"'Source Sans Pro', arial, sans-serif\",\"size\":16,\"weight\":400,\"weights\":[300,400,700],\"styles\":{\"letterSpacing\":\"normal\",\"textTransform\":\"none\"}}}},\"logo\":{\"id\":\"montserrat\",\"description\":\"Urban, upright, fonts that offer stylish, contemporary professionalism.\",\"tags\":[\"sans-serif\",\"modern\",\"clean\"],\"meta\":{\"order\":23,\"logo\":{\"id\":\"montserrat\",\"name\":\"Montserrat\",\"url\":\"//fonts.googleapis.com/css?family=Montserrat:600,700&display=swap\",\"family\":\"'Montserrat', sans-serif\",\"size\":16,\"weight\":700,\"weights\":[600,700],\"styles\":{\"letterSpacing\":\"4px\",\"textTransform\":\"uppercase\",\"fontWeight\":700,\"fontSize\":\"xlarge\"}}}}}},\"theme\":\"Theme13\"}");
Core.utils.renderBootstrap({elId:'bs-1',componentName:'@widget/MESSAGING/bs-Component',props:JSON.parse("{\"config\":{\"formSubmitEndpoint\":\"/messaging\",\"assetsHost\":\"https://img1.wsimg.com\",\"assetsBasePath\":\"/isteam\",\"contactsHost\":\"https://contacts.godaddy.com\",\"conversationsWebHost\":\"https://conversations.godaddy.com\",\"formSubmitHost\":\"https://contact.apps-api.instantpage.secureserver.net\",\"generateUrlHost\":\"https://url-generator.apps.secureserver.net\",\"vNextApiHost\":\"https://websites.api.godaddy.com\",\"vNextHost\":\"https://launch.godaddy.com/?path=edit\",\"reamazeApiHost\":\"https://{{brandId}}reamaze.godaddy.com\",\"reamazeJsSource\":\"https://cdn.reamaze.com/assets/reamaze-loader.js\",\"reamazeCookieJsSource\":\"https://cdn.reamaze.com/assets/reamaze-godaddy-loader.js\"},\"businessName\":\"Amodae\",\"reamazeBrandId\":\"69c5d37d-d09b-4723-81d8-0bd87176a6ef\",\"welcomeMessage\":\"Hi! Let us know how we can help and we\u2019ll respond shortly.\",\"formSuccessMessage\":\"Thanks for the message. We'll get back to you as soon as we can.\",\"emailOptInMessage\":\"Sign up to receive email updates, announcements, and more.\",\"emailOptInEnabled\":false,\"domainName\":\"amodae.godaddysites.com\",\"cookieBannerEnabled\":null,\"formFields\":[{\"keyName\":\"name\",\"type\":\"SINGLE_LINE\",\"label\":\"Name\",\"validation\":\"required\",\"required\":true},{\"keyName\":\"phone\",\"type\":\"PHONE\",\"label\":\"Mobile\",\"validation\":\"phone\",\"required\":true},{\"keyName\":\"email\",\"type\":\"EMAIL\",\"label\":\"Email\",\"validation\":\"email\",\"required\":true,\"replyTo\":true},{\"keyName\":\"message\",\"type\":\"MULTI_LINE\",\"label\":\"How can we help?\",\"validation\":\"required\",\"required\":true},{\"type\":\"SUBMIT\",\"label\":\"Send\"}],\"accountId\":\"0459fc0e-bbca-11ea-81dc-3417ebe73f0e\",\"websiteId\":\"69c5d37d-d09b-4723-81d8-0bd87176a6ef\",\"id\":\"b2cb05c0-f256-4109-9390-b68e9cbd4491\",\"staticContent\":{\"submitButtonLoadingLabel\":\"Sending\",\"infoStartTitle\":\"Conversations\",\"contactFormResponseErrorMessage\":\"Something went wrong while sending your message, please try again later\",\"infoStartDesc\":\"Respond smarter and faster to website messages, text messages and Facebook Messenger. Receive instant notifications, reply from anywhere, all from your phone.\",\"infoStartTag\":\"New\",\"phoneValidationErrorMessage\":\"Please enter a valid phone number.\",\"defaultCancelButtonLabel\":\"Cancel\",\"contactsLinkInfoMessaging\":\"Contacts from your website messaging form are captured in Connections.\",\"defaultSubmitButtonLabel\":\"Send\",\"endOfChat\":\"end of chat\",\"infoConnectedDesc\":\"You are connected to the Conversations mobile app and are currently receiving all website messages there.\",\"infoRecommendedTag\":\"Recommended\",\"infoStartLink\":\"Get Started\",\"phoneUsOnlyValidationErrorMessage\":\"Please enter a valid U.S. mobile phone number.\",\"infoIncludedTag\":\"Included\",\"infoPublishRequiredDesc\":\"A publish is needed in order to complete this first step of enabling this feature.\",\"infoPendingLoginDesc\":\"A text message has been sent to you to download the Conversations app. Please download and install to complete set up.\",\"termsOfSerivce\":\"Terms of Service\",\"infoUnavailableDesc\":\"We currently only allow this to work with one website. To use this feature on this website, please disconnect from the active one.\",\"recaptchaDisclosure\":\"This site is protected by reCAPTCHA and the Google {privacyPolicy} and {termsOfSerivce} apply.\",\"emailValidationErrorMessage\":\"Please enter a valid email address.\",\"privacyPolicyURL\":\"https://policies.google.com/privacy\",\"infoUnavailableTitle\":\"Conversations\",\"requiredValidationErrorMessage\":\"Please fill in this required field\",\"infoUnavailableTag\":\"Unavailable\",\"contactsLinkText\":\"Manage my contacts\",\"privacyPolicy\":\"Privacy Policy\",\"infoPublishRequiredLink\":\"Publish Now\",\"infoPendingLoginLink\":\"Resend Link\",\"infoConnectedTitle\":\"Conversations Mobile App\",\"termsOfSerivceURL\":\"https://policies.google.com/terms\",\"messagesRatesLegalDisclosure\":\"By submitting your phone number, you agree to receive text messages from us. Message/ data rates may apply.\",\"emailMaxCountValidationErrorMessage\":\"Your email address is too long\",\"infoConnectedTag\":\"Connected\"},\"emailConfirmationMessage\":\"We've sent you a confirmation email, please click the link to verify your address.\",\"recaptchaType\":\"V3\",\"isMobile\":null,\"notificationPreference\":\"REAMAZE\",\"isReseller\":false,\"reamazePromptEnabled\":true,\"reamazeThemeColor\":\"#ded6ad\",\"reamazePosition\":\"bottom-right\",\"reamazeAvatarImage\":\"\",\"reamazeFaqEnabled\":true,\"reamazeAllowBotProcessing\":true,\"widgetId\":\"b2cb05c0-f256-4109-9390-b68e9cbd4491\",\"section\":\"default\",\"category\":\"neutral\",\"locale\":\"en-US\",\"env\":\"production\",\"renderMode\":\"PUBLISH\"}"),context:JSON.parse("{\"widgetId\":\"b2cb05c0-f256-4109-9390-b68e9cbd4491\",\"widgetType\":\"MESSAGING\",\"widgetPreset\":\"messaging1\",\"section\":\"default\",\"category\":\"neutral\",\"fontSize\":\"medium\",\"fontFamily\":\"alternate\",\"websiteThemeOverrides\":{},\"widgetThemeOverrides\":{}}"),contextKey:'context-bs-1',radpack:"@widget/MESSAGING/bs-Component"});
document.getElementById('page-20548').addEventListener('click', function() {}, false);
"use strict";Core.utils.onAllowCookieTracking(() => {window.dataLayer && Array.isArray(window.dataLayer) && window.dataLayer.some(e => (e === null || e === void 0 ? void 0 : e[0]) === "consent" && (e === null || e === void 0 ? void 0 : e[1]) === "default") && (window.gtag = window.gtag || function () {window.dataLayer.push(arguments);}, window.gtag("consent", "update", {ad_user_data: "granted",ad_personalization: "granted",ad_storage: "granted",analytics_storage: "granted"}));});
var t=document.createElement("script");t.type="text/javascript",t.addEventListener("load",()=>{window.tti.calculateTTI(({name:t,value:e}={})=>{let i={"wam_site_hasPopupWidget":false,"wam_site_hasMessagingWidget":true,"wam_site_headerTreatment":false,"wam_site_hasSlideshow":false,"wam_site_hasFreemiumBanner":true,"wam_site_businessCategory":"coming_soon","wam_site_theme":"layout13","wam_site_locale":"en-US","wam_site_fontPack":"playfair-display","wam_site_cookieBannerEnabled":true,"wam_site_membershipEnabled":true,"wam_site_hasHomepageHTML":false,"wam_site_hasHomepageShop":false,"wam_site_hasHomepageOla":false,"wam_site_hasHomepageBlog":false,"wam_site_hasShop":false,"wam_site_hasOla":false,"wam_site_planType":"freemiumV1","wam_site_isHomepage":true,"wam_site_htmlWidget":false};window.networkInfo&&window.networkInfo.downlink&&(i=Object.assign({},i,{["wam_site_networkSpeed"]:window.networkInfo.downlink.toFixed(2)})),window.tti.setCustomProperties(i),window.tti._collectVitals({name:t,value:e})})}),t.setAttribute("src","//img1.wsimg.com/traffic-assets/js/tccl-tti.min.js"),document.body.appendChild(t);