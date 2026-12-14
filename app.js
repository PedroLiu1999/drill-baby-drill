(function () {
  "use strict";

  function padSix(n) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    return String(num).padStart(6, "0");
  }

  function formatHitCount(n) {
    return padSix(n);
  }

  function nextHitCount(storage, seed) {
    var base = Number(seed) || 427;
    var key = "dbd_hit_counter";
    if (!storage || typeof storage.getItem !== "function") {
      return base + 1;
    }
    try {
      var raw = storage.getItem(key);
      var current = raw ? parseInt(raw, 10) : base;
      if (isNaN(current) || current < base) {
        current = base;
      }
      var next = current + 1;
      storage.setItem(key, String(next));
      return next;
    } catch (_err) {
      return base + 1;
    }
  }

  function validateJobRequest(data) {
    var d = data || {};
    var errors = [];
    var name = String(d.name || "").trim();
    var postcode = String(d.postcode || "").trim();
    var mobile = String(d.mobile || "").trim();
    var email = String(d.email || "").trim();
    var description = String(d.description || "").trim();

    if (!name) errors.push("Please enter your name.");
    if (!postcode) errors.push("Please enter your postcode or local area.");
    if (!mobile && !email) {
      errors.push("Please provide a mobile number or an email address.");
    }
    if (email && email.indexOf("@") === -1) {
      errors.push("Please enter a valid email address (or leave it blank if using mobile).");
    }
    if (!description) errors.push("Please describe the job you need help with.");

    return {
      ok: errors.length === 0,
      errors: errors
    };
  }

  function buildMailtoHref(toEmail, businessName, data) {
    var d = data || {};
    var subject = "[" + (businessName || "Drill Baby Drill") + "] Job request: " +
      String(d.service || "Odd Job") + " (" + String(d.postcode || "Local") + ")";
    var lines = [
      "Name: " + String(d.name || "").trim(),
      "Postcode / Area: " + String(d.postcode || "").trim(),
      "Mobile: " + (String(d.mobile || "").trim() || "(not given)"),
      "Email: " + (String(d.email || "").trim() || "(not given)"),
      "Service: " + String(d.service || "Other / Odd Job"),
      "Preferred Timing: " + String(d.timing || "Flexible"),
      "Weekend / Urgent: " + (d.urgent ? "Yes" : "No"),
      "",
      "Job Description:",
      String(d.description || "").trim()
    ];
    return "mailto:" + encodeURIComponent(String(toEmail || "")) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function getJobIconSvg(type) {
    var icons = {
      tv: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="6" width="30" height="20" fill="#001F54" stroke="#000" stroke-width="2"/><rect x="7" y="10" width="22" height="12" fill="#FFCC00"/><rect x="14" y="26" width="8" height="4" fill="#111"/><rect x="10" y="30" width="16" height="2" fill="#111"/></svg>',
      projector: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="4" y="5" width="28" height="16" fill="#FFFFCC" stroke="#001F54" stroke-width="2"/><rect x="10" y="25" width="16" height="7" fill="#001F54" stroke="#000" stroke-width="1.5"/><circle cx="21" cy="28.5" r="2.5" fill="#FFCC00"/><polygon points="16,21 20,21 23,25 13,25" fill="#C0C0C0"/></svg>',
      light: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="14" r="8" fill="#FFCC00" stroke="#000" stroke-width="2"/><rect x="14" y="22" width="8" height="6" fill="#001F54" stroke="#000" stroke-width="1.5"/><line x1="18" y1="2" x2="18" y2="5" stroke="#001F54" stroke-width="2"/><line x1="6" y1="14" x2="9" y2="14" stroke="#001F54" stroke-width="2"/><line x1="27" y1="14" x2="30" y2="14" stroke="#001F54" stroke-width="2"/></svg>',
      radiator: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="5" y="8" width="26" height="20" fill="#FFFFFF" stroke="#001F54" stroke-width="2"/><line x1="11" y1="10" x2="11" y2="26" stroke="#001F54" stroke-width="2.5"/><line x1="18" y1="10" x2="18" y2="26" stroke="#001F54" stroke-width="2.5"/><line x1="25" y1="10" x2="25" y2="26" stroke="#001F54" stroke-width="2.5"/><rect x="2" y="23" width="3" height="4" fill="#FFCC00" stroke="#000" stroke-width="1"/></svg>',
      loft: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><polygon points="18,4 33,18 3,18" fill="#001F54" stroke="#000" stroke-width="1.5"/><rect x="6" y="18" width="24" height="13" fill="#FFFFCC" stroke="#000" stroke-width="1.5"/><rect x="8" y="21" width="20" height="4" fill="#FFCC00" stroke="#000" stroke-width="1"/></svg>',
      roof: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><rect x="4" y="11" width="28" height="5" fill="#111111" stroke="#000" stroke-width="1.5"/><rect x="4" y="16" width="28" height="3" fill="#FFCC00" stroke="#000" stroke-width="1"/><rect x="6" y="19" width="24" height="12" fill="#001F54" stroke="#000" stroke-width="1.5"/><rect x="11" y="22" width="14" height="9" fill="#C0C0C0"/></svg>',
      car: '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><path d="M5 21 L9 13 H25 L31 21 V27 H5 Z" fill="#001F54" stroke="#000" stroke-width="1.5"/><rect x="10" y="15" width="6" height="5" fill="#FFFFCC"/><rect x="18" y="15" width="7" height="5" fill="#FFFFCC"/><circle cx="11" cy="27" r="3.5" fill="#FFCC00" stroke="#000" stroke-width="1.5"/><circle cx="25" cy="27" r="3.5" fill="#FFCC00" stroke="#000" stroke-width="1.5"/></svg>'
    };
    return icons[type] || icons.tv;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function initSite() {
    if (typeof document === "undefined" || typeof window === "undefined") return;
    var cfg = window.DBD_CONFIG;
    if (!cfg) return;

    var hdrName = document.getElementById("hdr-business-name");
    var hdrTag = document.getElementById("hdr-tagline");
    var hdrPhone = document.getElementById("hdr-phone-link");
    var sbPhone = document.getElementById("sb-phone-link");
    var sbEmail = document.getElementById("sb-email-link");
    var sbArea = document.getElementById("sb-area");
    var sbHours = document.getElementById("sb-hours");
    var sbPayments = document.getElementById("sb-payments");
    var ftrName = document.getElementById("ftr-business-name");
    var ftrUpdated = document.getElementById("ftr-updated");
    var photoPhone = document.getElementById("form-photo-phone");
    var gbLink = document.getElementById("guestbook-email-link");

    if (hdrName) hdrName.textContent = cfg.businessName.toUpperCase();
    if (hdrTag) hdrTag.textContent = cfg.tagline;
    if (hdrPhone) {
      hdrPhone.textContent = cfg.phoneDisplay;
      hdrPhone.href = "tel:" + cfg.phoneHref;
    }
    if (sbPhone) {
      sbPhone.textContent = cfg.phoneDisplay;
      sbPhone.href = "tel:" + cfg.phoneHref;
    }
    if (sbEmail) {
      sbEmail.textContent = cfg.email;
      sbEmail.href = "mailto:" + cfg.email;
    }
    if (sbArea) sbArea.textContent = cfg.serviceArea;
    if (sbHours) sbHours.textContent = cfg.hours;
    if (sbPayments) sbPayments.textContent = cfg.payments.join(", ");
    if (ftrName) ftrName.textContent = cfg.businessName;
    if (ftrUpdated) ftrUpdated.textContent = cfg.lastUpdated;
    if (photoPhone) photoPhone.textContent = cfg.phoneDisplay;
    if (gbLink) {
      gbLink.href = "mailto:" + encodeURIComponent(cfg.email) + "?subject=" + encodeURIComponent("Guestbook Entry for " + cfg.businessName);
    }

    var counterEl = document.getElementById("hit-counter");
    if (counterEl) {
      var count = nextHitCount(window.localStorage, cfg.hitCounterSeed);
      counterEl.textContent = formatHitCount(count);
    }

    var tbody = document.getElementById("services-tbody");
    var serviceSelect = document.getElementById("req-service");
    if (tbody && Array.isArray(cfg.services)) {
      tbody.innerHTML = "";
      cfg.services.forEach(function (svc) {
        var tr = document.createElement("tr");
        var tdName = el("td");
        var strong = el("strong", "", svc.name);
        tdName.appendChild(strong);
        var tdEx = el("td", "", svc.examples);
        var tdPrice = el("td", "price-cell", svc.guidePrice);
        tr.appendChild(tdName);
        tr.appendChild(tdEx);
        tr.appendChild(tdPrice);
        tbody.appendChild(tr);
      });
    }
    if (serviceSelect && Array.isArray(cfg.services)) {
      serviceSelect.innerHTML = "";
      cfg.services.forEach(function (svc) {
        var opt = el("option", "", svc.name);
        opt.value = svc.name;
        serviceSelect.appendChild(opt);
      });
      var otherOpt = el("option", "", "Other or odd job");
      otherOpt.value = "Other or odd job";
      serviceSelect.appendChild(otherOpt);
    }

    var rateCallout = document.getElementById("rate-callout");
    var rateHourly = document.getElementById("rate-hourly");
    if (rateCallout) rateCallout.textContent = cfg.callOutMinimum;
    if (rateHourly) rateHourly.textContent = cfg.hourlyGuideRate;

    var weDoList = document.getElementById("we-do-list");
    var weDontList = document.getElementById("we-dont-list");
    if (weDoList && Array.isArray(cfg.weDo)) {
      weDoList.innerHTML = "";
      cfg.weDo.forEach(function (item) {
        weDoList.appendChild(el("li", "", item));
      });
    }
    if (weDontList && Array.isArray(cfg.weDontDo)) {
      weDontList.innerHTML = "";
      cfg.weDontDo.forEach(function (item) {
        weDontList.appendChild(el("li", "", item));
      });
    }

    var jobsGrid = document.getElementById("past-jobs-grid");
    if (jobsGrid && Array.isArray(cfg.pastJobs)) {
      jobsGrid.innerHTML = "";
      cfg.pastJobs.forEach(function (job) {
        var card = el("article", "job-card");
        var thumb = el("div", "job-thumb");
        thumb.setAttribute("aria-hidden", "true");
        thumb.innerHTML = getJobIconSvg(job.icon);

        var body = el("div");
        body.appendChild(el("h3", "", job.title));
        body.appendChild(el("div", "job-meta", job.area + " · " + job.ballpark));
        body.appendChild(el("p", "", job.summary));

        card.appendChild(thumb);
        card.appendChild(body);
        jobsGrid.appendChild(card);
      });
    }

    var crewGrid = document.getElementById("crew-grid");
    if (crewGrid && Array.isArray(cfg.crew)) {
      crewGrid.innerHTML = "";
      cfg.crew.forEach(function (member) {
        var card = el("article", "crew-card");
        card.appendChild(el("h3", "", member.name));
        card.appendChild(el("div", "crew-role", member.role));
        card.appendChild(el("p", "", member.bio));
        var tool = el("div", "crew-tool");
        var b = el("strong", "", "Go-to tool: ");
        tool.appendChild(b);
        tool.appendChild(document.createTextNode(member.favouriteTool));
        card.appendChild(tool);
        crewGrid.appendChild(card);
      });
    }

    var gbList = document.getElementById("guestbook-list");
    if (gbList && Array.isArray(cfg.guestbook)) {
      gbList.innerHTML = "";
      cfg.guestbook.forEach(function (entry) {
        var card = el("article", "guestbook-entry");
        var quote = el("blockquote", "", '"' + entry.quote + '"');
        var meta = el("div", "guestbook-meta", "- " + entry.author + ", " + entry.area + " (" + entry.date + ")");
        card.appendChild(quote);
        card.appendChild(meta);
        gbList.appendChild(card);
      });
    }

    var form = document.getElementById("job-request-form");
    var statusBox = document.getElementById("form-status");
    if (form && statusBox) {
      form.addEventListener("submit", function (evt) {
        evt.preventDefault();
        var payload = {
          name: form.name.value,
          postcode: form.postcode.value,
          mobile: form.mobile.value,
          email: form.email.value,
          service: form.service.value,
          timing: form.timing.value,
          urgent: form.urgent.checked,
          description: form.description.value
        };

        var check = validateJobRequest(payload);
        if (!check.ok) {
          statusBox.hidden = false;
          statusBox.className = "form-status is-error";
          statusBox.innerHTML = "<strong>Missing details:</strong><ul>" +
            check.errors.map(function (e) { return "<li>" + e + "</li>"; }).join("") + "</ul>";
          return;
        }

        var mailtoUrl = buildMailtoHref(cfg.email, cfg.businessName, payload);

        if (cfg.formEndpoint && cfg.formEndpoint.trim() !== "") {
          statusBox.hidden = false;
          statusBox.className = "form-status is-ok";
          statusBox.textContent = "Sending your job request to the crew...";
          fetch(cfg.formEndpoint.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(payload)
          })
            .then(function (res) {
              if (!res.ok) throw new Error("HTTP " + res.status);
              statusBox.className = "form-status is-ok";
              statusBox.innerHTML = "<strong>Job request received.</strong> Thanks, " +
                payload.name.replace(/</g, "&lt;") +
                ". We will review it and send a quote shortly. Got photos? Text them to <strong>" +
                cfg.phoneDisplay + "</strong>.";
              form.reset();
            })
            .catch(function () {
              statusBox.className = "form-status is-error";
              statusBox.innerHTML = "<strong>Could not reach the form server.</strong> Please <a href=\"" +
                mailtoUrl + "\">click here to send your job request via email</a> or text us on <strong>" +
                cfg.phoneDisplay + "</strong>.";
            });
        } else {
          statusBox.hidden = false;
          statusBox.className = "form-status is-ok";
          statusBox.innerHTML = "<strong>Job request ready to send.</strong> " +
            "<a href=\"" + mailtoUrl + "\">Click here to open it in your email app</a>, " +
            "or text or WhatsApp the details (plus any photos) to <strong>" + cfg.phoneDisplay + "</strong>.";
        }
      });
    }
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", initSite);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      formatHitCount: formatHitCount,
      nextHitCount: nextHitCount,
      validateJobRequest: validateJobRequest,
      buildMailtoHref: buildMailtoHref
    };
  }
})();
