import type { PluginClientContext } from "@getpaseo/plugin/client";

export default function contribute(client: PluginClientContext) {
  return client.addTheme({
    id: "graphite-blue",
    name: "Graphite Blue",
    appearance: "dark",
    colors: {
      background: "#1E1E1E",
      foreground: "#D4D4D4",
      raised: "#272727",
      control: "#323231",
      border: "#373737",
      accent: "#007ACC",
      mutedForeground: "#A5A5A5",
      ring: "#007ACC",
      sidebar: "#212121",
      sidebarHover: "#292929",
      sidebarSelected: "#2E2E2E",
      surface3: "#383838",
      surface4: "#434343",
      foregroundExtraMuted: "#8A8A8A",
    },
  });
}
