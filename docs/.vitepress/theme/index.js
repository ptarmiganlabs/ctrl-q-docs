import mermaid from "mermaid";
import DefaultTheme from "vitepress/theme";
import mediumZoom from "medium-zoom";
import { nextTick, onMounted, watch } from "vue";
import { useRoute } from "vitepress";

import "./custom.css";

// mermaid draws every .mermaid element on its own when the page has loaded.
// vitepress-plugin-mermaid turns that off too late, with its first diagram, so
// mermaid found the plugin's elements still empty and drew 'Syntax error in
// text' in each, and readers saw that until the plugin's own drawing replaced it.
mermaid.startOnLoad = false;

export default {
  extends: DefaultTheme,
  setup() {
    const route = useRoute();
    const initZoom = () => {
      mediumZoom(".vp-doc img", {
        background: "rgba(0, 0, 0, 0.85)",
        margin: 24,
        scrollOffset: 0,
      });
    };

    onMounted(() => {
      initZoom();
    });

    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    );
  },
};