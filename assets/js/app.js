/*
 * UUM Ranger — Phase 3 E-Portfolio renderer
 * Renders window.PORTFOLIO_CONTENT into the page shell and handles the
 * design preview, active section navigation and Figma embed conversion.
 */
(function () {
  "use strict";

  var DATA = window.PORTFOLIO_CONTENT;

  if (!DATA || typeof DATA !== "object") {
    var contentRoot = document.getElementById("content");
    if (contentRoot) {
      contentRoot.innerHTML =
        '<section class="render-error"><h1>Content could not be loaded</h1>' +
        "<p>Check that <code>assets/js/content.js</code> defines " +
        "<code>window.PORTFOLIO_CONTENT</code> and that both scripts are loaded.</p></section>";
    }
    return;
  }

  var meta = DATA.meta || {};
  var layouts = Array.isArray(meta.layouts) ? meta.layouts : [];
  var defaultLayout = layouts.some(function (layout) {
    return layout.id === meta.defaultLayout;
  })
    ? meta.defaultLayout
    : (layouts[0] && layouts[0].id) || "signal";
  var activeLayout = defaultLayout;

  var ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return ESCAPES[character];
    });
  }

  function list(value) {
    return Array.isArray(value) ? value : [];
  }

  function text(value, fallback) {
    var result = value == null ? "" : String(value).trim();
    return result || fallback || "";
  }

  function safeHref(value) {
    var href = String(value == null ? "" : value).trim();
    if (/^#[A-Za-z][A-Za-z0-9:_-]*$/.test(href)) {
      return href;
    }
    if (/^https:\/\//i.test(href)) {
      return href;
    }
    return "#";
  }

  function severityKey(value) {
    return String(value || "unrated")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "unrated";
  }

  function resolveFigmaUrl(raw) {
    var candidate = typeof raw === "string" ? raw.trim() : "";
    if (!candidate) {
      return null;
    }

    var url;
    try {
      url = new URL(candidate);
    } catch (error) {
      return null;
    }

    if (url.protocol !== "https:") {
      return null;
    }

    var host = url.hostname.toLowerCase();
    if (host !== "figma.com" && host !== "www.figma.com" && host !== "embed.figma.com") {
      return null;
    }

    var href = url.toString();
    var embed = host === "embed.figma.com" || url.pathname.indexOf("/embed") === 0
      ? href
      : "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(href);

    return { href: href, embed: embed };
  }

  /* ------------------------------------------------------------
   * Small render helpers
   * ------------------------------------------------------------ */

  function sectionHead(section, titleId) {
    return (
      '<header class="section-head">' +
      '<p class="section-kicker">' +
      '<span class="section-number" aria-hidden="true">' + escapeHtml(section.number) + "</span>" +
      '<span class="section-kicker-text">' + escapeHtml(section.kicker) + "</span>" +
      "</p>" +
      '<h2 id="' + escapeHtml(titleId) + '">' + escapeHtml(section.title) + "</h2>" +
      '<p class="section-lede">' + escapeHtml(section.lede) + "</p>" +
      "</header>"
    );
  }

  function figure(item, figureClass, imageClass, lazy) {
    return (
      '<figure class="' + figureClass + '">' +
      '<img src="' + escapeHtml(item.src) + '" alt="' + escapeHtml(item.alt) + '"' +
      (imageClass ? ' class="' + imageClass + '"' : "") +
      (lazy === false ? "" : ' loading="lazy"') +
      ' decoding="async">' +
      (item.caption ? "<figcaption>" + escapeHtml(item.caption) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  /* ------------------------------------------------------------
   * Header, notice and hero
   * ------------------------------------------------------------ */

  function renderChrome() {
    if (meta.title) {
      document.title = meta.title;
    }
    var metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && meta.description) {
      metaDescription.setAttribute("content", meta.description);
    }

    var brand = document.getElementById("brand");
    if (brand) {
      brand.setAttribute(
        "aria-label",
        text(meta.shortTitle, "UUM Ranger") + " — back to top"
      );
      brand.innerHTML =
        '<span class="brand-mark" aria-hidden="true">' + escapeHtml(text(meta.monogram, "UR")) + "</span>" +
        '<span class="brand-text">' +
        "<strong>" + escapeHtml(text(meta.shortTitle, "UUM Ranger")) + "</strong>" +
        "<small>" + escapeHtml(text(meta.tagline, "Phase 3 · Usability E-Portfolio")) + "</small>" +
        "</span>";
    }

    var notice = document.getElementById("template-notice");
    if (notice && meta.showTemplateNotice) {
      notice.hidden = false;
      notice.innerHTML =
        '<div class="notice-inner">' +
        "<strong>Template preview</strong>" +
        "<span>" + escapeHtml(text(meta.templateNotice, "Replace the demo copy before submission.")) + "</span>" +
        "</div>";
    }

    var heroNode = document.getElementById("hero");
    if (heroNode) {
      var hero = DATA.hero || {};
      var heroMeta = [meta.author, meta.course, meta.date]
        .map(function (item) { return text(item); })
        .filter(Boolean);

      var stats = list(hero.stats).map(function (stat) {
        return (
          '<div class="stat">' +
          '<span class="stat-value">' + escapeHtml(stat.value) + "</span>" +
          '<span class="stat-label">' + escapeHtml(stat.label) + "</span>" +
          "</div>"
        );
      }).join("");

      var primary = hero.primaryCta || {};
      var secondary = hero.secondaryCta || {};

      heroNode.innerHTML =
        '<div class="hero-copy">' +
        '<p class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span>' + escapeHtml(hero.eyebrow) + "</p>" +
        '<h1 id="hero-title">' + escapeHtml(hero.title) + "</h1>" +
        '<p class="hero-subtitle">' + escapeHtml(hero.subtitle) + "</p>" +
        '<p class="hero-summary">' + escapeHtml(hero.summary) + "</p>" +
        (heroMeta.length
          ? '<ul class="hero-meta" aria-label="Portfolio details">' +
            heroMeta.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
            "</ul>"
          : "") +
        '<div class="hero-actions">' +
        (primary.label
          ? '<a class="button button--primary" href="' + safeHref(primary.href) + '">' +
            escapeHtml(primary.label) + ' <span aria-hidden="true">→</span></a>'
          : "") +
        (secondary.label
          ? '<a class="button button--ghost" href="' + safeHref(secondary.href) + '">' +
            escapeHtml(secondary.label) + "</a>"
          : "") +
        "</div>" +
        "</div>" +
        '<figure class="hero-figure">' +
        '<img src="' + escapeHtml(hero.image) + '" alt="' + escapeHtml(hero.imageAlt) + '" width="960" height="720" decoding="async">' +
        (hero.imageCaption ? "<figcaption>" + escapeHtml(hero.imageCaption) + "</figcaption>" : "") +
        "</figure>" +
        (stats ? '<div class="hero-stats" aria-label="Study at a glance">' + stats + "</div>" : "");
    }
  }

  function renderRail() {
    var rail = document.getElementById("section-rail");
    if (!rail) {
      return;
    }

    var items = list(DATA.navigation).map(function (item) {
      return (
        "<li>" +
        '<a class="rail-link" href="' + safeHref("#" + item.id) + '" data-section="' + escapeHtml(item.id) + '">' +
        '<span class="rail-number" aria-hidden="true">' + escapeHtml(item.number) + "</span>" +
        '<span class="rail-text">' + escapeHtml(item.label) + "</span>" +
        "</a>" +
        "</li>"
      );
    }).join("");

    rail.innerHTML =
      '<p class="rail-label">On this page</p>' +
      '<ol class="rail-list">' + items + "</ol>" +
      '<p class="rail-note">Testing → Evidence → Iteration → Prototype</p>';
  }

  /* ------------------------------------------------------------
   * Section 01 — Usability Testing
   * ------------------------------------------------------------ */

  function renderTesting() {
    var node = document.getElementById("usability-testing");
    var testing = DATA.usabilityTesting;
    if (!node || !testing) {
      return;
    }

    var objectives = list(testing.objectives).map(function (item, index) {
      return (
        '<li class="objective">' +
        '<span class="objective-index" aria-hidden="true">' + String(index + 1).padStart(2, "0") + "</span>" +
        "<div>" +
        "<h4>" + escapeHtml(item.title) + "</h4>" +
        "<p>" + escapeHtml(item.detail) + "</p>" +
        "</div>" +
        "</li>"
      );
    }).join("");

    var participants = list(testing.participants).map(function (participant, index) {
      return (
        '<article class="participant-card">' +
        '<span class="participant-id">' + escapeHtml(text(participant.id, "P" + (index + 1))) + "</span>" +
        '<div class="participant-info">' +
        "<h4>" + escapeHtml(participant.name) + "</h4>" +
        "<p>" + escapeHtml(participant.meta) + "</p>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    var tasks = list(testing.tasks).map(function (task, index) {
      return (
        '<article class="task-card">' +
        '<div class="task-top">' +
        '<span class="task-id">' + escapeHtml(text(task.id, "T" + (index + 1))) + "</span>" +
        '<span class="task-kind">Scenario</span>' +
        "</div>" +
        "<h4>" + escapeHtml(task.title) + "</h4>" +
        "<p>" + escapeHtml(task.detail) + "</p>" +
        "</article>"
      );
    }).join("");

    var procedure = list(testing.procedure).map(function (step, index) {
      return (
        '<li class="procedure-step">' +
        '<span class="procedure-number" aria-hidden="true">' + escapeHtml(text(step.step, String(index + 1).padStart(2, "0"))) + "</span>" +
        '<div class="procedure-content">' +
        "<h4>" + escapeHtml(step.title) + "</h4>" +
        "<p>" + escapeHtml(step.detail) + "</p>" +
        "</div>" +
        "</li>"
      );
    }).join("");

    var media = list(testing.media).map(function (item) {
      return figure(item, "media-item", "", true);
    }).join("");

    var notes = list(testing.observations).map(function (note) {
      return (
        '<li class="note-row">' +
        '<span class="note-person">' + escapeHtml(note.participant) + "</span>" +
        "<p>" + escapeHtml(note.note) + "</p>" +
        "</li>"
      );
    }).join("");

    node.innerHTML =
      sectionHead(testing, "testing-title") +
      '<div class="section-body testing-body">' +

      '<section class="block block--objectives" aria-labelledby="objectives-title">' +
      '<div class="block-head">' +
      '<h3 id="objectives-title">' + escapeHtml(text(testing.objectivesTitle, "Testing objectives")) + "</h3>" +
      '<span class="block-tag">Why we tested</span>' +
      "</div>" +
      '<ol class="objective-list">' + objectives + "</ol>" +
      "</section>" +

      '<section class="block block--participants" aria-labelledby="participants-title">' +
      '<div class="block-head">' +
      '<h3 id="participants-title">' + escapeHtml(text(testing.participantsTitle, "Participants (users)")) + "</h3>" +
      '<span class="block-tag">Who took part</span>' +
      "</div>" +
      (testing.participantsNote
        ? '<p class="block-note">' + escapeHtml(testing.participantsNote) + "</p>"
        : "") +
      '<div class="participant-grid">' + participants + "</div>" +
      "</section>" +

      '<section class="block block--tasks" aria-labelledby="tasks-title">' +
      '<div class="block-head">' +
      '<h3 id="tasks-title">' + escapeHtml(text(testing.tasksTitle, "Tasks & scenarios")) + "</h3>" +
      '<span class="block-tag">What users did</span>' +
      "</div>" +
      (testing.tasksNote
        ? '<p class="block-note">' + escapeHtml(testing.tasksNote) + "</p>"
        : "") +
      '<div class="task-grid">' + tasks + "</div>" +
      "</section>" +

      '<section class="block block--procedure" aria-labelledby="procedure-title">' +
      '<div class="block-head">' +
      '<h3 id="procedure-title">' + escapeHtml(text(testing.procedureTitle, "Testing procedure")) + "</h3>" +
      '<span class="block-tag">How sessions ran</span>' +
      "</div>" +
      '<ol class="procedure-list">' + procedure + "</ol>" +
      "</section>" +

      '<section class="block block--media" aria-labelledby="media-title">' +
      '<div class="block-head">' +
      '<h3 id="media-title">' + escapeHtml(text(testing.mediaTitle, "Screenshots & photos")) + "</h3>" +
      "</div>" +
      (testing.mediaNote
        ? '<p class="block-note">' + escapeHtml(testing.mediaNote) + "</p>"
        : "") +
      '<div class="media-grid">' + media + "</div>" +
      "</section>" +

      '<section class="block block--observations" aria-labelledby="observations-title">' +
      '<div class="block-head">' +
      '<h3 id="observations-title">' + escapeHtml(text(testing.observationsTitle, "Observation notes")) + "</h3>" +
      "</div>" +
      (testing.observationsNote
        ? '<p class="block-note">' + escapeHtml(testing.observationsNote) + "</p>"
        : "") +
      '<ul class="note-list">' + notes + "</ul>" +
      "</section>" +

      "</div>";
  }

  /* ------------------------------------------------------------
   * Section 02 — UX Findings & Analysis
   * ------------------------------------------------------------ */

  function renderFindings() {
    var node = document.getElementById("ux-findings");
    var findings = DATA.findings;
    if (!node || !findings) {
      return;
    }

    var keyObservations = list(findings.keyObservations).map(function (item) {
      return (
        '<article class="observation-card">' +
        '<span class="observation-tag">' + escapeHtml(item.tag) + "</span>" +
        "<h4>" + escapeHtml(item.title) + "</h4>" +
        "<p>" + escapeHtml(item.detail) + "</p>" +
        "</article>"
      );
    }).join("");

    var problems = list(findings.problems).map(function (problem) {
      return (
        '<article class="finding-card" data-severity="' + escapeHtml(severityKey(problem.severity)) + '">' +
        '<header class="finding-head">' +
        '<span class="finding-id">' + escapeHtml(problem.id) + "</span>" +
        '<h4>' + escapeHtml(problem.title) + "</h4>" +
        '<div class="finding-badges">' +
        '<span class="badge badge--severity">Severity: ' + escapeHtml(text(problem.severity, "Not rated")) + "</span>" +
        '<span class="badge badge--priority">Priority: ' + escapeHtml(text(problem.priority, "—")) + "</span>" +
        "</div>" +
        "</header>" +
        '<dl class="finding-details">' +
        '<div class="finding-detail">' +
        "<dt>Supporting evidence</dt>" +
        "<dd>" + escapeHtml(problem.evidence) + "</dd>" +
        "</div>" +
        '<div class="finding-detail">' +
        "<dt>UX implication</dt>" +
        "<dd>" + escapeHtml(problem.implication) + "</dd>" +
        "</div>" +
        "</dl>" +
        "</article>"
      );
    }).join("");

    var implications = findings.implications || {};
    var implicationItems = list(implications.points).map(function (point) {
      return "<li>" + escapeHtml(point) + "</li>";
    }).join("");

    node.innerHTML =
      sectionHead(findings, "findings-title") +
      '<div class="section-body findings-body">' +

      '<section class="block block--key-observations" aria-labelledby="key-observations-title">' +
      '<div class="block-head">' +
      '<h3 id="key-observations-title">' + escapeHtml(text(findings.keyObservationsTitle, "Key observations")) + "</h3>" +
      '<span class="block-tag">Patterns across sessions</span>' +
      "</div>" +
      '<div class="observation-grid">' + keyObservations + "</div>" +
      "</section>" +

      '<section class="block block--problems" aria-labelledby="problems-title">' +
      '<div class="block-head">' +
      '<h3 id="problems-title">' + escapeHtml(text(findings.problemsTitle, "Usability problems")) + "</h3>" +
      '<span class="block-tag">Severity · priority · evidence</span>' +
      "</div>" +
      '<div class="finding-list">' + problems + "</div>" +
      "</section>" +

      (implicationItems
        ? '<aside class="implications" aria-labelledby="implications-title">' +
          '<div class="implications-head">' +
          '<p class="eyebrow">From insight to action</p>' +
          '<h3 id="implications-title">' + escapeHtml(text(implications.title, "UX implications")) + "</h3>" +
          (implications.lede ? '<p class="implications-lede">' + escapeHtml(implications.lede) + "</p>" : "") +
          "</div>" +
          '<ol class="implications-list">' + implicationItems + "</ol>" +
          "</aside>"
        : "") +

      "</div>";
  }

  /* ------------------------------------------------------------
   * Section 03 — Prototype Iteration
   * ------------------------------------------------------------ */

  function renderIteration() {
    var node = document.getElementById("prototype-iteration");
    var iteration = DATA.iteration;
    if (!node || !iteration) {
      return;
    }

    var changes = list(iteration.changes).map(function (change, index) {
      var before = figure(
        { src: change.beforeImage, alt: change.beforeAlt, caption: change.beforeCaption },
        "change-figure change-figure--before",
        "",
        true
      );
      var after = figure(
        { src: change.afterImage, alt: change.afterAlt, caption: change.afterCaption },
        "change-figure change-figure--after",
        "",
        true
      );

      return (
        '<article class="change-card">' +
        '<header class="change-head">' +
        '<span class="change-index">' + escapeHtml(text(change.id, "Change " + (index + 1))) + "</span>" +
        '<h3 class="change-title">' + escapeHtml(change.title) + "</h3>" +
        "</header>" +
        '<ol class="change-flow" aria-label="Before, finding, design change and after">' +
        '<li class="stage stage--before">' +
        '<span class="stage-label">Before</span>' +
        '<p>' + escapeHtml(change.before) + "</p>" +
        "</li>" +
        '<li class="stage stage--finding">' +
        '<span class="stage-label">Finding</span>' +
        '<p>' + escapeHtml(change.finding) + "</p>" +
        "</li>" +
        '<li class="stage stage--change">' +
        '<span class="stage-label">Design change</span>' +
        '<p>' + escapeHtml(change.change) + "</p>" +
        "</li>" +
        '<li class="stage stage--after">' +
        '<span class="stage-label">After</span>' +
        '<p>' + escapeHtml(change.after) + "</p>" +
        "</li>" +
        "</ol>" +
        '<div class="change-media">' + before + after + "</div>" +
        '<div class="change-notes">' +
        '<p class="change-note"><strong>Rationale</strong>' + escapeHtml(change.rationale) + "</p>" +
        '<p class="change-note change-note--principle"><strong>Design principle</strong>' + escapeHtml(change.principle) + "</p>" +
        "</div>" +
        "</article>"
      );
    }).join("");

    var reflectionPoints = list(iteration.reflectionPoints).map(function (point) {
      return "<li>" + escapeHtml(point) + "</li>";
    }).join("");

    node.innerHTML =
      sectionHead(iteration, "iteration-title") +
      '<div class="section-body iteration-body">' +
      '<div class="change-list">' + changes + "</div>" +
      '<aside class="reflection" aria-labelledby="reflection-title">' +
      '<figure class="reflection-media">' +
      '<img src="' + escapeHtml(iteration.reflectionImage) + '" alt="' + escapeHtml(iteration.reflectionImageAlt) + '" loading="lazy" decoding="async">' +
      (iteration.reflectionCaption ? "<figcaption>" + escapeHtml(iteration.reflectionCaption) + "</figcaption>" : "") +
      "</figure>" +
      '<div class="reflection-copy">' +
      '<p class="eyebrow">Reflection</p>' +
      '<h3 id="reflection-title">' + escapeHtml(text(iteration.reflectionTitle, "What did we learn from our users?")) + "</h3>" +
      "<p>" + escapeHtml(iteration.reflectionBody) + "</p>" +
      (reflectionPoints ? '<ul class="reflection-points">' + reflectionPoints + "</ul>" : "") +
      "</div>" +
      "</aside>" +
      "</div>";
  }

  /* ------------------------------------------------------------
   * Section 04 — Phase 3 Endpoint and footer
   * ------------------------------------------------------------ */

  function renderEndpoint() {
    var node = document.getElementById("phase-3-endpoint");
    var endpoint = DATA.endpoint;
    if (!node || !endpoint) {
      return;
    }

    var figma = resolveFigmaUrl(endpoint.figmaUrl);
    var checklist = list(endpoint.checklist).map(function (item) {
      return (
        '<li><span class="check" aria-hidden="true">✓</span>' + escapeHtml(item) + "</li>"
      );
    }).join("");

    var figmaPanel;
    if (figma) {
      figmaPanel =
        '<div class="figma-frame">' +
        '<iframe src="' + escapeHtml(figma.embed) + '" title="' + escapeHtml(text(endpoint.figmaTitle, "Figma prototype")) + '" loading="lazy" allowfullscreen></iframe>' +
        "</div>";
    } else {
      figmaPanel =
        '<div class="figma-frame figma-frame--empty">' +
        '<div class="figma-fallback">' +
        '<span class="figma-fallback-icon" aria-hidden="true">F</span>' +
        '<p class="figma-fallback-eyebrow">' + escapeHtml(text(endpoint.figmaTitle, "Prototype embed")) + "</p>" +
        "<h4>" + escapeHtml(text(endpoint.figmaFallbackTitle, "Add your Figma prototype link")) + "</h4>" +
        "<p>" + escapeHtml(endpoint.figmaFallbackDetail) + "</p>" +
        "<code>endpoint.figmaUrl</code>" +
        "</div>" +
        "</div>";
    }

    node.innerHTML =
      sectionHead(endpoint, "endpoint-title") +
      '<div class="section-body endpoint-body">' +
      '<div class="endpoint-grid">' +
      '<div class="endpoint-copy">' +
      '<p class="endpoint-summary">' + escapeHtml(endpoint.summary) + "</p>" +
      (checklist
        ? '<ul class="endpoint-checklist" aria-label="Phase 3 status">' + checklist + "</ul>"
        : "") +
      (figma
        ? '<a class="button button--light" href="' + escapeHtml(figma.href) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(text(endpoint.figmaCtaLabel, "Open prototype in Figma")) +
          ' <span aria-hidden="true">↗</span></a>'
        : "") +
      "</div>" +
      '<div class="figma-card">' +
      '<div class="figma-head">' +
      "<h3>" + escapeHtml(text(endpoint.figmaTitle, "Embedded Figma prototype")) + "</h3>" +
      '<span class="figma-status ' + (figma ? "is-live" : "is-pending") + '">' +
      (figma ? "Live embed" : "Awaiting link") +
      "</span>" +
      "</div>" +
      figmaPanel +
      '<p class="figma-note">' + escapeHtml(endpoint.figmaNote) + "</p>" +
      "</div>" +
      "</div>" +
      "</div>";
  }

  function renderFooter() {
    var node = document.getElementById("footer");
    if (!node) {
      return;
    }
    var footer = DATA.footer || {};
    node.innerHTML =
      '<div class="footer-brand">' +
      '<span class="brand-mark" aria-hidden="true">' + escapeHtml(text(meta.monogram, "UR")) + "</span>" +
      '<div class="footer-text">' +
      "<strong>" + escapeHtml(text(footer.credit, meta.shortTitle || "UUM Ranger")) + "</strong>" +
      "<p>" + escapeHtml(text(footer.note)) + "</p>" +
      "</div>" +
      "</div>" +
      '<a class="footer-top" href="#overview">Back to top <span aria-hidden="true">↑</span></a>';
  }

  /* ------------------------------------------------------------
   * Design preview and active navigation
   * ------------------------------------------------------------ */

  function setLayout(layoutId, updateUrl) {
    if (!layouts.some(function (layout) { return layout.id === layoutId; })) {
      return;
    }

    activeLayout = layoutId;
    document.documentElement.setAttribute("data-layout", layoutId);

    var select = document.getElementById("design-select");
    if (select) {
      select.value = layoutId;
    }

    if (updateUrl) {
      try {
        var url = new URL(window.location.href);
        if (layoutId === defaultLayout) {
          url.searchParams.delete("layout");
        } else {
          url.searchParams.set("layout", layoutId);
        }
        window.history.replaceState(null, "", url.toString());
      } catch (error) {
        /* Browsing history is best-effort; the layout still changes. */
      }
    }
  }

  function initLayoutSwitcher() {
    var picker = document.getElementById("design-picker");
    var select = document.getElementById("design-select");
    var requested = null;

    try {
      requested = new URLSearchParams(window.location.search).get("layout");
    } catch (error) {
      requested = null;
    }

    var initialLayout = layouts.some(function (layout) {
      return layout.id === requested;
    })
      ? requested
      : defaultLayout;

    if (picker && select && meta.showDesignSwitcher && layouts.length > 1) {
      picker.hidden = false;
      select.innerHTML = layouts.map(function (layout) {
        return '<option value="' + escapeHtml(layout.id) + '">' + escapeHtml(layout.label) + "</option>";
      }).join("");
      select.addEventListener("change", function () {
        setLayout(select.value, true);
      });
    } else if (picker) {
      picker.hidden = true;
    }

    setLayout(initialLayout, false);
  }

  function initActiveNavigation() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".rail-link"));
    var sections = links.map(function (link) {
      return document.getElementById(link.getAttribute("data-section"));
    }).filter(Boolean);

    if (!links.length || !sections.length) {
      return;
    }

    function markActive(id) {
      links.forEach(function (link) {
        var match = link.getAttribute("data-section") === id;
        link.classList.toggle("is-active", match);
        if (match) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        markActive(link.getAttribute("data-section"));
      });
    });

    markActive(sections[0].id);

    if (!("IntersectionObserver" in window)) {
      return;
    }

    var visible = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          visible[entry.target.id] = entry.intersectionRatio;
        } else {
          delete visible[entry.target.id];
        }
      });

      var ids = Object.keys(visible);
      if (!ids.length) {
        return;
      }

      ids.sort(function (a, b) { return visible[b] - visible[a]; });
      markActive(ids[0]);
    }, {
      rootMargin: "-25% 0px -55% 0px",
      threshold: [0, 0.2, 0.4, 0.6, 0.8]
    });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------ */

  renderChrome();
  renderRail();
  renderTesting();
  renderFindings();
  renderIteration();
  renderEndpoint();
  renderFooter();
  initLayoutSwitcher();
  initActiveNavigation();

  window.UUMRangerPortfolio = {
    toFigmaEmbed: function (raw) {
      var resolved = resolveFigmaUrl(raw);
      return resolved ? resolved.embed : null;
    },
    get activeLayout() {
      return activeLayout;
    },
    get layouts() {
      return layouts.slice();
    }
  };
})();
