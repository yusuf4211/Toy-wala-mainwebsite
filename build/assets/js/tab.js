var de = e.fn.tab,
      pe = function() {
          function t(t) {
              this._element = t
          }
          var n = t.prototype;
          return n.show = function() {
              var t = this;
              if (!(this._element.parentNode && this._element.parentNode.nodeType === Node.ELEMENT_NODE && e(this._element).hasClass("active") || e(this._element).hasClass("disabled"))) {
                  var n, i, o = e(this._element).closest(".nav, .list-group")[0],
                      r = l.getSelectorFromElement(this._element);
                  if (o) {
                      var s = "UL" === o.nodeName || "OL" === o.nodeName ? "> li > .active" : ".active";
                      i = (i = e.makeArray(e(o).find(s)))[i.length - 1]
                  }
                  var a = e.Event("hide.bs.tab", {
                          relatedTarget: this._element
                      }),
                      c = e.Event("show.bs.tab", {
                          relatedTarget: i
                      });
                  if (i && e(i).trigger(a), e(this._element).trigger(c), !c.isDefaultPrevented() && !a.isDefaultPrevented()) {
                      r && (n = document.querySelector(r)), this._activate(this._element, o);
                      var u = function() {
                          var n = e.Event("hidden.bs.tab", {
                                  relatedTarget: t._element
                              }),
                              o = e.Event("shown.bs.tab", {
                                  relatedTarget: i
                              });
                          e(i).trigger(n), e(t._element).trigger(o)
                      };
                      n ? this._activate(n, n.parentNode, u) : u()
                  }
              }
          }, n.dispose = function() {
              e.removeData(this._element, "bs.tab"), this._element = null
          }, n._activate = function(t, n, i) {
              var o = this,
                  r = (!n || "UL" !== n.nodeName && "OL" !== n.nodeName ? e(n).children(".active") : e(n).find("> li > .active"))[0],
                  s = i && r && e(r).hasClass("fade"),
                  a = function() {
                      return o._transitionComplete(t, r, i)
                  };
              if (r && s) {
                  var c = l.getTransitionDurationFromElement(r);
                  e(r).removeClass("show").one(l.TRANSITION_END, a).emulateTransitionEnd(c)
              } else a()
          }, n._transitionComplete = function(t, n, i) {
              if (n) {
                  e(n).removeClass("active");
                  var o = e(n.parentNode).find("> .dropdown-menu .active")[0];
                  o && e(o).removeClass("active"), "tab" === n.getAttribute("role") && n.setAttribute("aria-selected", !1)
              }
              if (e(t).addClass("active"), "tab" === t.getAttribute("role") && t.setAttribute("aria-selected", !0), l.reflow(t), t.classList.contains("fade") && t.classList.add("show"), t.parentNode && e(t.parentNode).hasClass("dropdown-menu")) {
                  var r = e(t).closest(".dropdown")[0];
                  if (r) {
                      var s = [].slice.call(r.querySelectorAll(".dropdown-toggle"));
                      e(s).addClass("active")
                  }
                  t.setAttribute("aria-expanded", !0)
              }
              i && i()
          }, t._jQueryInterface = function(n) {
              return this.each((function() {
                  var i = e(this),
                      o = i.data("bs.tab");
                  if (o || (o = new t(this), i.data("bs.tab", o)), "string" == typeof n) {
                      if ("undefined" == typeof o[n]) throw new TypeError('No method named "' + n + '"');
                      o[n]()
                  }
              }))
          }, i(t, null, [{
              key: "VERSION",
              get: function() {
                  return "4.5.0"
              }
          }]), t
      }();