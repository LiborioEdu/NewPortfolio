import re

with open('screen.html', 'r') as f:
    html = f.read()

# Extract body contents
body_match = re.search(r'<body[^>]*>(.*?)</body', html, re.DOTALL)
if not body_match:
    print("Could not find body")
    exit(1)

body_content = body_match.group(1)

# Convert class= to className=
body_content = body_content.replace('class="', 'className="')

# Handle style attribute
# style="font-variation-settings: 'FILL' 1;" -> style={{ fontVariationSettings: "'FILL' 1" }}
def style_replacer(match):
    style_str = match.group(1)
    # We know the specific style used in the HTML: "font-variation-settings: 'FILL' 1;"
    if "font-variation-settings" in style_str:
        return 'style={{ fontVariationSettings: "\\\'FILL\\\' 1" }}'
    return match.group(0) # fallback

body_content = re.sub(r'style="([^"]+)"', style_replacer, body_content)

# Make sure br and img and hr are self closing
body_content = re.sub(r'<br\s*>', '<br/>', body_content)
body_content = re.sub(r'<hr([^>]*)>', r'<hr\1/>', body_content)
body_content = re.sub(r'<img([^>]*)>', r'<img\1/>', body_content)
body_content = re.sub(r'<input([^>]*)>', r'<input\1/>', body_content)

jsx = f"""export default function Page() {{
  return (
    <>
      {body_content}
    </>
  );
}}
"""

with open('app/page.tsx', 'w') as f:
    f.write(jsx)

