(() => {
  if (window !== window.top) return;
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1174681241642517');
    fbq('track', 'PageView');

  const params = new URLSearchParams(location.search);
  const campaign = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"]) {
    if (params.has(key)) campaign[key] = params.get(key).slice(0, 100);
  }
  try {
    if (Object.keys(campaign).length) {
      sessionStorage.setItem("bwsCampaign", JSON.stringify(campaign));
    } else {
      Object.assign(campaign, JSON.parse(sessionStorage.getItem("bwsCampaign")));
    }
  } catch {
    // Attribution from the current URL still works when storage is restricted.
  }

  function track(event, details = {}) {
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", event, { ...campaign, ...details });
    }
  }

  const leadPlacements = new Set(["hero", "floating", "contact", "paket_landing", "paket_katalog", "paket_booking"]);
  document.querySelectorAll("[data-whatsapp-cta]").forEach(link => {
    link.addEventListener("click", () => {
      const placement = link.dataset.whatsappCta;
      if (leadPlacements.has(placement) && typeof window.fbq === "function") {
        window.fbq("track", "Lead", { ...campaign, placement });
      }
      track("WhatsAppClick", { placement });
    });
  });

  const demo = document.querySelector(".bws-contact");
  if (demo) track("ViewDemo", { page: demo.dataset.whatsappCta });

  const pricing = document.querySelector("#paket");
  if (pricing && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        track("ViewPricing");
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    observer.observe(pricing.querySelector("h2"));
  }
})();
