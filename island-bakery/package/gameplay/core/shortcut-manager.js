(function () {
  var AIGCUtils = window.AIGCUtils;

  AIGCUtils.ShortcutManager = {
    _needGuide: false,
    _checked: false,

    init: function () {
      if (typeof KwaiShortcut === "undefined") {
        console.warn("[Shortcut] KwaiShortcut not available");
        return;
      }
      try {
        if (KwaiShortcut.isFromShortcut && KwaiShortcut.isFromShortcut()) {
          console.log("[Shortcut] launched from desktop shortcut");
        }
        KwaiShortcut.check({
          onSuccess: function (res) {
            AIGCUtils.ShortcutManager._needGuide = false;
            AIGCUtils.ShortcutManager._checked = true;
            console.log("[Shortcut] already installed", res && res.installed);
          },
          onFail: function (err) {
            AIGCUtils.ShortcutManager._needGuide = true;
            AIGCUtils.ShortcutManager._checked = true;
            console.log("[Shortcut] not installed or unsupported", err && err.code);
          },
        });
      } catch (e) {
        console.warn("[Shortcut] init failed", e);
      }
    },

    addToDesktop: function () {
      if (typeof KwaiShortcut === "undefined") {
        console.warn("[Shortcut] KwaiShortcut not available");
        return;
      }
      KwaiShortcut.add({
        onSuccess: function (res) {
          AIGCUtils.ShortcutManager._needGuide = false;
          console.log("[Shortcut] add ok", res);
        },
        onFail: function (err) {
          // iOS / 低版本：-10005 静默兼容
          if (err && Number(err.code) === -10005) {
            AIGCUtils.ShortcutManager._needGuide = false;
            console.log("[Shortcut] add unsupported on this device, silent ok");
            return;
          }
          console.warn("[Shortcut] add fail", err && err.code, err && err.msg);
        },
      });
    },
  };
})();
