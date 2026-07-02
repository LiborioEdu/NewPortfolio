import json

data = {
  "colors": {
    "tertiary": "#f3f0f1", "on-secondary-container": "#bab8b9", "inverse-on-surface": "#2f3131",
    "on-tertiary": "#303031", "on-primary": "#392f19", "on-primary-fixed": "#231a06",
    "surface-container-low": "#1a1c1c", "primary": "#fff0d6", "on-error": "#690005",
    "secondary-fixed": "#e5e2e3", "on-primary-fixed-variant": "#51452d", "outline": "#979085",
    "on-secondary": "#303031", "primary-container": "#e5d3b3", "inverse-surface": "#e2e2e2",
    "on-background": "#e2e2e2", "surface-variant": "#333535", "tertiary-fixed": "#e4e2e3",
    "surface-container-high": "#282a2b", "on-secondary-fixed": "#1b1b1c", "error-container": "#93000a",
    "on-error-container": "#ffdad6", "tertiary-container": "#d7d4d5", "outline-variant": "#4c463d",
    "surface-container": "#1e2020", "on-tertiary-fixed": "#1b1b1c", "surface-tint": "#d6c4a5",
    "surface-container-lowest": "#0c0f0f", "on-surface-variant": "#cec5b9", "primary-fixed": "#f3e0c0",
    "background": "#121414", "on-tertiary-container": "#5c5b5c", "error": "#ffb4ab",
    "on-tertiary-fixed-variant": "#474648", "primary-fixed-dim": "#d6c4a5", "on-primary-container": "#675a41",
    "surface-container-highest": "#333535", "surface": "#121414", "secondary-fixed-dim": "#c8c6c7",
    "inverse-primary": "#6a5d43", "surface-bright": "#38393a", "on-secondary-fixed-variant": "#474647",
    "secondary-container": "#49494a", "secondary": "#c8c6c7", "surface-dim": "#121414",
    "tertiary-fixed-dim": "#c8c6c7", "on-surface": "#e2e2e2"
  },
  "borderRadius": { "DEFAULT": "0.125rem", "lg": "0.25rem", "xl": "0.5rem", "full": "0.75rem" },
  "spacing": {
    "section-gap": "120px", "stack-lg": "32px", "gutter": "24px", "container-max": "1200px",
    "stack-md": "16px", "stack-sm": "8px", "margin-desktop": "80px", "margin-mobile": "24px"
  },
  "fontFamily": {
    "headline-lg": ["Montserrat"], "body-md": ["Inter"], "body-lg": ["Inter"],
    "headline-lg-mobile": ["Montserrat"], "headline-md": ["Montserrat"],
    "headline-xl": ["Montserrat"], "label-md": ["Inter"]
  },
  "fontSize": {
    "headline-lg": ["40px", {"lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600"}],
    "body-md": ["16px", {"lineHeight": "1.6", "fontWeight": "400"}],
    "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
    "headline-lg-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
    "headline-md": ["24px", {"lineHeight": "1.4", "fontWeight": "600"}],
    "headline-xl": ["64px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
    "label-md": ["14px", {"lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600"}]
  }
}

css_lines = []
for k, v in data["colors"].items():
    css_lines.append(f"  --color-{k}: {v};")

for k, v in data["borderRadius"].items():
    name = f"radius-{k}" if k != "DEFAULT" else "radius"
    css_lines.append(f"  --{name}: {v};")

for k, v in data["spacing"].items():
    css_lines.append(f"  --spacing-{k}: {v};")

for k, v in data["fontFamily"].items():
    css_lines.append(f"  --font-{k}: '{v[0]}';")

for k, v in data["fontSize"].items():
    css_lines.append(f"  --text-{k}: {v[0]};")
    css_lines.append(f"  --text-{k}--line-height: {v[1].get('lineHeight', 'normal')};")
    if "letterSpacing" in v[1]:
        css_lines.append(f"  --text-{k}--letter-spacing: {v[1]['letterSpacing']};")
    if "fontWeight" in v[1]:
        css_lines.append(f"  --text-{k}--font-weight: {v[1]['fontWeight']};")

with open("theme_output.css", "w") as f:
    f.write("\n".join(css_lines))

