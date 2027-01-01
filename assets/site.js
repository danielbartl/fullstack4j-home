// Shared by index.html and work-with-us.html: theme toggle, syntax colours, tabs, copy buttons.
(function () {
	// --- theme toggle (remembers an explicit choice; otherwise follows the system) ---
	var root = document.documentElement;
	try {
		var saved = localStorage.getItem("theme");
		if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
	} catch (e) { /* storage unavailable */ }
	document.querySelector(".theme-toggle").addEventListener("click", function () {
		var current = root.getAttribute("data-theme") ||
			(matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
		var next = current === "dark" ? "light" : "dark";
		root.setAttribute("data-theme", next);
		try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
	});

	// --- minimal syntax highlighting ---
	var RULES = {
		java: [
			["c", /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
			["s", /"(?:\\.|[^"\\])*"/],
			["a", /@[A-Za-z_]\w*/],
			["k", /\b(?:package|import|public|protected|private|class|interface|extends|implements|return|new|static|final|void|int|long|boolean|var|if|else|try|catch|throw|throws|super|this|null|true|false)\b/],
			["t", /\b[A-Z][A-Za-z0-9_]*\b/],
			["n", /\b\d+\b/]
		],
		xml: [
			["c", /<!--[\s\S]*?-->/],
			["g", /<\/?[\w.:-]+|\/?>/],
			["s", /"[^"]*"/]
		]
	};
	function esc(text) {
		return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
	}
	function highlight(code, rules) {
		var names = rules.map(function (r) { return r[0]; });
		var combined = new RegExp(rules.map(function (r) { return "(" + r[1].source + ")"; }).join("|"), "gm");
		var out = "", last = 0, m;
		while ((m = combined.exec(code)) !== null) {
			if (m[0] === "") { combined.lastIndex++; continue; }
			out += esc(code.slice(last, m.index));
			for (var i = 1; i < m.length; i++) {
				if (m[i] !== undefined) { out += '<span class="tok-' + names[i - 1] + '">' + esc(m[0]) + "</span>"; break; }
			}
			last = m.index + m[0].length;
		}
		return out + esc(code.slice(last));
	}
	document.querySelectorAll("code[data-lang]").forEach(function (el) {
		var rules = RULES[el.getAttribute("data-lang")];
		if (rules) el.innerHTML = highlight(el.textContent, rules);
	});

	// --- tabs ---
	document.querySelectorAll("[data-tabs]").forEach(function (box) {
		var tabs = box.querySelectorAll('[role="tab"]');
		function select(tab) {
			tabs.forEach(function (t) {
				var on = t === tab;
				t.setAttribute("aria-selected", on ? "true" : "false");
				t.tabIndex = on ? 0 : -1;
				document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
			});
		}
		tabs.forEach(function (tab, i) {
			tab.addEventListener("click", function () { select(tab); });
			tab.addEventListener("keydown", function (e) {
				if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
				var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
				select(next); next.focus();
			});
		});
		// a link to a panel, such as #p-old, opens its tab
		function follow() {
			tabs.forEach(function (tab) {
				var id = tab.getAttribute("aria-controls");
				if (location.hash !== "#" + id) return;
				select(tab);
				box.scrollIntoView();
			});
		}
		window.addEventListener("hashchange", follow);
		document.querySelectorAll('a[href^="#p-"]').forEach(function (link) {
			link.addEventListener("click", function () { if (location.hash === link.hash) follow(); });
		});
		follow();
	});

	// --- copy buttons (copy the visible code of their block) ---
	document.querySelectorAll(".copy").forEach(function (button) {
		button.addEventListener("click", function () {
			var box = button.closest(".code");
			var panel = box.querySelector(".tab-panel:not([hidden])") || box;
			var text = panel.querySelector("code").textContent;
			function done(label) {
				button.textContent = label;
				setTimeout(function () { button.textContent = "Copy"; }, 1600);
			}
			if (navigator.clipboard) {
				navigator.clipboard.writeText(text).then(function () { done("Copied"); }, function () { done("Press Ctrl+C"); });
			} else {
				done("Press Ctrl+C");
			}
		});
	});
})();
